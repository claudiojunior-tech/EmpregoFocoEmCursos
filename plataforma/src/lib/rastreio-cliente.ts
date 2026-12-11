// Eventos de anúncios no navegador (Meta Pixel + Google Ads).
// Os IDs são os mesmos da página inicial (public/index.html).
export const META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID || "1990491815242802";
export const GOOGLE_ADS_IDS = ["AW-18578968431", "AW-18546745052"];
/** Rótulo da conversão "Compra" criada no Google Ads (ex.: AW-18578968431/AbCdEf). Opcional. */
export const GOOGLE_ADS_COMPRA = process.env.NEXT_PUBLIC_GOOGLE_ADS_COMPRA || "";

type Fn = ((...a: unknown[]) => void) & { queue?: unknown[]; callMethod?: Fn; push?: Fn; loaded?: boolean; version?: string };
declare global {
  interface Window { fbq?: Fn; _fbq?: Fn; gtag?: Fn; dataLayer?: unknown[]; __tagsProntas?: boolean }
}

/**
 * Prepara o Meta Pixel e o Google Ads na hora (fila), antes mesmo dos scripts carregarem.
 * Assim nenhum evento se perde: quando os scripts chegam, eles enviam o que está na fila.
 */
export function garantirTags() {
  if (typeof window === "undefined" || window.__tagsProntas) return;
  window.__tagsProntas = true;
  if (!window.fbq) {
    const n: Fn = function (...args: unknown[]) {
      if (n.callMethod) n.callMethod(...args);
      else n.queue!.push(args);
    };
    n.queue = []; n.push = n; n.loaded = true; n.version = "2.0";
    window.fbq = n; window._fbq = n;
  }
  window.fbq("init", META_PIXEL_ID);
  window.dataLayer = window.dataLayer || [];
  if (!window.gtag) {
    // eslint-disable-next-line prefer-rest-params
    window.gtag = function () { window.dataLayer!.push(arguments); } as Fn;
  }
  window.gtag("js", new Date());
  for (const id of GOOGLE_ADS_IDS) window.gtag("config", id);
}

const GOOGLE: Record<string, string> = {
  ViewContent: "view_item",
  CompleteRegistration: "sign_up",
  AddToCart: "add_to_cart",
  InitiateCheckout: "begin_checkout",
  AddPaymentInfo: "add_payment_info",
  Purchase: "purchase",
};

/** Envia um evento padrão para o Meta e o equivalente para o Google. */
export function rastrear(
  nome: "ViewContent" | "CompleteRegistration" | "AddToCart" | "InitiateCheckout" | "AddPaymentInfo" | "Purchase",
  dados: { valor?: number; curso?: string; slug?: string; forma?: string } = {},
  eventId?: string,
) {
  if (typeof window === "undefined") return;
  garantirTags();
  const meta: Record<string, unknown> = { currency: "BRL" };
  if (dados.valor !== undefined) meta.value = dados.valor;
  if (dados.curso) meta.content_name = dados.curso;
  if (dados.slug) { meta.content_ids = [dados.slug]; meta.content_type = "product"; }
  try { window.fbq?.("track", nome, meta, eventId ? { eventID: eventId } : undefined); } catch {}
  try {
    window.gtag?.("event", GOOGLE[nome], {
      currency: "BRL",
      value: dados.valor,
      transaction_id: eventId,
      payment_type: dados.forma,
      items: dados.slug ? [{ item_id: dados.slug, item_name: dados.curso, price: dados.valor, quantity: 1 }] : undefined,
    });
    if (nome === "Purchase" && GOOGLE_ADS_COMPRA) {
      window.gtag?.("event", "conversion", { send_to: GOOGLE_ADS_COMPRA, value: dados.valor, currency: "BRL", transaction_id: eventId });
    }
  } catch {}
}
