import prisma from "./prisma";
import { CATALOGO } from "./catalogo";
import { PROVAS, NOTA_MINIMA } from "./provas";

// Versão do conteúdo das provas em provas.ts. Ao mudar o arquivo, aumente a versão
// para que as provas no banco sejam atualizadas (exceto as ajustadas pelo admin).
export const VERSAO_PROVAS = "forms-v1";

// Garante que todos os cursos do catálogo existam no banco (idempotente).
// Não altera preço nem apaga cursos. Roda no máximo uma vez por instância.
let sincronizado: Promise<void> | null = null;

export function garantirCursos(): Promise<void> {
  if (!sincronizado) {
    sincronizado = (async () => {
      for (const c of CATALOGO) {
        await prisma.course.upsert({
          where: { slug: c.slug },
          update: {
            active: true,
            title: c.title,
            description: c.description,
            category: c.category,
            icon: c.icon,
            image: c.image,
            hours: c.hours,
          },
          create: {
            slug: c.slug,
            title: c.title,
            description: c.description,
            category: c.category,
            icon: c.icon,
            image: c.image,
            hours: c.hours,
            active: true,
          },
        });
      }
      // Cursos que saíram do catálogo ficam inativos (não são apagados,
      // para preservar matrículas, notas e certificados já existentes).
      await prisma.course.updateMany({
        where: { slug: { notIn: CATALOGO.map((c) => c.slug) }, active: true },
        data: { active: false },
      });
      await sincronizarProvas();
    })().catch((e) => {
      sincronizado = null; // tenta de novo na próxima chamada
      throw e;
    });
  }
  return sincronizado;
}


type QuestaoBanco = { question: string; options: string[]; correctIndex: number; fonte?: string };

/** Cria/atualiza a prova final de cada curso a partir de provas.ts. */
async function sincronizarProvas() {
  for (const [slug, questoes] of Object.entries(PROVAS)) {
    const curso = await prisma.course.findUnique({ where: { slug }, select: { id: true } });
    if (!curso) continue;
    const dados = questoes.map((q) => ({ ...q, fonte: VERSAO_PROVAS }));
    const atual = await prisma.assessment.findFirst({ where: { courseId: curso.id }, orderBy: { createdAt: "asc" } });
    if (!atual) {
      await prisma.assessment.create({ data: { courseId: curso.id, questions: dados, minScore: NOTA_MINIMA } });
      continue;
    }
    const qs = (atual.questions ?? []) as QuestaoBanco[];
    const fonte = qs[0]?.fonte;
    // "admin" = gabarito ajustado no painel: nunca sobrescrever.
    if (fonte === "admin" || fonte === VERSAO_PROVAS) continue;
    await prisma.assessment.update({ where: { id: atual.id }, data: { questions: dados, minScore: NOTA_MINIMA } });
  }
}
