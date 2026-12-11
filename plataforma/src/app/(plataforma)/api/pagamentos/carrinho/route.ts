import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { z } from "zod";
import { authOptions } from "@/lib/auth";
import prisma from "@/lib/prisma";
import { garantirCursos } from "@/lib/cursos-sync";
import { AsaasErro, asaasConfigurado, sincronizarCobranca } from "@/lib/asaas";
import { cobrarCarrinho } from "@/lib/cobranca";
import { salvarRastreio } from "@/lib/meta-capi";
import { consumirLimite, cpfValido } from "@/lib/seguranca";

const schema = z.object({
  slugs: z.array(z.string().regex(/^[a-z0-9-]{2,80}$/)).min(1).max(30),
  cpf: z.string().max(18).optional(),
  telefone: z.string().max(20).optional(),
  forma: z.enum(["pix", "boleto", "cartao"]).default("pix"),
});

// Carrinho: gera UMA cobrança (Pix, boleto ou cartão) para todos os cursos escolhidos.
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

  const atual = await prisma.user.findUnique({ where: { id: session.user.id } });
  if (!atual) return NextResponse.json({ error: "Faça login para comprar." }, { status: 401 });
  // CPF: o informado agora ou o que já está no cadastro do aluno
  const cpf = (body.cpf || atual.cpf || "").replace(/\D/g, "");
  if (!cpfValido(cpf)) return NextResponse.json({ error: "Informe um CPF válido.", pedirCpf: true }, { status: 400 });

  await garantirCursos();
  const slugs = [...new Set(body.slugs)];
  const cursos = await prisma.course.findMany({ where: { slug: { in: slugs }, active: true } });
  if (!cursos.length) return NextResponse.json({ error: "Nenhum curso válido no carrinho." }, { status: 404 });

  const user = await prisma.user.update({
    where: { id: atual.id },
    data: { cpf, phone: body.telefone?.trim() || undefined },
  });

  try {
    const r = await cobrarCarrinho(user, cursos, cpf, body.forma);
    if ("jaMatriculado" in r) return NextResponse.json({ jaMatriculado: true, redirect: "/aluno" });
    // Identificadores do anúncio (cookies do Meta) para ligar a venda à campanha
    const enrs = await prisma.enrollment.findMany({ where: { userId: user.id, courseId: { in: cursos.map((c) => c.id) } }, select: { id: true } });
    for (const e of enrs) {
      await salvarRastreio(e.id, {
        fbp: request.cookies.get("_fbp")?.value,
        fbc: request.cookies.get("_fbc")?.value,
        ip: (request.headers.get("x-forwarded-for") || "").split(",")[0].trim() || null,
        ua: request.headers.get("user-agent"),
        url: request.headers.get("referer"),
      });
    }
    return NextResponse.json(r);
  } catch (e) {
    console.error("Erro no checkout do carrinho:", e);
    const msg = e instanceof AsaasErro ? e.message : "Não foi possível gerar o pagamento agora.";
    return NextResponse.json({ error: msg }, { status: 502 });
  }
}

// GET ?cobranca=  → a cobrança do carrinho já foi paga? (consulta leve, enquanto o aluno paga)
export async function GET(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return NextResponse.json({ error: "Não autenticado" }, { status: 401 });
  const id = req.nextUrl.searchParams.get("cobranca") ?? "";
  if (!/^[A-Za-z0-9_-]{4,80}$/.test(id)) return NextResponse.json({ error: "Cobrança inválida" }, { status: 400 });
  const itens = await prisma.payment.findMany({
    where: { externalId: id, enrollment: { userId: session.user.id } },
    select: { id: true, status: true, amount: true, enrollment: { select: { status: true, courseId: true, course: { select: { title: true, slug: true } } } } },
  });
  if (!itens.length) return NextResponse.json({ error: "Cobrança não encontrada" }, { status: 404 });
  // A cada consulta, confere direto no Asaas de vez em quando (caso o webhook atrase)
  const pago0 = itens.every((i) => i.status === "APROVADO");
  if (!pago0 && asaasConfigurado() && (await consumirLimite(`carrinho-sync:${session.user.id}`, 30, 600))) {
    await sincronizarCobranca(id).catch(() => null);
  }
  const atual = pago0 ? itens : await prisma.payment.findMany({
    where: { externalId: id, enrollment: { userId: session.user.id } },
    select: { id: true, status: true, amount: true, enrollment: { select: { status: true, courseId: true, course: { select: { title: true, slug: true } } } } },
  });
  const pago = atual.every((i) => i.status === "APROVADO");
  return NextResponse.json({
    pago,
    cursos: atual.map((i) => ({ pagamentoId: i.id, valor: Number(i.amount), courseId: i.enrollment.courseId, titulo: i.enrollment.course.title, slug: i.enrollment.course.slug })),
  });
}
