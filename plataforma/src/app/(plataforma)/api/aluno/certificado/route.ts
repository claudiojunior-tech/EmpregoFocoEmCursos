import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { z } from "zod";
import { authOptions } from "@/lib/auth";
import prisma from "@/lib/prisma";
import { cpfValido, consumirLimite } from "@/lib/seguranca";
import { garantirTabelaCertificados, gerarCodigoCertificado, formatarCpf } from "@/lib/avaliacao";

const schema = z.object({
  courseId: z.string().min(1).max(64),
  nome: z.string().trim().min(5).max(120),
  cpf: z.string().trim().max(20),
});

// O próprio aluno emite o certificado depois de ser aprovado na avaliação final.
// O nome e o CPF informados aqui ficam gravados no certificado (não mudam depois).
export async function POST(request: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return NextResponse.json({ error: "Não autenticado" }, { status: 401 });

  if (!(await consumirLimite(`cert:${session.user.id}`, 10, 3600))) {
    return NextResponse.json({ error: "Muitas tentativas. Aguarde alguns minutos." }, { status: 429 });
  }

  let dados: z.infer<typeof schema>;
  try {
    dados = schema.parse(await request.json());
  } catch {
    return NextResponse.json({ error: "Informe o nome completo e o CPF." }, { status: 400 });
  }
  const nome = dados.nome.replace(/\s+/g, " ");
  if (nome.split(" ").length < 2) {
    return NextResponse.json({ error: "Informe o nome completo (nome e sobrenome)." }, { status: 400 });
  }
  if (!cpfValido(dados.cpf)) {
    return NextResponse.json({ error: "CPF inválido." }, { status: 400 });
  }
  const cpf = formatarCpf(dados.cpf);

  const enrollment = await prisma.enrollment.findFirst({
    where: { userId: session.user.id, courseId: dados.courseId, status: { in: ["ATIVO", "CONCLUIDO"] } },
    include: { course: true },
  });
  if (!enrollment) return NextResponse.json({ error: "Matrícula não encontrada." }, { status: 403 });

  const existente = await prisma.certificate.findFirst({ where: { userId: session.user.id, courseId: dados.courseId } });
  if (existente) return NextResponse.json({ code: existente.code, jaEmitido: true });

  const aprovacoes = await prisma.assessmentAttempt.findMany({
    where: { userId: session.user.id, passed: true, assessment: { courseId: dados.courseId } },
    orderBy: { completedAt: "asc" },
    select: { score: true, completedAt: true },
  });
  if (aprovacoes.length === 0) {
    return NextResponse.json({ error: "O certificado é liberado após a aprovação na avaliação final." }, { status: 403 });
  }
  const nota = Math.max(...aprovacoes.map((a) => a.score));
  const conclusao = aprovacoes[0].completedAt ?? new Date();

  await garantirTabelaCertificados();
  const code = await gerarCodigoCertificado();
  await prisma.$transaction([
    prisma.certificate.create({
      data: {
        userId: session.user.id,
        courseId: dados.courseId,
        enrollmentId: enrollment.id,
        code,
        studentName: nome,
        courseTitle: enrollment.course.title,
        hours: enrollment.course.hours,
      },
    }),
    prisma.$executeRaw`INSERT INTO certificados_extra (code, cpf, nota, inicio, conclusao)
      VALUES (${code}, ${cpf}, ${nota}, ${enrollment.enrolledAt}, ${conclusao})`,
  ]);

  // Guarda o CPF no cadastro se ainda não houver
  await prisma.user.updateMany({ where: { id: session.user.id, OR: [{ cpf: null }, { cpf: "" }] }, data: { cpf } });
  if (enrollment.status !== "CONCLUIDO") {
    await prisma.enrollment.update({ where: { id: enrollment.id }, data: { status: "CONCLUIDO", completedAt: conclusao } });
  }

  return NextResponse.json({ code });
}
