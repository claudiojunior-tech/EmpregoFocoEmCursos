import prisma from "./prisma";
import { timingSafeEqual, createHash } from "crypto";

// ─────────────────────────────────────────────────────────────────────────────
// Utilitários de segurança: limite de tentativas (anti força-bruta),
// comparação segura de tokens, IP do cliente e validação de CPF.
// ─────────────────────────────────────────────────────────────────────────────

let pronto: Promise<void> | null = null;
function garantirTabela() {
  if (!pronto) {
    pronto = prisma
      .$executeRawUnsafe(`
        CREATE TABLE IF NOT EXISTS limites_acesso (
          chave        TEXT PRIMARY KEY,
          contador     INTEGER NOT NULL DEFAULT 0,
          janela_inicio TIMESTAMPTZ NOT NULL DEFAULT NOW()
        )`)
      .then(() => undefined)
      .catch((e) => { pronto = null; throw e; });
  }
  return pronto;
}

const hash = (s: string) => createHash("sha256").update(s).digest("hex").slice(0, 40);

/** Retorna true se a chave já atingiu o limite dentro da janela (bloqueada). */
export async function estaBloqueado(chave: string, max: number, janelaSeg: number): Promise<boolean> {
  await garantirTabela();
  // Comparação de tempo feita no próprio banco (evita diferenças de fuso horário)
  const r = await prisma.$queryRaw<{ bloqueado: boolean }[]>`
    SELECT (contador >= ${max} AND janela_inicio > NOW() - make_interval(secs => ${janelaSeg})) AS bloqueado
    FROM limites_acesso WHERE chave = ${hash(chave)}`;
  return !!r[0]?.bloqueado;
}

/** Registra uma ocorrência (ex.: senha errada). Reinicia a janela se expirou. */
export async function registrarOcorrencia(chave: string, janelaSeg: number) {
  await garantirTabela();
  const h = hash(chave);
  await prisma.$executeRaw`
    INSERT INTO limites_acesso (chave, contador, janela_inicio) VALUES (${h}, 1, NOW())
    ON CONFLICT (chave) DO UPDATE SET
      contador = CASE WHEN limites_acesso.janela_inicio < NOW() - make_interval(secs => ${janelaSeg})
                      THEN 1 ELSE limites_acesso.contador + 1 END,
      janela_inicio = CASE WHEN limites_acesso.janela_inicio < NOW() - make_interval(secs => ${janelaSeg})
                      THEN NOW() ELSE limites_acesso.janela_inicio END`;
}

export async function limparOcorrencias(chave: string) {
  await garantirTabela();
  await prisma.$executeRaw`DELETE FROM limites_acesso WHERE chave = ${hash(chave)}`;
}

/** Verifica E registra (para ações como cadastro e geração de cobrança). */
export async function consumirLimite(chave: string, max: number, janelaSeg: number): Promise<boolean> {
  if (await estaBloqueado(chave, max, janelaSeg)) return false;
  await registrarOcorrencia(chave, janelaSeg);
  return true;
}

export function ipDoCliente(headers: Headers | Record<string, string | string[] | undefined> | undefined): string {
  if (!headers) return "desconhecido";
  const get = (k: string) =>
    headers instanceof Headers ? headers.get(k) : (Array.isArray(headers[k]) ? (headers[k] as string[])[0] : (headers[k] as string | undefined));
  const fwd = get("x-forwarded-for");
  return (fwd ? fwd.split(",")[0] : get("x-real-ip") || "desconhecido").trim();
}

export function compararSeguro(a: string, b: string): boolean {
  const ba = Buffer.from(a), bb = Buffer.from(b);
  return ba.length === bb.length && timingSafeEqual(ba, bb);
}

export function cpfValido(cpf: string): boolean {
  const c = cpf.replace(/\D/g, "");
  if (c.length !== 11 || /^(\d)\1{10}$/.test(c)) return false;
  const dv = (base: string, peso: number) => {
    let s = 0;
    for (const d of base) s += Number(d) * peso--;
    const r = (s * 10) % 11;
    return r === 10 ? 0 : r;
  };
  return dv(c.slice(0, 9), 10) === Number(c[9]) && dv(c.slice(0, 10), 11) === Number(c[10]);
}
