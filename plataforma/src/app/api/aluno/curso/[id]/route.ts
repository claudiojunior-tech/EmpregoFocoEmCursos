import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import prisma from "@/lib/prisma";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    return NextResponse.json({ error: "Não autenticado" }, { status: 401 });
  }

  const { id } = await params;

  // Verificar se o aluno está matriculado neste curso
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

  // Buscar curso com módulos e avaliação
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

  // Buscar tentativas de avaliação do aluno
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

  // Buscar certificado (se emitido)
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

  return NextResponse.json({
    course,
    enrollment: {
      status: enrollment.status,
      enrolledAt: enrollment.enrolledAt,
      completedAt: enrollment.completedAt,
    },
    attempts,
    certificate,
  });
}