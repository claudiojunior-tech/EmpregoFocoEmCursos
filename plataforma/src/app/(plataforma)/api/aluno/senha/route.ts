import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import bcrypt from "bcryptjs";
import { authOptions } from "@/lib/auth";
import prisma from "@/lib/prisma";
import { consumirLimite } from "@/lib/seguranca";

// Troca de senha do usuário logado (aluno ou administradora)
export async function POST(request: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return NextResponse.json({ error: "Não autenticado" }, { status: 401 });
  if (!(await consumirLimite(`senha:${session.user.id}`, 8, 900))) {
    return NextResponse.json({ error: "Muitas tentativas. Aguarde 15 minutos." }, { status: 429 });
  }
  const { atual, nova } = (await request.json().catch(() => ({}))) as { atual?: string; nova?: string };
  if (!atual || !nova) return NextResponse.json({ error: "Preencha a senha atual e a nova." }, { status: 400 });
  if (nova.length < 8 || nova.length > 100 || !/[A-Za-z]/.test(nova) || !/\d/.test(nova)) {
    return NextResponse.json({ error: "A nova senha precisa ter pelo menos 8 caracteres, com letras e números." }, { status: 400 });
  }
  if (["admin123", "12345678", "senha123", "password1"].includes(nova.toLowerCase())) {
    return NextResponse.json({ error: "Escolha uma senha menos óbvia." }, { status: 400 });
  }
  const user = await prisma.user.findUnique({ where: { id: session.user.id } });
  if (!user || !(await bcrypt.compare(atual, user.passwordHash))) {
    return NextResponse.json({ error: "Senha atual incorreta." }, { status: 400 });
  }
  await prisma.user.update({ where: { id: user.id }, data: { passwordHash: await bcrypt.hash(nova, 12) } });
  return NextResponse.json({ ok: true });
}
