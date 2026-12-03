import { NextRequest, NextResponse } from "next/server";
import { registrarEvento, sincronizarCobranca } from "@/lib/asaas";
import { compararSeguro } from "@/lib/seguranca";

// Webhook do Asaas. Segurança:
//  1. Exige o cabeçalho "asaas-access-token" igual a ASAAS_WEBHOOK_TOKEN (sem token configurado = recusa tudo);
//  2. Ignora eventos repetidos (o Asaas pode reenviar);
//  3. NÃO confia no conteúdo recebido: consulta a cobrança direto na API do Asaas antes de liberar o curso.
export async function POST(request: NextRequest) {
  const esperado = process.env.ASAAS_WEBHOOK_TOKEN || "";
  const recebido = request.headers.get("asaas-access-token") || "";
  if (!esperado || !recebido || !compararSeguro(recebido, esperado)) {
    return NextResponse.json({ error: "não autorizado" }, { status: 401 });
  }

  let body: { id?: string; event?: string; payment?: { id?: string } } = {};
  try { body = await request.json(); } catch {
    return NextResponse.json({ ok: true });
  }
  const evento = String(body.event || "");
  const pagamentoId = body.payment?.id;
  if (!pagamentoId || !evento.startsWith("PAYMENT_")) return NextResponse.json({ ok: true });

  const idEvento = String(body.id || `${evento}:${pagamentoId}:${Date.now()}`);
  if (!(await registrarEvento(idEvento, evento))) return NextResponse.json({ ok: true, duplicado: true });

  try {
    const r = await sincronizarCobranca(pagamentoId);
    return NextResponse.json({ ok: true, resultado: r.status ?? r.motivo });
  } catch (e) {
    console.error("Erro ao processar webhook Asaas:", e);
    // 500 faz o Asaas tentar de novo mais tarde
    return NextResponse.json({ error: "falha temporária" }, { status: 500 });
  }
}
