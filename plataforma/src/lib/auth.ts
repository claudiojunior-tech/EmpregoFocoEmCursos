import { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import prisma from "./prisma";
import { AUTH_SECRET, USE_SECURE_COOKIES, SESSION_COOKIE_NAME } from "./auth-config";
import { estaBloqueado, ipDoCliente, limparOcorrencias, registrarOcorrencia } from "./seguranca";

declare module "next-auth" {
 interface User {
 id: string;
 name: string;
 email: string;
 role: "ALUNO" | "ADMIN";
 senhaFraca?: boolean;
 }
 interface Session {
 user: {
 id: string;
 name: string;
 email: string;
 role: "ALUNO" | "ADMIN";
 senhaFraca?: boolean;
 };
 }
}

declare module "next-auth/jwt" {
 interface JWT {
 id: string;
 role: "ALUNO" | "ADMIN";
 senhaFraca?: boolean;
 }
}

export const authOptions: NextAuthOptions = {
 providers: [
 CredentialsProvider({
 name: "credentials",
 credentials: {
 email: { label: "Email", type: "email" },
 password: { label: "Senha", type: "password" },
 },
 async authorize(credentials, req) {
 if (!credentials?.email || !credentials?.password) return null;
 if (credentials.email.length > 200 || credentials.password.length > 200) return null;
 const email = credentials.email.toLowerCase().trim();

 // Anti força-bruta: 5 erros por email+IP em 15 min, 30 por IP
 const ip = ipDoCliente(req?.headers as Record<string, string | string[] | undefined>);
 const chaveEmail = `login:${email}:${ip}`;
 const chaveIp = `login-ip:${ip}`;
 if ((await estaBloqueado(chaveEmail, 5, 900)) || (await estaBloqueado(chaveIp, 30, 900))) {
 throw new Error("BLOQUEADO");
 }

 const user = await prisma.user.findUnique({ where: { email } });
 // Compara mesmo quando o usuário não existe (evita descobrir emails pelo tempo de resposta)
 const hashParaComparar = user?.passwordHash ?? "$2b$12$GUNJS0XNsU1RyCZSL0RVDeF8NCvRhWT3e.rKGQfg9BdzVqWzc1Q1y";
 const isValid = await bcrypt.compare(credentials.password, hashParaComparar);
 if (!user || !isValid) {
 await registrarOcorrencia(chaveEmail, 900);
 await registrarOcorrencia(chaveIp, 900);
 return null;
 }
 await limparOcorrencias(chaveEmail);

 return {
 id: user.id,
 name: user.name,
 email: user.email,
 role: user.role,
 senhaFraca: user.role === "ADMIN" && ["admin123", "123456", "12345678"].includes(credentials.password),
 };
 },
 }),
 ],
 session: { strategy: "jwt", maxAge: 30 * 24 * 60 * 60, updateAge: 24 * 60 * 60 }, // login fica salvo por 30 dias (renovado a cada acesso)
 callbacks: {
 jwt({ token, user, trigger }) {
 if (user) {
 token.id = user.id;
 token.role = user.role;
 token.senhaFraca = !!user.senhaFraca;
 }
 if (trigger === "update") token.senhaFraca = false;
 return token;
 },
 session({ session, token }) {
 if (token && session.user) {
 session.user.id = token.id;
 session.user.role = token.role;
 session.user.senhaFraca = !!token.senhaFraca;
 }
 return session;
 },
 },
 pages: {
 signIn: "/login",
 error: "/login",
 },
 secret: AUTH_SECRET,
 useSecureCookies: USE_SECURE_COOKIES,
 cookies: {
  sessionToken: {
   name: SESSION_COOKIE_NAME,
   options: {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    secure: USE_SECURE_COOKIES,
   },
  },
 },
};
