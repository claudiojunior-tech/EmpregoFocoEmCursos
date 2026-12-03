import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { garantirCursos } from "@/lib/cursos-sync";

// Dados públicos de um curso (para a página de compra)
export async function GET(_r: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!/^[a-z0-9-]{2,80}$/.test(slug)) return NextResponse.json({ error: "Curso inválido" }, { status: 400 });
  await garantirCursos();
  const c = await prisma.course.findUnique({
    where: { slug },
    select: { title: true, slug: true, hours: true, price: true, image: true, description: true, category: true, active: true },
  });
  if (!c || !c.active) return NextResponse.json({ error: "Curso não encontrado" }, { status: 404 });
  return NextResponse.json({ ...c, price: Number(c.price) });
}
