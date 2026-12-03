import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";
import { AUTH_SECRET, SESSION_COOKIE_NAME } from "@/lib/auth-config";

// Obs.: no Next.js 16 este arquivo pode ser renomeado para "proxy.ts" (aviso de depreciação apenas).
// Protege /aluno (qualquer usuário logado) e /admin (somente ADMIN).
export default withAuth(
  function proxy(req) {
    const token = req.nextauth.token;
    const { pathname } = req.nextUrl;

    if (pathname.startsWith("/admin") && token?.role !== "ADMIN") {
      return NextResponse.redirect(new URL("/aluno", req.url));
    }

    return NextResponse.next();
  },
  {
    // Mesmo segredo e mesmo cookie usados no login (ver src/lib/auth-config.ts)
    secret: AUTH_SECRET,
    cookies: { sessionToken: { name: SESSION_COOKIE_NAME } },
    pages: { signIn: "/login", error: "/login" },
    callbacks: {
      authorized: ({ token }) => !!token,
    },
  }
);

export const config = {
  matcher: ["/admin/:path*", "/aluno/:path*"],
};
