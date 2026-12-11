import prisma from "./prisma";
import { enviarCompraMeta } from "./meta-capi";

// ─────────────────────────────────────────────────────────────────────────────
// Integração com o Asaas (gateway de pagamento).
// Variáveis de ambiente (Vercel → Settings → Environment Variables):
//   ASAAS_API_KEY        chave de API do Asaas (obrigatória)
//   ASAAS_WEBHOOK_TOKEN  token de autenticação do webhook (obrigatório)
//   ASAAS_AMBIENTE       "sandbox" para testes (opcional; padrão produção)
// O aluno paga na página segura do próprio Asaas (Pix, cartão ou boleto):
// nenhum dado de cartão passa pelo nosso site.
// ─────────────────────────────────────────────────────────────────────────────

import { SITE_URL } from "./site";
export { SITE_URL };
// O Asaas só aceita retorno (callback) para o domínio cadastrado na conta. Enquanto
// o cadastro lá estiver com o endereço antigo, usamos ele — que já redireciona
// para o domínio novo.
const RETORNO_ASAAS = "https://empregofocoemcursos.vercel.app";

function baseUrl() {
  if (process.env.ASAAS_API_URL) return process.env.ASAAS_API_URL;
  return process.env.ASAAS_AMBIENTE === "sandbox" ? "https://api-sandbox.asaas.com/v3" : "https://api.asaas.com/v3";
}

export class AsaasErro extends Error {}

export function asaasConfigurado() {
  return !!process.env.ASAAS_API_KEY;
}

async function chamar<T>(path: string, init?: { method?: string; body?: unknown }): Promise<T> {
  const key = process.env.ASAAS_API_KEY;
  if (!key) throw new AsaasErro("Pagamento on-line ainda não configurado (ASAAS_API_KEY).");
  const r = await fetch(baseUrl() + path, {
    method: init?.method ?? "GET",
    headers: { "Content-Type": "application/json", "User-Agent": "EmpregoEmFocoCursos/1.0", access_token: key },
    body: init?.body ? JSON.stringify(init.body) : undefined,
    cache: "no-store",
  });
  const txt = await r.text();
  let data: { errors?: { description?: string }[] } & Record<string, unknown> = {};
  try { data = JSON.parse(txt); } catch {}
  if (!r.ok) {
    const msg = data.errors?.[0]?.description || `Erro ${r.status} no gateway de pagamento`;
    throw new AsaasErro(msg);
  }
  return data as T;
}

export interface CobrancaAsaas {
  id: string;
  status: string;
  value: number;
  invoiceUrl?: string;
  externalReference?: string | null;
  deleted?: boolean;
  paymentDate?: string | null;
  confirmedDate?: string | null;
  billingType?: string;
  bankSlipUrl?: string | null;
  dueDate?: string;
}

export type FormaPagamento = "PIX" | "BOLETO" | "CREDIT_CARD" | "UNDEFINED";

export const STATUS_PAGO = ["CONFIRMED", "RECEIVED", "RECEIVED_IN_CASH"];
export const STATUS_ESTORNO = ["REFUNDED", "REFUND_REQUESTED", "REFUND_IN_PROGRESS", "CHARGEBACK_REQUESTED", "CHARGEBACK_DISPUTE", "AWAITING_CHARGEBACK_REVERSAL"];

let tabela: Promise<void> | null = null;
function garantirTabelas() {
  if (!tabela) {
    tabela = (async () => {
      await prisma.$executeRawUnsafe(`
        CREATE TABLE IF NOT EXISTS asaas_clientes (
          user_id TEXT PRIMARY KEY, customer_id TEXT NOT NULL, criado_em TIMESTAMPTZ NOT NULL DEFAULT NOW())`);
      await prisma.$executeRawUnsafe(`
        CREATE TABLE IF NOT EXISTS asaas_eventos (
          id TEXT PRIMARY KEY, evento TEXT, recebido_em TIMESTAMPTZ NOT NULL DEFAULT NOW())`);
    })().catch((e) => { tabela = null; throw e; });
  }
  return tabela;
}

/** Retorna o id de cliente do Asaas do usuário, criando se necessário. */
export async function clienteAsaas(u: { id: string; name: string; email: string; cpf: string; phone?: string | null }) {
  await garantirTabelas();
  const r = await prisma.$queryRaw<{ customer_id: string }[]>`SELECT customer_id FROM asaas_clientes WHERE user_id = ${u.id}`;
  if (r[0]) return r[0].customer_id;
  const c = await chamar<{ id: string }>("/customers", {
    method: "POST",
    body: {
      name: u.name,
      cpfCnpj: u.cpf.replace(/\D/g, ""),
      email: u.email,
      mobilePhone: u.phone?.replace(/\D/g, "") || undefined,
      externalReference: u.id,
    },
  });
  await prisma.$executeRaw`INSERT INTO asaas_clientes (user_id, customer_id) VALUES (${u.id}, ${c.id}) ON CONFLICT (user_id) DO NOTHING`;
  return c.id;
}

function vencimento(dias: number) {
  const d = new Date(Date.now() + dias * 86400000);
  return new Intl.DateTimeFormat("en-CA", { timeZone: "America/Sao_Paulo" }).format(d); // YYYY-MM-DD
}

