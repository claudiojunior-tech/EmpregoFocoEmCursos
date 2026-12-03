// Configuração compartilhada entre o handler do NextAuth (/api/auth) e o proxy
// (proteção das rotas /aluno e /admin). Este arquivo NÃO pode importar o Prisma,
// porque também é usado pelo proxy.
//
// IMPORTANTE: o login e o proxy PRECISAM usar exatamente o mesmo segredo e o
// mesmo nome de cookie. Antes, o proxy lia apenas process.env.NEXTAUTH_SECRET
// (que não está definido na Vercel) e o login usava um segredo reserva —
// resultado: o login "funcionava", mas /aluno sempre voltava para
// /login?error=Configuration.

// Reserva usada só se NEXTAUTH_SECRET não existir: é derivada da DATABASE_URL,
// que é privada (fica só nas variáveis da Vercel, nunca no GitHub). Assim
// ninguém que leia o código público consegue forjar uma sessão.
const FALLBACK_SECRET = process.env.DATABASE_URL
  ? `nextauth-derivado:${process.env.DATABASE_URL}`
  : "dev-local-somente";

if (!process.env.NEXTAUTH_SECRET && process.env.NODE_ENV === "production") {
  console.warn(
    "[auth] NEXTAUTH_SECRET não definido. Usando segredo reserva — defina NEXTAUTH_SECRET nas variáveis de ambiente da Vercel."
  );
}

export const AUTH_SECRET = process.env.NEXTAUTH_SECRET || FALLBACK_SECRET;

// Cookies "__Secure-" só funcionam em HTTPS. Na Vercel é sempre HTTPS;
// em desenvolvimento local (http://localhost) usamos o nome comum.
const baseUrl =
  process.env.NEXTAUTH_URL ||
  (process.env.VERCEL ? "https://empregofocoemcursos.vercel.app" : "http://localhost:3000");

export const USE_SECURE_COOKIES = baseUrl.startsWith("https://");

export const SESSION_COOKIE_NAME = USE_SECURE_COOKIES
  ? "__Secure-next-auth.session-token"
  : "next-auth.session-token";
