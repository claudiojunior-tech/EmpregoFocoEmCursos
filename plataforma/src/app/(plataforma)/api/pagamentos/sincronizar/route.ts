import { NextResponse } from "next/server";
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
