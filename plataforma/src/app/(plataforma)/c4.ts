import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { exigirAdmin } from "@/lib/sessao";

// Ajusta o gabarito de uma prova (índice da alternativa correta de cada questão).
export async function PUT(req: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  if (!(await exigirAdmin())) {
    return NextResponse.json({ error: "Acesso restrito à administração." }, { status: 403 });
  }
  const { slug } = await params;
  const body = await req.json().catch(() => null);
  const gabarito = body?.gabarito;
  const curso = await prisma.course.findUnique({
    where: { slug },
    select: { assessments: { orderBy: { createdAt: "asc" }, take: 1 } },
  });
  const a = curso?.assessments[0];
  if (!a) return NextResponse.json({ error: "Prova não encontrada." }, { status: 404 });
  const qs = a.questions as { question: string; options: string[]; correctIndex: number }[];
  if (
    !Array.isArray(gabarito) ||
    gabarito.length !== qs.length ||
    gabarito.some((g, i) => !Number.isInteger(g) || g < 0 || g >= qs[i].options.length)
  ) {
    return NextResponse.json({ error: "Gabarito inválido." }, { status: 400 });
  }
  await prisma.assessment.update({
    where: { id: a.id },
    data: { questions: qs.map((q, i) => ({ question: q.question, options: q.options, correctIndex: gabarito[i], fonte: "admin" })) },
  });
  return NextResponse.json({ ok: true });
}
