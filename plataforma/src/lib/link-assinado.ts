import { createHmac, timingSafeEqual } from "crypto";
import { AUTH_SECRET } from "@/lib/auth-config";

// Links de download assinados.
//
// No celular (principalmente Android e navegadores de dentro do Instagram,
// WhatsApp e Facebook), o "Baixar" é entregue ao gerenciador de downloads do
// aparelho, que busca o arquivo de novo SEM os cookies de login. Com isso a
// rota respondia "Não autenticado" e o download ficava parado / falhava.
// O link assinado prova que quem pediu é o dono do certificado, sem depender
// do cookie, e expira sozinho.

function assinatura(recurso: string, exp: number) {
  return createHmac("sha256", `download:${AUTH_SECRET}`).update(`${recurso}.${exp}`).digest("base64url");
}

export function assinarLink(recurso: string, minutos = 120): string {
  const exp = Math.floor(Date.now() / 1000) + minutos * 60;
  return `${exp}.${assinatura(recurso, exp)}`;
}

export function linkValido(recurso: string, token: string | null | undefined): boolean {
  if (!token) return false;
  const [expTxt, sig] = token.split(".");
  const exp = Number(expTxt);
  if (!exp || !sig || exp < Date.now() / 1000) return false;
  const esperado = Buffer.from(assinatura(recurso, exp));
  const recebido = Buffer.from(sig);
  return esperado.length === recebido.length && timingSafeEqual(esperado, recebido);
}
