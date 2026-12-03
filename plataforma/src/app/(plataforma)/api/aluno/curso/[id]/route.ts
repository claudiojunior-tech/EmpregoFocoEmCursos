import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import prisma from "@/lib/prisma";
import { buscarApostila } from "@/lib/apostilas";
import { CATALOGO } from "@/lib/catalogo";

export async function GET(
 request: NextRequest,
 { params }: { params: Promise<{ id: string }> }
) {
 const session = await getServerSession(authOptions);

 if (!session?.user?.id) {
 return NextResponse.json({ error: "Não autenticado" }, { status: 401 });
 }

 const { id } = await params;

 const enrollment = await prisma.enrollment.findFirst({
 where: {
 userId: session.user.id,
 courseId: id,
 status: { in: ["ATIVO", "CONCLUIDO"] },
 },
 });

 if (!enrollment) {
 return NextResponse.json(
 { error: "Você não está matriculado neste curso ou a matrícula está pendente." },
 { status: 403 }
 );
 }

 const course = await prisma.course.findUnique({
 where: { id },
 include: {
 modules: {
 orderBy: { order: "asc" },
 include: {
 lessons: {
 orderBy: { order: "asc" },
 },
 },
 },
 assessments: true,
 },
 });

 if (!course) {
 return NextResponse.json({ error: "Curso não encontrado" }, { status: 404 });
 }

 const attempts = await prisma.assessmentAttempt.findMany({
 where: {
 userId: session.user.id,
 assessment: { courseId: id },
 },
 orderBy: { attemptNumber: "desc" },
 select: {
 id: true,
 score: true,
 passed: true,
 attemptNumber: true,
 startedAt: true,
 completedAt: true,
 },
 });

 const certificate = await prisma.certificate.findFirst({
 where: {
 userId: session.user.id,
 courseId: id,
 },
 select: {
 code: true,
 issuedAt: true,
 },
 });

 // Nunca enviar o gabarito (correctIndex) para o navegador do aluno
 const safeCourse = {
 ...course,
 assessments: course.assessments.map((a) => ({
 ...a,
 questions: (a.questions as Array<{ question: string; options: string[] }>).map(
 ({ question, options }) => ({ question, options })
 ),
 })),
 };

 const ap = await buscarApostila(course.slug).catch(() => null);

 return NextResponse.json({
 avaliacaoUrl: CATALOGO.find((c) => c.slug === course.slug)?.avaliacaoUrl ?? null,
 apostila: ap && ap.complete ? { size: Number(ap.size_bytes), uploadedAt: ap.uploaded_at } : null,
 course: safeCourse,
 enrollment: {
 status: enrollment.status,
 enrolledAt: enrollment.enrolledAt,
 completedAt: enrollment.completedAt,
 },
 attempts,
 certificate,
 });
}