import { NextRequest, NextResponse } from "next/server";
import { exigirAdmin } from "@/lib/sessao";
import { salvarMapaPaginas } from "@/lib/progresso";

// Recebe o mapa de páginas (nº de palavras por página), calculado no navegador
// da administradora logo após o envio do PDF. Define o tempo mínimo de leitura.
export async function POST(request: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  if (!(await exigirAdmin())) {
    return NextResponse.json({ error: "Acesso restrito à administração." }, { status: 403 });
  }
  const { slug } = await params;
  const { pages } = (await request.json()) as { pages?: { page: number; words: number }[] };
  if (!Array.isArray(pages) || pages.length === 0 || pages.length > 2000) {
    return NextResponse.json({ error: "Mapa de páginas inválido." }, { status: 400 });
  }
  const limpo = pages.map((p, i) => ({ page: i + 1, words: Math.max(0, Math.min(5000, Math.trunc(Number(p.words) || 0))) }));
  await salvarMapaPaginas(slug, limpo);
  return NextResponse.json({ ok: true, paginas: limpo.length });
}
