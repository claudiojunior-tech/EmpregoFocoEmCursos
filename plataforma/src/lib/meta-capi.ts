import { createHash } from "crypto";
import prisma from "./prisma";
import { SITE_URL } from "@/lib/site";

// Meta Conversions API: envia a COMPRA direto do servidor quando o pagamento é confirmado.
// Garante que o Meta conte a venda mesmo quando o aluno paga no app do banco e não volta ao site.
// Só funciona com META_CAPI_TOKEN configurado na Vercel (gerado no Gerenciador de Eventos do Meta).

const sha = (v: string) => createHash("sha256").update(v.trim().toLowerCase()).digest("hex");

let tabela: Promise<void> | null = null;
function garantirTabela() {
  if (!tabela) {
    tabela = prisma
      .$executeRawUnsafe(`CREATE TABLE IF NOT EXISTS rastreio_checkout (
        enrollment_id TEXT PRIMARY KEY, fbp TEXT, fbc TEXT, ip TEXT, ua TEXT, url TEXT,
        atualizado_em TIMESTAMPTZ NOT NULL DEFAULT NOW())`)
      .then(() => undefined)
      .catch((e) => { tabela = null; throw e; });
  }
  return tabela;
}

/** Guarda os identificadores do navegador no momento da compra (para ligar a venda ao anúncio). */
export async function salvarRastreio(enrollmentId: string, d: { fbp?: string | null; fbc?: string | null; ip?: string | null; ua?: string | null; url?: string | null }) {
  try {
    await garantirTabela();
    await prisma.$executeRaw`
      INSERT INTO rastreio_checkout (enrollment_id, fbp, fbc, ip, ua, url) VALUES (${enrollmentId}, ${d.fbp ?? null}, ${d.fbc ?? null}, ${d.ip ?? null}, ${d.ua ?? null}, ${d.url ?? null})
      ON CONFLICT (enrollment_id) DO UPDATE SET fbp = COALESCE(EXCLUDED.fbp, rastreio_checkout.fbp), fbc = COALESCE(EXCLUDED.fbc, rastreio_checkout.fbc),
        ip = EXCLUDED.ip, ua = EXCLUDED.ua, url = EXCLUDED.url, atualizado_em = NOW()`;
  } catch (e) {
    console.error("rastreio_checkout:", e);
  }
}

/** Envia o evento Purchase para o Meta (mesmo event_id do navegador, para não contar duas vezes). */
export async function enviarCompraMeta(paymentId: string) {
  const token = process.env.META_CAPI_TOKEN;
  const pixel = process.env.META_PIXEL_ID || process.env.NEXT_PUBLIC_META_PIXEL_ID || "1990491815242802";
  if (!token) return;
  try {
    const p = await prisma.payment.findUnique({
      where: { id: paymentId },
      include: { enrollment: { include: { user: true, course: { select: { title: true, slug: true } } } } },
    });
    if (!p || p.status !== "APROVADO" || Number(p.amount) <= 0) return;
    await garantirTabela();
    const r = (await prisma.$queryRaw<{ fbp: string | null; fbc: string | null; ip: string | null; ua: string | null; url: string | null }[]>`
      SELECT fbp, fbc, ip, ua, url FROM rastreio_checkout WHERE enrollment_id = ${p.enrollmentId}`)[0];
    const u = p.enrollment.user;
    const tel = (u.phone ?? "").replace(/\D/g, "");
    const nomes = u.name.trim().split(/\s+/);
    const user_data: Record<string, unknown> = {
      em: [sha(u.email)],
      external_id: [sha(u.id)],
      fn: [sha(nomes[0] ?? "")],
      ln: nomes.length > 1 ? [sha(nomes[nomes.length - 1])] : undefined,
      ph: tel ? [sha(tel.length <= 11 ? `55${tel}` : tel)] : undefined,
      country: [sha("br")],
      client_ip_address: r?.ip || undefined,
      client_user_agent: r?.ua || undefined,
      fbp: r?.fbp || undefined,
      fbc: r?.fbc || undefined,
    };
    const corpo = {
      data: [{
        event_name: "Purchase",
        event_time: Math.floor((p.paidAt ?? new Date()).getTime() / 1000),
        event_id: p.id,
        action_source: "website",
        event_source_url: r?.url || `${SITE_URL}/comprar/${p.enrollment.course.slug}`,
        user_data,
        custom_data: { currency: "BRL", value: Number(p.amount), content_name: p.enrollment.course.title, content_ids: [p.enrollment.course.slug], content_type: "product" },
      }],
      ...(process.env.META_CAPI_TEST_CODE ? { test_event_code: process.env.META_CAPI_TEST_CODE } : {}),
    };
    const resp = await fetch(`https://graph.facebook.com/v21.0/${pixel}/events?access_token=${encodeURIComponent(token)}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(corpo),
    });
    if (!resp.ok) console.error("Meta CAPI:", resp.status, (await resp.text()).slice(0, 300));
  } catch (e) {
    console.error("Meta CAPI falhou:", e);
  }
}
