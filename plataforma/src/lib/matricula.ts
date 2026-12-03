import prisma from "./prisma";

/** Retorna o curso se o usuário tiver matrícula ATIVA/CONCLUÍDA (ou for ADMIN). */
export async function cursoComAcesso(userId: string, role: string | undefined, slug: string) {
  if (!/^[a-z0-9-]{2,80}$/.test(slug)) return null;
  const course = await prisma.course.findUnique({ where: { slug }, select: { id: true, title: true, slug: true, hours: true } });
  if (!course) return null;
  if (role === "ADMIN") return course;
  const e = await prisma.enrollment.findFirst({
    where: { userId, courseId: course.id, status: { in: ["ATIVO", "CONCLUIDO"] } },
    select: { id: true },
  });
  return e ? course : null;
}
