import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
 // Buscar usuário admin
 const admin = await prisma.user.findUnique({
 where: { email: "admin@empregofoco.com.br" },
 });

 if (!admin) {
 console.error("❌ Usuário admin não encontrado");
 process.exit(1);
 }

 // Buscar curso Auxiliar Administrativo
 const course = await prisma.course.findUnique({
 where: { slug: "auxiliar-administrativo" },
 });

 if (!course) {
 console.error("❌ Curso Auxiliar Administrativo não encontrado");
 process.exit(1);
 }

 // Verificar se já existe matrícula
 const existing = await prisma.enrollment.findUnique({
 where: {
 userId_courseId: {
 userId: admin.id,
 courseId: course.id,
 },
 },
 });

 if (existing) {
 console.log(`✅ Matrícula já existe (status: ${existing.status})`);
 return;
 }

 // Criar matrícula com status ATIVO
 const enrollment = await prisma.enrollment.create({
 data: {
 userId: admin.id,
 courseId: course.id,
 status: "ATIVO",
 },
 });

 console.log("✅ Matrícula criada com sucesso!");
 console.log(`   Aluno: ${admin.name} (${admin.email})`);
 console.log(`   Curso: ${course.title} (${course.hours}h)`);
 console.log(`   Status: ${enrollment.status}`);
 console.log(`   ID: ${enrollment.id}`);
}

main()
 .catch((e) => {
 console.error(e);
 process.exit(1);
 })
 .finally(async () => {
 await prisma.$disconnect();
 });