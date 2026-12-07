import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { z } from "zod";
import { authOptions } from "@/lib/auth";
import prisma from "@/lib/prisma";
import { garantirCursos } from "@/lib/cursos-sync";
import { AsaasErro, alterarFormaCobranca, clienteAsaas, consultarCobranca, criarCobranca, dadosBoleto, dadosPix, removerCobranca, sincronizarCobranca, STATUS_PAGO, type CobrancaAsaas, type FormaPagamento } from "@/lib/asaas";
import { consumirLimite, cpfValido } from "@/lib/seguranca";

const schema = z.object({
  slug: z.string().regex(/^[a-z0-9-]{2,80}$/),
  cpf: z.string().min(11).max(18),
  telefone: z.string().max(20).optional(),
  forma: z.enum(["pix", "boleto", "cartao"]).default("pix"),
});

const FORMAS: Record<"pix" | "boleto" | "cartao", FormaPagamento> = { pix: "PIX", boleto: "BOLETO", cartao: "CREDIT_CARD" };

/** Monta a resposta com o que o aluno precisa para pagar, sem sair do site (Pix e boleto). */
async function resposta(cob: CobrancaAsaas, forma: "pix" | "boleto" | "cartao") {
  const valor = cob.value;
  if (forma === "pix") {
    const p = await dadosPix(cob.id);
    return { forma, valor, pix: { codigo: p.payload, qrCode: p.encodedImage, expiraEm: p.expirationDate ?? null } };
  }
  if (forma === "boleto") {
    const b = await dadosBoleto(cob.id).catch(() => null);
    if (!b?.identificationField && !cob.bankSlipUrl) throw new AsaasErro("Não foi possível gerar o boleto agora. Tente o Pix.");
    return { forma, valor, boleto: { linha: b?.identificationField ?? null, vencimento: cob.dueDate ?? null, pdf: cob.bankSlipUrl ?? null } };
  }
  if (!cob.invoiceUrl) throw new AsaasErro("O gateway não retornou a página de pagamento com cartão.");
  return { forma, valor, invoiceUrl: cob.invoiceUrl };
}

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
  const cpf = body.cpf.replace(/\D/g, "");
  if (!cpfValido(cpf)) return NextResponse.json({ error: "CPF inválido. Confira os números." }, { status: 400 });

  await garantirCursos();
  const course = await prisma.course.findUnique({ where: { slug: body.slug } });
  if (!course || !course.active) return NextResponse.json({ error: "Curso não encontrado." }, { status: 404 });

  const user = await prisma.user.update({
    where: { id: session.user.id },
    data: { cpf, phone: body.telefone?.trim() || undefined },
  });

  // Matrícula única por aluno e curso (evita duplicidade)
  const enrollment = await prisma.enrollment.upsert({
    where: { userId_courseId: { userId: user.id, courseId: course.id } },
    update: {},
    create: { userId: user.id, courseId: course.id, status: "PENDENTE" },
  });
  if (enrollment.status === "ATIVO" || enrollment.status === "CONCLUIDO") {
    return NextResponse.json({ jaMatriculado: true, redirect: "/aluno" });
  }

  try {
    // Reaproveita cobrança pendente, se ainda estiver válida
    const pendente = await prisma.payment.findFirst({
      where: { enrollmentId: enrollment.id, provider: "asaas", status: "PENDENTE", externalId: { not: null } },
      orderBy: { createdAt: "desc" },
    });
    if (pendente?.externalId) {
      const cob = await consultarCobranca(pendente.externalId);
      if (STATUS_PAGO.includes(cob.status)) {
        await sincronizarCobranca(cob.id);
        return NextResponse.json({ jaMatriculado: true, redirect: "/aluno" });
      }
      if (cob.status === "PENDING" && !cob.deleted) {
        // Mesma cobrança, trocando só a forma de pagamento quando o aluno escolhe outra
        if (cob.billingType === FORMAS[body.forma]) return NextResponse.json(await resposta(cob, body.forma));
        const alterada = await alterarFormaCobranca(cob.id, FORMAS[body.forma]).catch(() => null);
        if (alterada) return NextResponse.json(await resposta(alterada, body.forma));
        await removerCobranca(cob.id);
        await prisma.payment.update({ where: { id: pendente.id }, data: { status: "RECUSADO" } }).catch(() => {});
      }
    }

    // Reabre a matrícula se estava cancelada
    if (enrollment.status === "CANCELADO") {
      await prisma.enrollment.update({ where: { id: enrollment.id }, data: { status: "PENDENTE" } });
    }

    const pagamento = await prisma.payment.create({
      data: { enrollmentId: enrollment.id, amount: course.price, status: "PENDENTE", provider: "asaas" },
    });
    const customer = await clienteAsaas({ id: user.id, name: user.name, email: user.email, cpf, phone: user.phone });
    const cob = await criarCobranca({
      customer,
      valor: Number(course.price),
      descricao: `Curso de ${course.title} (${course.hours}h) – Emprego em Foco Cursos – CNPJ 70.376.613/0001-03`,
      referencia: pagamento.id,
      forma: FORMAS[body.forma],
    });
    await prisma.payment.update({
      where: { id: pagamento.id },
      data: { externalId: cob.id, webhookData: { status: cob.status, invoiceUrl: cob.invoiceUrl ?? null } },
    });
    return NextResponse.json(await resposta(cob, body.forma));
  } catch (e) {
    console.error("Erro no checkout Asaas:", e);
    const msg = e instanceof AsaasErro ? e.message : "Não foi possível gerar o pagamento agora.";
    return NextResponse.json({ error: msg }, { status: 502 });
  }
}
