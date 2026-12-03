import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import prisma from "@/lib/prisma";
import { buscarApostila, streamApostila } from "@/lib/apostilas";

// Entrega a apostila em PDF SOMENTE para:
//  - alunos com matrícula ATIVA ou CONCLUÍDA (pagamento confirmado) neste curso;
//  - a administradora.
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Faça login para acessar a apostila." }, { status: 401 });
  }

  const { slug } = await params;
  if (!/^[a-z0-9-]{2,80}$/.test(slug)) {
    return NextResponse.json({ error: "Curso inválido." }, { status: 400 });
  }

  const course = await prisma.course.findUnique({ where: { slug }, select: { id: true, title: true } });
  if (!course) {
    return NextResponse.json({ error: "Curso não encontrado." }, { status: 404 });
  }

  if (session.user.role !== "ADMIN") {
    const enrollment = await prisma.enrollment.findFirst({
      where: { userId: session.user.id, courseId: course.id, status: { in: ["ATIVO", "CONCLUIDO"] } },
      select: { id: true },
    });
    if (!enrollment) {
      return NextResponse.json(
        { error: "Acesso liberado somente após a confirmação do pagamento deste curso." },
        { status: 403 }
      );
    }
  }

  const info = await buscarApostila(slug);
  if (!info || !info.complete) {
    return NextResponse.json(
      { error: "A apostila deste curso ainda está sendo preparada. Tente novamente em breve." },
      { status: 404 }
    );
  }

  const download = request.nextUrl.searchParams.get("baixar") === "1";
  const nomeArquivo = `Apostila - ${course.title}.pdf`;

  return new NextResponse(streamApostila(info), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Length": String(info.size_bytes),
      "Content-Disposition": `${download ? "attachment" : "inline"}; filename="apostila-${slug}.pdf"; filename*=UTF-8''${encodeURIComponent(nomeArquivo)}`,
      "Cache-Control": "private, no-store",
      "X-Content-Type-Options": "nosniff",
      "X-Robots-Tag": "noindex",
    },
  });
}
