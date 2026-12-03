import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { exigirAdmin } from "@/lib/sessao";
import { salvarParte, removerApostila, TAMANHO_PARTE } from "@/lib/apostilas";

export const maxDuration = 60;

// Recebe uma parte (até 3 MB) do PDF. O navegador da administradora divide o
// arquivo e envia parte por parte: ?part=0&total=N&name=arquivo.pdf
export async function POST(request: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  if (!(await exigirAdmin())) {
    return NextResponse.json({ error: "Acesso restrito à administração." }, { status: 403 });
  }
  const { slug } = await params;
  const course = await prisma.course.findUnique({ where: { slug }, select: { id: true } });
  if (!course) return NextResponse.json({ error: "Curso não encontrado." }, { status: 404 });

  const sp = request.nextUrl.searchParams;
  const part = Number(sp.get("part"));
  const total = Number(sp.get("total"));
  const name = (sp.get("name") || `${slug}.pdf`).slice(0, 200);
  if (!Number.isInteger(part) || !Number.isInteger(total) || total < 1 || total > 200 || part < 0 || part >= total) {
    return NextResponse.json({ error: "Parâmetros de envio inválidos." }, { status: 400 });
  }

  const data = new Uint8Array(await request.arrayBuffer());
  if (data.byteLength === 0 || data.byteLength > TAMANHO_PARTE) {
    return NextResponse.json({ error: "Parte do arquivo com tamanho inválido." }, { status: 400 });
  }
  // A primeira parte precisa começar como um PDF de verdade
  if (part === 0 && !(data[0] === 0x25 && data[1] === 0x50 && data[2] === 0x44 && data[3] === 0x46)) {
    return NextResponse.json({ error: "O arquivo enviado não é um PDF." }, { status: 400 });
  }

  try {
    const r = await salvarParte({ slug, fileName: name, part, total, data });
    return NextResponse.json(r);
  } catch (e) {
    return NextResponse.json({ error: (e as Error).message || "Erro ao salvar a apostila." }, { status: 500 });
  }
}

export async function DELETE(_request: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  if (!(await exigirAdmin())) {
    return NextResponse.json({ error: "Acesso restrito à administração." }, { status: 403 });
  }
  const { slug } = await params;
  await removerApostila(slug);
  return NextResponse.json({ ok: true });
}
