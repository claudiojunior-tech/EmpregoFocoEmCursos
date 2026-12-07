import type { Prisma } from "@prisma/client";
import prisma from "./prisma";
import {
  AsaasErro, alterarFormaCobranca, clienteAsaas, consultarCobranca, criarCobranca, dadosBoleto, dadosPix,
  removerCobranca, sincronizarCobranca, STATUS_PAGO, type CobrancaAsaas, type FormaPagamento,
} from "./asaas";

// Cobrança de um curso no Asaas, usada pela compra no site e pela cobrança manual
// feita pela administração (aluno atendido pelo WhatsApp).

export type FormaSite = "pix" | "boleto" | "cartao";
export const FORMAS: Record<"pix" | "boleto" | "cartao", FormaPagamento> = { pix: "PIX", boleto: "BOLETO", cartao: "CREDIT_CARD" };

/** Monta a resposta com o que o aluno precisa para pagar, sem sair do site (Pix e boleto). */
export async function resposta(cob: CobrancaAsaas, forma: "pix" | "boleto" | "cartao") {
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


export type RespostaCobranca = Awaited<ReturnType<typeof resposta>>;

/**
 * Cria (ou reaproveita) a cobrança do curso para o aluno e devolve o que ele precisa para pagar.
 * Retorna { jaMatriculado: true } se o curso já estiver liberado.
 */
export async function cobrarCurso(
  user: { id: string; name: string; email: string; phone: string | null },
  course: { id: string; title: string; hours: number; price: Prisma.Decimal },
  cpf: string,
  forma: FormaSite,
): Promise<{ jaMatriculado: true } | RespostaCobranca> {
  const body = { forma };
  // Matrícula única por aluno e curso (evita duplicidade)
  const enrollment = await prisma.enrollment.upsert({
    where: { userId_courseId: { userId: user.id, courseId: course.id } },
    update: {},
    create: { userId: user.id, courseId: course.id, status: "PENDENTE" },
  });
  if (enrollment.status === "ATIVO" || enrollment.status === "CONCLUIDO") {
    return { jaMatriculado: true as const };
  }

  {
    // Reaproveita cobrança pendente, se ainda estiver válida
    const pendente = await prisma.payment.findFirst({
      where: { enrollmentId: enrollment.id, provider: "asaas", status: "PENDENTE", externalId: { not: null } },
      orderBy: { createdAt: "desc" },
    });
    if (pendente?.externalId) {
      const cob = await consultarCobranca(pendente.externalId);
      if (STATUS_PAGO.includes(cob.status)) {
        await sincronizarCobranca(cob.id);
        return { jaMatriculado: true as const };
      }
      if (cob.status === "PENDING" && !cob.deleted) {
        // Mesma cobrança, trocando só a forma de pagamento quando o aluno escolhe outra
        if (cob.billingType === FORMAS[body.forma]) return await resposta(cob, body.forma);
        const alterada = await alterarFormaCobranca(cob.id, FORMAS[body.forma]).catch(() => null);
        if (alterada) return await resposta(alterada, body.forma);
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
    return await resposta(cob, body.forma);
  }
}
