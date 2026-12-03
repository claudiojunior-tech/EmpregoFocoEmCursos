import { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import prisma from "./prisma";
import { AUTH_SECRET, USE_SECURE_COOKIES, SESSION_COOKIE_NAME } from "./auth-config";

declare module "next-auth" {
 interface User {
 id: string;
 name: string;
 email: string;
 role: "ALUNO" | "ADMIN";
 }
 interface Session {
 user: {
 id: string;
 name: string;
 email: string;
 role: "ALUNO" | "ADMIN";
 };
 }
}

declare module "next-auth/jwt" {
 interface JWT {
 id: string;
 role: "ALUNO" | "ADMIN";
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
 async authorize(credentials) {
 if (!credentials?.email || !credentials?.password) return null;

 const user = await prisma.user.findUnique({
 where: { email: credentials.email.toLowerCase().trim() },
 });

 if (!user) return null;

 const isValid = await bcrypt.compare(credentials.password, user.passwordHash);
 if (!isValid) return null;

 return {
 id: user.id,
 name: user.name,
 email: user.email,
 role: user.role,
 };
 },
 }),
 ],
 session: { strategy: "jwt", maxAge: 30 * 24 * 60 * 60 },
 callbacks: {
 jwt({ token, user }) {
 if (user) {
 token.id = user.id;
 token.role = user.role;
 }
 return token;
 },
 session({ session, token }) {
 if (token && session.user) {
 session.user.id = token.id;
 session.user.role = token.role;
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
