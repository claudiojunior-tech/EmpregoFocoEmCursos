import NextAuth from "next-auth";
import { authOptions } from "@/lib/auth";
import { SITE_URL } from "@/lib/site";

// Na Vercel, garante a URL pública caso NEXTAUTH_URL não esteja definido.
// Em desenvolvimento local (fora da Vercel) o NextAuth detecta a URL sozinho.
if (!process.env.NEXTAUTH_URL && process.env.VERCEL) {
  process.env.NEXTAUTH_URL = SITE_URL;
}

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };
