import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import prisma from "@/lib/prisma";

// Dados básicos do aluno logado, para a compra não pedir de novo o que já temos.
export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return NextResponse.json({ logado: false });
  const u = await prisma.user.findUnique({ where: { id: session.user.id }, select: { name: true, email: true, cpf: true, phone: true } });
  if (!u) return NextResponse.json({ logado: false });
  const d = (u.cpf || "").replace(/\D/g, "");
  return NextResponse.json({
    logado: true,
    nome: u.name,
    email: u.email,
    temCpf: d.length === 11,
    cpfMascarado: d.length === 11 ? `***.***.${d.slice(6, 9)}-${d.slice(9)}` : null,
    telefone: u.phone ?? "",
  });
}
