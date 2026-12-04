import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { exigirAdmin } from "@/lib/sessao";
import { garantirTabelaReembolsos } from "@/lib/garantia";

// Pedidos de cancelamento da garantia de 7 dias (painel admin).
export async function GET() {
  if (!(await exigirAdmin())) return NextResponse.json({ error: "Acesso restrito à administração." }, { status: 403 });
  await garantirTabelaReembolsos();
  const lista = await prisma.$queryRaw<
    { id: string; status: string; motivo: string | null; detalhe: string | null; valor: string | null; created_at: Date; nome: string; email: string; curso: string }[]
  >`SELECT r.id, r.status, r.motivo, r.detalhe, r.valor::text AS valor, r.created_at, u.name AS nome, u.email, c.title AS curso
    FROM reembolsos r JOIN users u ON u.id = r.user_id JOIN courses c ON c.id = r.course_id
    ORDER BY r.created_at DESC LIMIT 300`;
  return NextResponse.json(lista);
}

// Marca como devolvido um pedido que precisou de devolução manual (ex.: boleto).
export async function PATCH(req: NextRequest) {
  if (!(await exigirAdmin())) return NextResponse.json({ error: "Acesso restrito à administração." }, { status: 403 });
  const body = await req.json().catch(() => null);
  const id = String(body?.id ?? "");
  if (!id) return NextResponse.json({ error: "Pedido inválido" }, { status: 400 });
  await garantirTabelaReembolsos();
  const r = await prisma.$queryRaw<{ payment_id: string | null }[]>`SELECT payment_id FROM reembolsos WHERE id = ${id}`;
  if (!r[0]) return NextResponse.json({ error: "Pedido não encontrado" }, { status: 404 });
  await prisma.$executeRaw`UPDATE reembolsos SET status = 'reembolsado', detalhe = COALESCE(detalhe, '') || ' Devolução manual confirmada pela administração.', updated_at = NOW() WHERE id = ${id}`;
  if (r[0].payment_id) await prisma.payment.update({ where: { id: r[0].payment_id }, data: { status: "REEMBOLSADO" } }).catch(() => {});
  return NextResponse.json({ ok: true });
}
