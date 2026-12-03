import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
 // Criar usuário admin (a senha vem da variável ADMIN_PASSWORD; nunca use senha padrão)
 const senhaAdmin = process.env.ADMIN_PASSWORD;
 if (!senhaAdmin || senhaAdmin.length < 10) {
 throw new Error("Defina ADMIN_PASSWORD (mínimo 10 caracteres) para rodar o seed.");
 }
 const adminPasswordHash = await bcrypt.hash(senhaAdmin, 12);
 await prisma.user.upsert({
 where: { email: "admin@empregofoco.com.br" },
 update: {},
 create: {
 name: "Administradora",
 email: "admin@empregofoco.com.br",
 passwordHash: adminPasswordHash,
 role: "ADMIN",
 phone: "62992896710",
 },
 });

 console.log("✅ Admin criado: admin@empregofoco.com.br (senha definida em ADMIN_PASSWORD)");

 // Criar curso Auxiliar Administrativo — 50 horas
 const course = await prisma.course.upsert({
 where: { slug: "auxiliar-administrativo" },
 update: {
 title: "Auxiliar Administrativo",
 description:
 "Formação completa em rotinas administrativas, atendimento ao cliente, organização de documentos, comunicação empresarial e uso de ferramentas de escritório para atuar como Auxiliar Administrativo.",
 category: "administracao",
 icon: "fa-briefcase",
 image: "/img/cursos/auxiliar-administrativo.jpg",
 hours: 50,
 price: 35.9,
 active: true,
 },
 create: {
 title: "Auxiliar Administrativo",
 slug: "auxiliar-administrativo",
 description:
 "Formação completa em rotinas administrativas, atendimento ao cliente, organização de documentos, comunicação empresarial e uso de ferramentas de escritório para atuar como Auxiliar Administrativo.",
 category: "administracao",
 icon: "fa-briefcase",
 image: "/img/cursos/auxiliar-administrativo.jpg",
 hours: 50,
 price: 35.9,
 active: true,
 },
 });

 console.log(`✅ Curso criado: ${course.title} (${course.hours}h)`);

 // Módulos do curso
 const modules = [
 {
 order: 1,
 title: "Introdução à Rotina Administrativa",
 content:
 "Neste módulo você aprenderá sobre o papel do auxiliar administrativo nas organizações, as principais funções do setor administrativo e a importância da organização no ambiente de trabalho.",
 },
 {
 order: 2,
 title: "Comunicação Empresarial",
 content:
 "Aprenda técnicas de comunicação verbal e escrita no ambiente corporativo, redação de e-mails profissionais, atendimento telefônico e postura na comunicação interna e externa.",
 },
 {
 order: 3,
 title: "Organização de Documentos e Arquivo",
 content:
 "Conheça os métodos de organização de documentos físicos e digitais, sistemas de arquivamento, controle de correspondências e gestão de informações administrativas.",
 },
 {
 order: 4,
 title: "Atendimento ao Cliente",
 content:
 "Desenvolva habilidades de atendimento presencial e por telefone, técnicas de escuta ativa, resolução de conflitos e excelência no relacionamento com clientes internos e externos.",
 },
 {
 order: 5,
 title: "Ferramentas de Escritório e Informática Básica",
 content:
 "Domine as ferramentas essenciais do dia a dia administrativo: editores de texto, planilhas eletrônicas básicas, e-mail corporativo e organização digital.",
 },
 ];

 for (const mod of modules) {
 const moduleId = `${course.id}-mod-${mod.order}`;
 const existing = await prisma.module.findUnique({ where: { id: moduleId } });
 if (!existing) {
 await prisma.module.create({
 data: {
 id: moduleId,
 courseId: course.id,
 title: mod.title,
 order: mod.order,
 content: mod.content,
 },
 });
 }
 }

 console.log(`✅ ${modules.length} módulos criados`);

 // Avaliação final — 10 questões de múltipla escolha
 const questions = [
 {
 question: "Qual é a principal função de um Auxiliar Administrativo?",
 options: [
 "Realizar cirurgias médicas",
 "Apoiar as rotinas administrativas e organizacionais da empresa",
 "Gerenciar investimentos financeiros de alto valor",
 "Projetar estruturas de engenharia civil",
 ],
 correctIndex: 1,
 },
 {
 question:
 "Na comunicação empresarial, qual prática é essencial ao redigir um e-mail profissional?",
 options: [
 "Usar gírias e linguagem informal",
 "Escrever sem assunto no campo de título",
 "Ser claro, objetivo e usar linguagem formal adequada",
 "Enviar cópia para todos os funcionários da empresa",
 ],
 correctIndex: 2,
 },
 {
 question:
 "Qual método de arquivamento organiza documentos pela data de criação ou recebimento?",
 options: [
 "Arquivamento alfabético",
 "Arquivamento cronológico",
 "Arquivamento geográfico",
 "Arquivamento numérico aleatório",
 ],
 correctIndex: 1,
 },
 {
 question:
 "No atendimento ao cliente, o que significa 'escuta ativa'?",
 options: [
 "Ouvir o cliente enquanto realiza outras tarefas",
 "Prestar atenção plena, demonstrar interesse e confirmar o entendimento",
 "Interromper o cliente para dar soluções rápidas",
 "Registrar apenas reclamações formais por escrito",
 ],
 correctIndex: 1,
 },
 {
 question:
 "Qual ferramenta é mais utilizada para criação de planilhas e controle de dados no escritório?",
 options: [
 "Adobe Photoshop",
 "Microsoft Excel / Google Sheets",
 "AutoCAD",
 "CorelDRAW",
 ],
 correctIndex: 1,
 },
 {
 question:
 "O que é protocolo no contexto administrativo?",
 options: [
 "Um tipo de contrato de trabalho",
 "O registro e controle de entrada e saída de documentos",
 "Uma reunião semanal da diretoria",
 "Um software de design gráfico",
 ],
 correctIndex: 1,
 },
 {
 question:
 "Qual atitude demonstra profissionalismo no ambiente de trabalho?",
 options: [
 "Chegar atrasado frequentemente",
 "Manter sigilo sobre informações confidenciais da empresa",
 "Compartilhar senhas de acesso com colegas",
 "Ignorar prazos estabelecidos",
 ],
 correctIndex: 1,
 },
 {
 question:
 "O que é uma ata de reunião?",
 options: [
 "Um convite para evento social",
 "O registro formal das deliberações e decisões tomadas em uma reunião",
 "Um relatório financeiro trimestral",
 "Uma lista de presença sem conteúdo",
 ],
 correctIndex: 1,
 },
 {
 question:
 "Qual documento é utilizado para formalizar a comunicação entre departamentos de uma empresa?",
 options: [
 "Cartão de visita",
 "Memorando ou comunicado interno",
 "Currículo profissional",
 "Nota fiscal",
 ],
 correctIndex: 1,
 },
 {
 question:
 "Por que a organização do espaço de trabalho é importante para o auxiliar administrativo?",
 options: [
 "Para impressionar visitantes sem relação com produtividade",
 "Porque aumenta a eficiência, reduz erros e facilita o acesso a documentos e materiais",
 "Apenas para cumprir normas estéticas da empresa",
 "Não tem relevância para o desempenho profissional",
 ],
 correctIndex: 1,
 },
 ];

 const assessmentId = `${course.id}-assessment`;
 const existingAssessment = await prisma.assessment.findUnique({ where: { id: assessmentId } });
 if (!existingAssessment) {
 await prisma.assessment.create({
 data: {
 id: assessmentId,
 courseId: course.id,
 questions: questions, // PostgreSQL aceita objeto JS diretamente como Json
 minScore: 70,
 },
 });
 }

 console.log("✅ Avaliação criada com 10 questões");
 console.log("\n🎉 Seed concluído com sucesso!");
 console.log(" Admin: admin@empregofoco.com.br");
 console.log(` Curso: ${course.title} (${course.hours}h) — 5 módulos + avaliação`);
}

main()
 .catch((e) => {
 console.error(e);
 process.exit(1);
 })
 .finally(async () => {
 await prisma.$disconnect();
 });