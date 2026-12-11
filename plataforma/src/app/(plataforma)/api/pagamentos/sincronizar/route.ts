import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import prisma from "@/lib/prisma";
import { asaasConfigurado, sincronizarCobranca } from "@/lib/asaas";
import { consumirLimite } from "@/lib/seguranca";

// Confere no Asaas as cobranças pendentes do aluno logado (caso o webhook atrase).
export async function POST() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return NextResponse.json({ error: "Não autenticado" }, { status: 401 });
  if (!asaasConfigurado()) return NextResponse.json({ atualizados: 0 });
  if (!(await consumirLimite(`sync:${session.user.id}`, 20, 600))) return NextResponse.json({ atualizados: 0 });

  const pendentes = await prisma.payment.findMany({
    where: { provider: "asaas", status: "PENDENTE", externalId: { not: null }, enrollment: { userId: session.user.id } },
    distinct: ["externalId"], // um carrinho = uma cobrança para vários cursos
    orderBy: { createdAt: "desc" },
    take: 5,
  });
  let atualizados = 0;
  for (const p of pendentes) {
    try {
      const r = await sincronizarCobranca(p.externalId!);
      if (r.status === "APROVADO") atualizados++;
    } catch {}
  }
  return NextResponse.json({ atualizados });
}

// GET ?slug=  → o pagamento deste curso já foi confirmado? (consulta leve, usada enquanto o aluno paga)
export async function GET(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return NextResponse.json({ error: "Não autenticado" }, { status: 401 });
  const slug = req.nextUrl.searchParams.get("slug") ?? "";
  const e = await prisma.enrollment.findFirst({
    where: { userId: session.user.id, course: { slug } },
    select: { status: true, courseId: true, payments: { where: { status: "APROVADO" }, orderBy: { paidAt: "desc" }, take: 1, select: { id: true, amount: true } } },
  });
  const pago = e?.status === "ATIVO" || e?.status === "CONCLUIDO";
  const pg = e?.payments[0];
  return NextResponse.json({ pago, courseId: e?.courseId ?? null, pagamentoId: pg?.id ?? null, valor: pg ? Number(pg.amount) : null });
}
