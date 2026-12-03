import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { cursoComAcesso } from "@/lib/matricula";
import { registrarLeitura, resumoProgresso } from "@/lib/progresso";

async function contexto(params: Promise<{ slug: string }>) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return { erro: NextResponse.json({ error: "Não autenticado" }, { status: 401 }) };
  const { slug } = await params;
  const curso = await cursoComAcesso(session.user.id, session.user.role, slug);
  if (!curso) return { erro: NextResponse.json({ error: "Sem acesso a este curso" }, { status: 403 }) };
  return { userId: session.user.id, slug, curso };
}

// GET: progresso detalhado (por página) do aluno logado
export async function GET(_r: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  const c = await contexto(params);
  if ("erro" in c) return c.erro;
  const r = await resumoProgresso(c.userId, c.slug);
  return NextResponse.json({
    curso: { title: c.curso.title, hours: c.curso.hours, id: c.curso.id },
    ...(r ?? { totalPaginas: 0, paginasConcluidas: 0, percentual: 0, minutosRestantes: 0, paginas: [] }),
  });
}

// POST: o leitor envia o tempo de leitura ativa { itens: [{ page, seconds }] }
export async function POST(request: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  const c = await contexto(params);
  if ("erro" in c) return c.erro;
  let body: { itens?: { page: number; seconds: number }[] } = {};
  try { body = JSON.parse(await request.text()); } catch {}
  const itens = Array.isArray(body.itens) ? body.itens.slice(0, 5) : [];
  if (itens.length) await registrarLeitura(c.userId, c.slug, itens);
  const r = await resumoProgresso(c.userId, c.slug, false);
  return NextResponse.json(r ?? { percentual: 0 });
}
