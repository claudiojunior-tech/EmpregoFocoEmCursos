import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import prisma from "@/lib/prisma";
import { exigirAdmin } from "@/lib/sessao";

// PATCH: bloquear (CANCELADO) ou reativar (ATIVO) uma matrícula, ou criar nova senha para o aluno
export async function PATCH(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  if (!(await exigirAdmin())) {
    return NextResponse.json({ error: "Acesso restrito à administração." }, { status: 403 });
  }
  const { id } = await params;
  const body = (await request.json().catch(() => ({}))) as { status?: string; novaSenha?: string };
  const { status } = body;

  // Nova senha provisória para o aluno desta matrícula (aluno que esqueceu a senha)
  if (body.novaSenha !== undefined) {
    if (typeof body.novaSenha !== "string" || body.novaSenha.length < 6) {
      return NextResponse.json({ error: "A senha precisa ter pelo menos 6 caracteres." }, { status: 400 });
    }
    const m = await prisma.enrollment.findUnique({ where: { id }, include: { user: true, course: { select: { title: true } } } });
    if (!m) return NextResponse.json({ error: "Matrícula não encontrada." }, { status: 404 });
    if (m.user.role === "ADMIN") return NextResponse.json({ error: "Não é possível trocar a senha de uma conta de administração por aqui." }, { status: 400 });
    await prisma.user.update({ where: { id: m.userId }, data: { passwordHash: await bcrypt.hash(body.novaSenha, 12) } });
    return NextResponse.json({ ok: true, aluno: { nome: m.user.name, email: m.user.email, telefone: m.user.phone }, curso: m.course.title });
  }

  if (status !== "ATIVO" && status !== "CANCELADO") {
    return NextResponse.json({ error: "Status inválido." }, { status: 400 });
  }
  const e = await prisma.enrollment.update({ where: { id }, data: { status } }).catch(() => null);
  if (!e) return NextResponse.json({ error: "Matrícula não encontrada." }, { status: 404 });
  return NextResponse.json({ ok: true, status: e.status });
}
