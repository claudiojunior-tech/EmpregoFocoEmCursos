import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import prisma from "@/lib/prisma";
import { situacaoProva } from "@/lib/avaliacao";

// Envio da avaliação final. A correção é feita só no servidor; o gabarito
// nunca vai para o navegador. A prova só é aceita se estiver liberada
// (leitura da apostila concluída e intervalo entre tentativas respeitado).
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ assessmentId: string }> }
) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Não autenticado" }, { status: 401 });
  }

  const { assessmentId } = await params;
  let answers: unknown;
  try {
    answers = (await request.json())?.answers;
  } catch {
    return NextResponse.json({ error: "Respostas inválidas" }, { status: 400 });
  }

  const assessment = await prisma.assessment.findUnique({
    where: { id: assessmentId },
    include: { course: true },
  });
  if (!assessment) {
    return NextResponse.json({ error: "Avaliação não encontrada" }, { status: 404 });
  }

  const questions = assessment.questions as Array<{ correctIndex: number; options: string[] }>;
  if (
    !Array.isArray(answers) ||
    answers.length !== questions.length ||
    answers.some((a, i) => !Number.isInteger(a) || a < 0 || a >= questions[i].options.length)
  ) {
    return NextResponse.json({ error: "Responda todas as questões antes de enviar." }, { status: 400 });
  }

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

  const sit = await situacaoProva({
    userId: session.user.id,
    role: session.user.role,
    courseId: assessment.courseId,
    slug: assessment.course.slug,
    assessmentId,
  });
  if (sit.aprovado) {
    return NextResponse.json({ error: "Você já foi aprovado nesta avaliação." }, { status: 409 });
  }
  if (!sit.liberada) {
    return NextResponse.json({ error: sit.motivo ?? "Avaliação indisponível no momento." }, { status: 403 });
  }

  const acertos = questions.reduce((n, q, i) => n + ((answers as number[])[i] === q.correctIndex ? 1 : 0), 0);
  const score = Math.round((acertos / questions.length) * 100);
  const passed = score >= assessment.minScore;

  const anteriores = await prisma.assessmentAttempt.count({
    where: { assessmentId, userId: session.user.id },
  });
  const attempt = await prisma.assessmentAttempt.create({
    data: {
      assessmentId,
      userId: session.user.id,
      answers: answers as number[],
      score,
      passed,
      attemptNumber: anteriores + 1,
      completedAt: new Date(),
    },
  });

  if (passed && enrollment.status !== "CONCLUIDO") {
    await prisma.enrollment.update({
      where: { id: enrollment.id },
      data: { status: "CONCLUIDO", completedAt: new Date() },
    });
  }

  return NextResponse.json({
    attempt: {
      id: attempt.id,
      score,
      acertos,
      total: questions.length,
      passed,
      attemptNumber: attempt.attemptNumber,
      completedAt: attempt.completedAt,
    },
  });
}
