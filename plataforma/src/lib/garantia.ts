import prisma from "./prisma";
import { estornarCobranca, asaasConfigurado } from "./asaas";

// ─────────────────────────────────────────────────────────────────────────────
// Garantia de 7 dias (direito de arrependimento — art. 49 do Código de Defesa do
// Consumidor). O aluno pode cancelar a compra em até 7 dias corridos após a
// confirmação do pagamento e recebe o valor de volta pelo mesmo meio de pagamento.
// Regra da escola: depois que o certificado é emitido, o serviço foi entregue por
// completo e o cancelamento pelo site não fica mais disponível.
// ─────────────────────────────────────────────────────────────────────────────

export const DIAS_GARANTIA = 7;

let tabela: Promise<void> | null = null;
export function garantirTabelaReembolsos(): Promise<void> {
  if (!tabela) {
    tabela = prisma
      .$executeRawUnsafe(
        `CREATE TABLE IF NOT EXISTS reembolsos (
          id TEXT PRIMARY KEY,
          user_id TEXT NOT NULL,
          course_id TEXT NOT NULL,
          enrollment_id TEXT NOT NULL,
          payment_id TEXT,
          valor NUMERIC(10,2),
          motivo TEXT,
          status TEXT NOT NULL,
          detalhe TEXT,
          created_at TIMESTAMP(3) NOT NULL DEFAULT NOW(),
          updated_at TIMESTAMP(3) NOT NULL DEFAULT NOW()
        )`
      )
      .then(() => undefined)
      .catch((e) => {
        tabela = null;
        throw e;
      });
  }
  return tabela;
}

export interface SituacaoGarantia {
  elegivel: boolean;
  motivo: string | null;
  prazoAte: string | null; // ISO
  pedido: { status: string; criadoEm: string; detalhe: string | null } | null;
}

export async function situacaoGarantia(userId: string, courseId: string): Promise<SituacaoGarantia> {
  await garantirTabelaReembolsos();
  const pedido = (
    await prisma.$queryRaw<{ status: string; created_at: Date; detalhe: string | null }[]>`
      SELECT status, created_at, detalhe FROM reembolsos WHERE user_id = ${userId} AND course_id = ${courseId}
      ORDER BY created_at DESC LIMIT 1`
  )[0];
  const pedidoInfo = pedido ? { status: pedido.status, criadoEm: pedido.created_at.toISOString(), detalhe: pedido.detalhe } : null;

  const enr = await prisma.enrollment.findFirst({
    where: { userId, courseId },
    include: { payments: { where: { status: "APROVADO" }, orderBy: { paidAt: "desc" }, take: 1 } },
  });
  const pag = enr?.payments[0];
  if (!enr || !pag || !pag.paidAt) {
    return { elegivel: false, motivo: "A garantia vale para compras pagas pelo site.", prazoAte: null, pedido: pedidoInfo };
  }
  if (pag.provider === "cortesia" || Number(pag.amount) === 0) {
    return { elegivel: false, motivo: "Curso liberado como cortesia.", prazoAte: null, pedido: pedidoInfo };
  }
  const prazo = new Date(pag.paidAt.getTime() + DIAS_GARANTIA * 86400000);
  const base = { prazoAte: prazo.toISOString(), pedido: pedidoInfo };
  if (pedido && ["solicitado", "reembolsado"].includes(pedido.status)) {
    return { ...base, elegivel: false, motivo: "Já existe um pedido de cancelamento para este curso." };
  }
  if (Date.now() > prazo.getTime()) {
    return { ...base, elegivel: false, motivo: `O prazo de ${DIAS_GARANTIA} dias terminou em ${prazo.toLocaleDateString("pt-BR", { timeZone: "America/Sao_Paulo" })}.` };
  }
  const cert = await prisma.certificate.findFirst({ where: { userId, courseId } });
  if (cert) {
    return { ...base, elegivel: false, motivo: "O certificado já foi emitido: o curso foi concluído e entregue." };
  }
  return { ...base, elegivel: true, motivo: null };
}

/** Executa o cancelamento: estorna no Asaas e encerra o acesso. */
export async function solicitarReembolso(userId: string, courseId: string, motivo: string) {
  const sit = await situacaoGarantia(userId, courseId);
  if (!sit.elegivel) return { ok: false as const, erro: sit.motivo ?? "Cancelamento indisponível." };

  const enr = await prisma.enrollment.findFirst({
    where: { userId, courseId },
    include: { payments: { where: { status: "APROVADO" }, orderBy: { paidAt: "desc" }, take: 1 } },
  });
  const pag = enr!.payments[0];
  const id = crypto.randomUUID();
  let status = "solicitado";
  let detalhe: string | null = null;

  if (pag.provider === "asaas" && pag.externalId && asaasConfigurado()) {
    try {
      // Compra de vários cursos numa cobrança só: devolve apenas o valor deste curso
      const juntos = await prisma.payment.count({ where: { externalId: pag.externalId } });
      await estornarCobranca(
        pag.externalId,
        `Garantia de ${DIAS_GARANTIA} dias - cancelamento solicitado pelo aluno`,
        juntos > 1 ? Number(pag.amount) : undefined,
      );
      status = "reembolsado";
      detalhe = "Estorno enviado ao Asaas. O valor volta pelo mesmo meio de pagamento (Pix ou cartão).";
    } catch (e) {
      // Ex.: boleto — o Asaas não devolve automaticamente; a escola faz a devolução manual.
      detalhe = `Estorno automático não realizado: ${(e as Error).message}. A escola fará a devolução e entrará em contato.`;
    }
  } else {
    detalhe = "Pagamento fora do Asaas: a escola fará a devolução e entrará em contato.";
  }

  await prisma.$executeRaw`
    INSERT INTO reembolsos (id, user_id, course_id, enrollment_id, payment_id, valor, motivo, status, detalhe)
    VALUES (${id}, ${userId}, ${courseId}, ${enr!.id}, ${pag.id}, ${pag.amount}, ${motivo.slice(0, 500)}, ${status}, ${detalhe})`;

  // O acesso ao curso é encerrado na hora em qualquer caso
  await prisma.enrollment.update({ where: { id: enr!.id }, data: { status: "CANCELADO" } });
  if (status === "reembolsado") {
    await prisma.payment.update({ where: { id: pag.id }, data: { status: "REEMBOLSADO" } });
  }
  return { ok: true as const, status, detalhe };
}
