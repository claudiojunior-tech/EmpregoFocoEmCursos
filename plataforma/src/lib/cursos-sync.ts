import prisma from "./prisma";
import { CATALOGO } from "./catalogo";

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
    })().catch((e) => {
      sincronizado = null; // tenta de novo na próxima chamada
      throw e;
    });
  }
  return sincronizado;
}
