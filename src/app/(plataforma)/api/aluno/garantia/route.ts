import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { consumirLimite } from "@/lib/seguranca";
import { situacaoGarantia, solicitarReembolso } from "@/lib/garantia";

// Garantia de 7 dias: consulta e pedido de cancelamento com reembolso.
export async function GET(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return NextResponse.json({ error: "Não autenticado" }, { status: 401 });
  const courseId = req.nextUrl.searchParams.get("courseId") ?? "";
  if (!courseId || courseId.length > 64) return NextResponse.json({ error: "Curso inválido" }, { status: 400 });
  return NextResponse.json(await situacaoGarantia(session.user.id, courseId));
}

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return NextResponse.json({ error: "Não autenticado" }, { status: 401 });
  if (!(await consumirLimite(`garantia:${session.user.id}`, 5, 3600))) {
    return NextResponse.json({ error: "Muitas tentativas. Aguarde alguns minutos." }, { status: 429 });
  }
  const body = await req.json().catch(() => null);
  const courseId = String(body?.courseId ?? "");
  const motivo = String(body?.motivo ?? "").trim();
  if (!courseId || courseId.length > 64) return NextResponse.json({ error: "Curso inválido" }, { status: 400 });
  if (body?.confirmo !== true) return NextResponse.json({ error: "Confirme o cancelamento." }, { status: 400 });
  const r = await solicitarReembolso(session.user.id, courseId, motivo || "Não informado");
  if (!r.ok) return NextResponse.json({ error: r.erro }, { status: 400 });
  return NextResponse.json(r);
}
