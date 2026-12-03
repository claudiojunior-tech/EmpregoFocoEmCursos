import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { exigirAdmin } from "@/lib/sessao";
import { listarApostilas } from "@/lib/apostilas";
import { garantirCursos } from "@/lib/cursos-sync";
import prisma2 from "@/lib/prisma";
import { garantirTabelasProgresso } from "@/lib/progresso";

// Lista todos os cursos com a situação da apostila (enviada / faltando)
export async function GET() {
  if (!(await exigirAdmin())) {
    return NextResponse.json({ error: "Acesso restrito à administração." }, { status: 403 });
  }
  await garantirCursos();
  const [cursos, apostilas] = await Promise.all([
    prisma.course.findMany({
      where: { active: true },
      orderBy: { title: "asc" },
      select: { id: true, slug: true, title: true, hours: true, category: true, image: true, active: true },
    }),
    listarApostilas(),
  ]);
  const mapa = new Map(apostilas.map((a) => [a.course_slug, a]));
  await garantirTabelasProgresso();
  const mapeadas = await prisma2.$queryRaw<{ course_slug: string; n: bigint }[]>`
    SELECT course_slug, COUNT(*)::bigint AS n FROM apostila_paginas GROUP BY course_slug`;
  const mp = new Map(mapeadas.map((m) => [m.course_slug, Number(m.n)]));
  return NextResponse.json(
    cursos.map((c) => {
      const a = mapa.get(c.slug);
      return {
        ...c,
        apostila: a
          ? { fileName: a.file_name, size: Number(a.size_bytes), complete: a.complete, uploadedAt: a.uploaded_at, paginasMapeadas: mp.get(c.slug) ?? 0 }
          : null,
      };
    })
  );
}
