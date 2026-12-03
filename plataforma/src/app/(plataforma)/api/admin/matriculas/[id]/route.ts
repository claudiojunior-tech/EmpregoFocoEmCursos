import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { exigirAdmin } from "@/lib/sessao";

// PATCH: bloquear (CANCELADO) ou reativar (ATIVO) uma matrícula
export async function PATCH(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  if (!(await exigirAdmin())) {
    return NextResponse.json({ error: "Acesso restrito à administração." }, { status: 403 });
  }
  const { id } = await params;
  const { status } = (await request.json()) as { status?: string };
  if (status !== "ATIVO" && status !== "CANCELADO") {
    return NextResponse.json({ error: "Status inválido." }, { status: 400 });
  }
  const e = await prisma.enrollment.update({ where: { id }, data: { status } }).catch(() => null);
  if (!e) return NextResponse.json({ error: "Matrícula não encontrada." }, { status: 404 });
  return NextResponse.json({ ok: true, status: e.status });
}
