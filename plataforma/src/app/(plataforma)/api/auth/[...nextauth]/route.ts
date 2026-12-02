import NextAuth from "next-auth";
import { authOptions } from "@/lib/auth";

// NextAuth v4 exige NEXTAUTH_URL definido antes da criação do handler.
// Em ambientes serverless (Vercel), process.env pode não estar disponível
// no momento da importação do módulo, então definimos aqui como fallback.
if (!process.env.NEXTAUTH_URL) {
  process.env.NEXTAUTH_URL = "https://empregofocoemcursos.vercel.app";
}

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };