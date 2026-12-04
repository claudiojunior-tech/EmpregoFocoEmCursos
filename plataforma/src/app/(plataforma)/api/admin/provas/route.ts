import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { exigirAdmin } from "@/lib/sessao";
import { garantirCursos } from "@/lib/cursos-sync";
import { garantirTabelaCertificados } from "@/lib/avaliacao";

// Provas de todos os cursos (com gabarito) + certificados emitidos recentemente.
export async function GET() {
  if (!(await exigirAdmin())) {
    return NextResponse.json({ error: "Acesso restrito à administração." }, { status: 403 });
  }
  await garantirCursos();
  const cursos = await prisma.course.findMany({
    where: { active: true },
    orderBy: { title: "asc" },
    select: {
      id: true,
      slug: true,
      title: true,
      assessments: { orderBy: { createdAt: "asc" }, take: 1, select: { id: true, minScore: true, questions: true } },
    },
  });
  const stats = await prisma.assessmentAttempt.groupBy({
    by: ["assessmentId", "passed"],
    _count: { _all: true },
  });
  const mapa = new Map<string, { aprovados: number; reprovados: number }>();
  for (const s of stats) {
    const m = mapa.get(s.assessmentId) ?? { aprovados: 0, reprovados: 0 };
    if (s.passed) m.aprovados += s._count._all;
    else m.reprovados += s._count._all;
    mapa.set(s.assessmentId, m);
  }
  await garantirTabelaCertificados();
  const certificados = await prisma.$queryRaw<
    { code: string; studentName: string; courseTitle: string; hours: number; issuedAt: Date; email: string; cpf: string | null; nota: number | null }[]
  >`SELECT c.code, c."studentName", c."courseTitle", c.hours, c."issuedAt", u.email, x.cpf, x.nota
    FROM certificates c JOIN users u ON u.id = c."userId"
    LEFT JOIN certificados_extra x ON x.code = c.code
    ORDER BY c."issuedAt" DESC LIMIT 200`;

  return NextResponse.json({
    cursos: cursos.map((c) => {
      const a = c.assessments[0];
      const qs = (a?.questions ?? []) as { question: string; options: string[]; correctIndex: number; fonte?: string }[];
      return {
        slug: c.slug,
        title: c.title,
        prova: a
          ? {
              id: a.id,
              minScore: a.minScore,
              ajustadaNoPainel: qs[0]?.fonte === "admin",
              questoes: qs.map(({ question, options, correctIndex }) => ({ question, options, correctIndex })),
              tentativas: mapa.get(a.id) ?? { aprovados: 0, reprovados: 0 },
            }
          : null,
      };
    }),
    certificados,
  });
}
