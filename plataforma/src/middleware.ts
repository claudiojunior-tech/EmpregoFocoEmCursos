import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

export default withAuth(
  function middleware(req) {
    const token = req.nextauth.token;
    const pathname = req.nextUrl.pathname;

    // Proteger rotas de admin — apenas ADMIN pode acessar
    if (pathname.startsWith("/admin") && token?.role !== "ADMIN") {
      return NextResponse.redirect(new URL("/aluno", req.url));
    }

    // Proteger rotas de aluno — qualquer usuário autenticado pode acessar
    if (pathname.startsWith("/aluno") && !token) {
      return NextResponse.redirect(new URL("/login", req.url));
    }

    return NextResponse.next();
  },
  {
    callbacks: {
      authorized: ({ token, req }) => {
        const pathname = req.nextUrl.pathname;
        // Rotas públicas não exigem token
        if (
          pathname.startsWith("/login") ||
          pathname.startsWith("/cadastro") ||
          pathname.startsWith("/verificar-certificado") ||
          pathname.startsWith("/api/auth") ||
          pathname === "/"
        ) {
          return true;
        }
        // Todas as outras rotas exigem autenticação
        return !!token;
      },
    },
  }
);

export const config = {
  matcher: ["/admin/:path*", "/aluno/:path*"],
};