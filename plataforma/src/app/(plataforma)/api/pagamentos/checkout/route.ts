import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { z } from "zod";
import { authOptions } from "@/lib/auth";
import prisma from "@/lib/prisma";
import { garantirCursos } from "@/lib/cursos-sync";
import { AsaasErro } from "@/lib/asaas";
import { cobrarCurso } from "@/lib/cobranca";
import { salvarRastreio } from "@/lib/meta-capi";
import { consumirLimite, cpfValido } from "@/lib/seguranca";

const schema = z.object({
  slug: z.string().regex(/^[a-z0-9-]{2,80}$/),
  cpf: z.string().max(18).optional(),
  telefone: z.string().max(20).optional(),
  forma: z.enum(["pix", "boleto", "cartao"]).default("pix"),
});

// Gera (ou reaproveita) a cobrança do curso no Asaas na forma escolhida pelo aluno
// e devolve o código Pix copia e cola / a linha digitável do boleto / a página do cartão.
export async function POST(request: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return NextResponse.json({ error: "Faça login para comprar." }, { status: 401 });

  if (!(await consumirLimite(`checkout:${session.user.id}`, 10, 3600))) {
    return NextResponse.json({ error: "Muitas tentativas. Aguarde alguns minutos." }, { status: 429 });
  }

  let body: z.infer<typeof schema>;
  try { body = schema.parse(await request.json()); } catch {
    return NextResponse.json({ error: "Dados inválidos." }, { status: 400 });
  }
  // CPF: o informado agora ou o que já está no cadastro do aluno
  const salvo = await prisma.user.findUnique({ where: { id: session.user.id }, select: { cpf: true } });
  const cpf = (body.cpf || salvo?.cpf || "").replace(/\D/g, "");
  if (!cpfValido(cpf)) return NextResponse.json({ error: "CPF inválido. Confira os números.", pedirCpf: true }, { status: 400 });

  await garantirCursos();
  const course = await prisma.course.findUnique({ where: { slug: body.slug } });
  if (!course || !course.active) return NextResponse.json({ error: "Curso não encontrado." }, { status: 404 });

  const user = await prisma.user.update({
    where: { id: session.user.id },
    data: { cpf, phone: body.telefone?.trim() || undefined },
  });

  try {
    const r = await cobrarCurso(user, course, cpf, body.forma);
    // Identificadores do anúncio (cookies do Meta) para ligar a venda à campanha
    const enr = await prisma.enrollment.findUnique({ where: { userId_courseId: { userId: user.id, courseId: course.id } }, select: { id: true } });
    if (enr) {
      await salvarRastreio(enr.id, {
        fbp: request.cookies.get("_fbp")?.value,
        fbc: request.cookies.get("_fbc")?.value,
        ip: (request.headers.get("x-forwarded-for") || "").split(",")[0].trim() || null,
        ua: request.headers.get("user-agent"),
        url: request.headers.get("referer"),
      });
    }
    if ("jaMatriculado" in r) return NextResponse.json({ jaMatriculado: true, redirect: "/aluno" });
    return NextResponse.json(r);
  } catch (e) {
    console.error("Erro no checkout Asaas:", e);
    const msg = e instanceof AsaasErro ? e.message : "Não foi possível gerar o pagamento agora.";
    return NextResponse.json({ error: msg }, { status: 502 });
  }
}
