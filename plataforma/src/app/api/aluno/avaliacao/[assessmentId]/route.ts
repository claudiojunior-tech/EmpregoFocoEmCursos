import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import prisma from "@/lib/prisma";

export async function POST(
 request: NextRequest,
 { params }: { params: Promise<{ assessmentId: string }> }
) {
 const session = await getServerSession(authOptions);

 if (!session?.user?.id) {
 return NextResponse.json({ error: "Não autenticado" }, { status: 401 });
 }

 const { assessmentId } = await params;
 const body = await request.json();
 const { answers } = body as { answers: number[] };

 if (!answers || !Array.isArray(answers)) {
 return NextResponse.json({ error: "Respostas inválidas" }, { status: 400 });
 }

 // Buscar avaliação com questões
 const assessment = await prisma.assessment.findUnique({
 where: { id: assessmentId },
 include: { course: true },
 });

 if (!assessment) {
 return NextResponse.json({ error: "Avaliação não encontrada" }, { status: 404 });
 }

 // Verificar matrícula ativa
 const enrollment = await prisma.enrollment.findFirst({
 where: {
 userId: session.user.id,
 courseId: assessment.courseId,
 status: { in: ["ATIVO", "CONCLUIDO"] },
 },
 });

 if (!enrollment) {
 return NextResponse.json({ error: "Matrícula não encontrada ou inativa" }, { status: 403 });
 }

 // Calcular nota
 const questions = assessment.questions as Array<{ correctIndex: number }>;
 let correctCount = 0;

 for (let i = 0; i < questions.length; i++) {
 if (answers[i] === questions[i].correctIndex) {
 correctCount++;
 }
 }

 const score = Math.round((correctCount / questions.length) * 100);
 const passed = score >= assessment.minScore;

 // Contar tentativas anteriores
 const previousAttempts = await prisma.assessmentAttempt.count({
 where: { assessmentId, userId: session.user.id },
 });

 // Registrar tentativa
 const attempt = await prisma.assessmentAttempt.create({
 data: {
 assessmentId,
 userId: session.user.id,
 answers: answers,
 score,
 passed,
 attemptNumber: previousAttempts + 1,
 completedAt: new Date(),
 },
 });

 // Se aprovado e ainda não tem certificado, emitir automaticamente
 if (passed) {
 const existingCert = await prisma.certificate.findFirst({
 where: { userId: session.user.id, courseId: assessment.courseId },
 });

 if (!existingCert) {
 const user = await prisma.user.findUnique({ where: { id: session.user.id } });
 const { v4: uuidv4 } = await import("uuid");

 await prisma.certificate.create({
 data: {
 userId: session.user.id,
 courseId: assessment.courseId,
 enrollmentId: enrollment.id,
 code: uuidv4(),
 studentName: user?.name || "Aluno",
 courseTitle: assessment.course.title,
 hours: assessment.course.hours,
 },
 });

 // Atualizar status da matrícula para CONCLUIDO
 await prisma.enrollment.update({
 where: { id: enrollment.id },
 data: { status: "CONCLUIDO", completedAt: new Date() },
 });
 }
 }

 return NextResponse.json({
 attempt: {
 id: attempt.id,
 score,
 passed,
 attemptNumber: attempt.attemptNumber,
 completedAt: attempt.completedAt,
 },
 });
}