export async function criarCobranca(opts: { customer: string; valor: number; descricao: string; referencia: string; forma?: FormaPagamento }) {
  const base = {
    customer: opts.customer,
    billingType: opts.forma ?? "UNDEFINED", // forma escolhida pelo aluno no site
    value: opts.valor,
    dueDate: vencimento(2),
    description: opts.descricao.slice(0, 500),
    externalReference: opts.referencia,
  };
  try {
    return await chamar<CobrancaAsaas>("/payments", {
      method: "POST",
      body: { ...base, callback: { successUrl: `${RETORNO_ASAAS}/aluno?pagamento=ok`, autoRedirect: true } },
    });
  } catch (e) {
    // Se o domínio de retorno não estiver cadastrado na conta Asaas, cria sem redirecionamento
    if (e instanceof AsaasErro && /callback|successUrl|dom[ií]nio|site/i.test(e.message)) {
      return chamar<CobrancaAsaas>("/payments", { method: "POST", body: base });
    }
    throw e;
  }
}

/** Troca a forma de pagamento de uma cobrança ainda pendente. */
export function alterarFormaCobranca(id: string, forma: FormaPagamento) {
  return chamar<CobrancaAsaas>(`/payments/${encodeURIComponent(id)}`, { method: "PUT", body: { billingType: forma } });
}

/** Remove uma cobrança pendente que não será mais usada. */
export async function removerCobranca(id: string) {
  await chamar(`/payments/${encodeURIComponent(id)}`, { method: "DELETE" }).catch(() => {});
}

/** Código Pix copia e cola + QR Code (imagem PNG em base64). */
export function dadosPix(id: string) {
  return chamar<{ encodedImage: string; payload: string; expirationDate?: string }>(`/payments/${encodeURIComponent(id)}/pixQrCode`);
}

/** Linha digitável do boleto (para copiar e colar no app do banco). */
export function dadosBoleto(id: string) {
  return chamar<{ identificationField: string; nossoNumero?: string; barCode?: string }>(`/payments/${encodeURIComponent(id)}/identificationField`);
}

export function consultarCobranca(id: string) {
  return chamar<CobrancaAsaas>(`/payments/${encodeURIComponent(id)}`);
}

/** Registra o evento do webhook; retorna false se já foi processado (duplicado). */
export async function registrarEvento(id: string, evento: string) {
  await garantirTabelas();
  const r = await prisma.$queryRaw<{ id: string }[]>`
    INSERT INTO asaas_eventos (id, evento) VALUES (${id}, ${evento}) ON CONFLICT (id) DO NOTHING RETURNING id`;
  return r.length > 0;
}

/**
 * Consulta a cobrança DIRETAMENTE no Asaas (fonte oficial) e atualiza
 * pagamento(s) + matrícula(s). Nunca confia apenas no conteúdo do webhook.
 * Uma cobrança pode valer para vários cursos (compra pelo carrinho): todos os
 * pagamentos ligados a ela são atualizados juntos.
 */
export async function sincronizarCobranca(asaasId: string) {
  const cob = await consultarCobranca(asaasId);
  const ref = cob.externalReference && !cob.externalReference.startsWith("pedido:") ? cob.externalReference : null;
  const pagamentos = await prisma.payment.findMany({
    where: { provider: "asaas", OR: [{ externalId: cob.id }, ...(ref ? [{ id: ref }] : [])] },
    include: { enrollment: true },
  });
  if (!pagamentos.length) return { ok: false, motivo: "cobrança não pertence a este site" };

  if (STATUS_PAGO.includes(cob.status) && !cob.deleted) {
    const devido = pagamentos.reduce((s, p) => s + Number(p.amount), 0);
    if (Number(cob.value) + 0.001 < devido) return { ok: false, motivo: "valor pago menor que o devido" };
    const novos = pagamentos.filter((p) => p.status !== "APROVADO" && p.status !== "REEMBOLSADO");
    const dados = { status: cob.status, billingType: cob.billingType ?? null, invoiceUrl: cob.invoiceUrl ?? null };
    const pagoEm = new Date(cob.confirmedDate || cob.paymentDate || Date.now());
    await prisma.$transaction(
      novos.flatMap((p) => [
        prisma.payment.update({ where: { id: p.id }, data: { status: "APROVADO", paidAt: pagoEm, externalId: cob.id, webhookData: dados } }),
        prisma.enrollment.update({
          where: { id: p.enrollmentId },
          data: { status: p.enrollment.status === "CONCLUIDO" ? "CONCLUIDO" : "ATIVO" },
        }),
      ]),
    );
    // Venda nova: avisa o Meta pelo servidor (Conversions API), uma vez por curso
    for (const p of novos) await enviarCompraMeta(p.id);
    return { ok: true, status: "APROVADO" };
  }
  if (STATUS_ESTORNO.includes(cob.status)) {
    await prisma.$transaction(
      pagamentos.flatMap((p) => [
        prisma.payment.update({ where: { id: p.id }, data: { status: "REEMBOLSADO", webhookData: { status: cob.status } } }),
        prisma.enrollment.update({ where: { id: p.enrollmentId }, data: { status: "CANCELADO" } }),
      ]),
    );
    return { ok: true, status: "REEMBOLSADO" };
  }
  if (cob.deleted) {
    await prisma.payment.updateMany({
      where: { id: { in: pagamentos.filter((p) => p.status === "PENDENTE").map((p) => p.id) } },
      data: { status: "RECUSADO", webhookData: { status: "DELETED" } },
    });
    return { ok: true, status: "CANCELADA" };
  }
  return { ok: true, status: cob.status, invoiceUrl: cob.invoiceUrl };
}

/** Estorna (devolve) uma cobrança paga — usado na garantia de 7 dias. Pix e cartão. */
export async function estornarCobranca(asaasId: string, descricao: string, valor?: number) {
  // valor: estorno parcial (um curso de uma compra com vários cursos)
  return chamar<CobrancaAsaas>(`/payments/${encodeURIComponent(asaasId)}/refund`, {
    method: "POST",
    body: { description: descricao, ...(valor ? { value: valor } : {}) },
  });
}
