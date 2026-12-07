import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { z } from "zod";
import prisma from "@/lib/prisma";
import { exigirAdmin } from "@/lib/sessao";
import { garantirCursos } from "@/lib/cursos-sync";
import { percentuais } from "@/lib/progresso";
import { cpfValido } from "@/lib/seguranca";
import { cobrarCurso } from "@/lib/cobranca";
import { AsaasErro } from "@/lib/asaas";

// GET: últimas matrículas (com busca por nome/email)
export async function GET(request: NextRequest) {
  if (!(await exigirAdmin())) {
    return NextResponse.json({ error: "Acesso restrito à administração." }, { status: 403 });
  }
  const q = request.nextUrl.searchParams.get("q")?.trim();
  const matriculas = await prisma.enrollment.findMany({
    where: q
      ? {
          OR: [
            { user: { name: { contains: q, mode: "insensitive" } } },
            { user: { email: { contains: q, mode: "insensitive" } } },
            { course: { title: { contains: q, mode: "insensitive" } } },
          ],
        }
      : undefined,
    orderBy: { updatedAt: "desc" },
    take: 100,
    include: {
      user: { select: { name: true, email: true, phone: true } },
      course: { select: { title: true, slug: true } },
      payments: { select: { status: true, amount: true, provider: true, paidAt: true }, orderBy: { createdAt: "desc" }, take: 1 },
    },
  });
  const mapa = await percentuais(matriculas.map((m) => ({ userId: m.userId, slug: m.course.slug }))).catch(
    () => new Map<string, number>()
  );
  return NextResponse.json(
    matriculas.map((m) => ({ ...m, progresso: mapa.get(`${m.userId}|${m.course.slug}`) ?? null }))
  );
}

const liberarSchema = z.object({
  email: z.string().email("Email inválido"),
  nome: z.string().trim().optional(),
  telefone: z.string().trim().optional(),
  senha: z.string().optional(),
  cpf: z.string().trim().optional(),
  slug: z.string().min(2, "Escolha o curso"),
  cortesia: z.boolean().optional(), // acesso gratuito (equipe, revisão): não conta como venda
  cobrar: z.boolean().optional(), // cria o acesso e gera a cobrança Pix; o curso libera sozinho quando o aluno pagar
});

// POST: libera o curso para um aluno após o pagamento confirmado (WhatsApp/Pix).
// Cria a conta do aluno se ainda não existir. Nunca duplica matrícula.
export async function POST(request: NextRequest) {
  const admin = await exigirAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Acesso restrito à administração." }, { status: 403 });
  }
  try {
    const body = liberarSchema.parse(await request.json());
    await garantirCursos();

    const email = body.email.toLowerCase().trim();
    const course = await prisma.course.findUnique({ where: { slug: body.slug } });
    if (!course || !course.active) return NextResponse.json({ error: "Curso não encontrado." }, { status: 404 });

    const cpf = (body.cpf ?? "").replace(/\D/g, "");
    if (cpf && !cpfValido(cpf)) return NextResponse.json({ error: "CPF inválido. Confira os números ou deixe em branco." }, { status: 400 });
    if (body.cobrar && !cpf) return NextResponse.json({ error: "Para gerar a cobrança, informe o CPF do aluno (exigência do banco)." }, { status: 400 });

    let user = await prisma.user.findUnique({ where: { email } });
    let contaCriada = false;
    if (!user) {
      if (!body.nome || body.nome.length < 3) {
        return NextResponse.json({ error: "Aluno novo: informe o nome completo." }, { status: 400 });
      }
      if (!body.senha || body.senha.length < 6) {
        return NextResponse.json({ error: "Aluno novo: informe uma senha provisória (mínimo 6 caracteres)." }, { status: 400 });
      }
      user = await prisma.user.create({
        data: {
          name: body.nome,
          email,
          phone: body.telefone || null,
          cpf: cpf || null,
          passwordHash: await bcrypt.hash(body.senha, 12),
          role: "ALUNO",
        },
      });
      contaCriada = true;
    } else if ((cpf && !user.cpf) || (body.telefone && !user.phone)) {
      // completa os dados que faltavam no cadastro do aluno
      user = await prisma.user.update({
        where: { id: user.id },
        data: { cpf: user.cpf || cpf || null, phone: user.phone || body.telefone || null },
      });
    }

    // Cobrança manual: gera o Pix do curso; a matrícula fica pendente até o pagamento
    if (body.cobrar) {
      if (user.cpf !== cpf) user = await prisma.user.update({ where: { id: user.id }, data: { cpf } });
      try {
        const r = await cobrarCurso(user, course, cpf, "pix");
        return NextResponse.json({
          ok: true,
          contaCriada,
          jaMatriculado: "jaMatriculado" in r,
          aluno: { nome: user.name, email: user.email, telefone: user.phone },
          curso: course.title,
          cobranca: "jaMatriculado" in r ? null : { valor: r.valor, pix: r.pix ?? null },
        });
      } catch (e) {
        console.error("Erro ao gerar cobrança manual:", e);
        const msg = e instanceof AsaasErro ? e.message : "Não foi possível gerar a cobrança agora.";
        return NextResponse.json({ error: `A conta do aluno foi ${contaCriada ? "criada" : "mantida"}, mas a cobrança não foi gerada: ${msg}` }, { status: 502 });
      }
    }

    const existente = await prisma.enrollment.findUnique({
      where: { userId_courseId: { userId: user.id, courseId: course.id } },
      include: { payments: { where: { status: "APROVADO" }, take: 1 } },
    });

    const enrollment = existente
      ? await prisma.enrollment.update({
          where: { id: existente.id },
          data: { status: existente.status === "CONCLUIDO" ? "CONCLUIDO" : "ATIVO" },
        })
      : await prisma.enrollment.create({
          data: { userId: user.id, courseId: course.id, status: "ATIVO" },
        });

    if (!existente || existente.payments.length === 0) {
      await prisma.payment.create({
        data: {
          enrollmentId: enrollment.id,
          amount: body.cortesia ? 0 : course.price,
          status: "APROVADO",
          provider: body.cortesia ? "cortesia" : "whatsapp_pix_manual",
          paidAt: new Date(),
          webhookData: { liberadoPor: admin.user.email },
        },
      });
    }

    return NextResponse.json({
      ok: true,
      contaCriada,
      jaMatriculado: !!existente,
      aluno: { nome: user.name, email: user.email, telefone: user.phone },
      curso: course.title,
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: error.issues[0]?.message || "Dados inválidos" }, { status: 400 });
    }
    console.error("Erro ao liberar curso:", error);
    return NextResponse.json({ error: "Erro interno ao liberar o curso." }, { status: 500 });
  }
}
