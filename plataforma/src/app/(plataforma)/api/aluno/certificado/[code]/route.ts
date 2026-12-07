import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import prisma from "@/lib/prisma";
import { dadosExtraCertificado } from "@/lib/avaliacao";
import { gerarCertificadoPdf } from "@/lib/certificado-pdf";
import { CONTEUDO_PROGRAMATICO } from "@/lib/conteudo-programatico";
import { buscarAssinatura } from "@/lib/assinatura";
import { linkValido } from "@/lib/link-assinado";

// Baixa o certificado em PDF (somente o dono do certificado ou a administração).
// Aceita o login (cookie) ou um link assinado (?t=...), porque o gerenciador de
// downloads do celular busca o arquivo sem os cookies de login.
export async function GET(req: NextRequest, { params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  const assinado = linkValido(`cert:${code}`, req.nextUrl.searchParams.get("t"));
  const session = assinado ? null : await getServerSession(authOptions);
  if (!assinado && !session?.user?.id) return NextResponse.json({ error: "Não autenticado" }, { status: 401 });

  const cert = await prisma.certificate.findUnique({ where: { code } });
  if (!cert || (!assinado && cert.userId !== session!.user.id && session!.user.role !== "ADMIN")) {
    return NextResponse.json({ error: "Certificado não encontrado" }, { status: 404 });
  }
  const extra = await dadosExtraCertificado(code);
  const curso = await prisma.course.findUnique({ where: { id: cert.courseId }, select: { slug: true } });
  const assinatura = await buscarAssinatura().catch(() => null);

  const pdf = await gerarCertificadoPdf({
    nome: cert.studentName,
    cpf: extra?.cpf ?? null,
    curso: cert.courseTitle,
    horas: cert.hours,
    nota: extra?.nota ?? null,
    inicio: extra?.inicio ? new Date(extra.inicio) : null,
    conclusao: extra?.conclusao ? new Date(extra.conclusao) : cert.issuedAt,
    emissao: cert.issuedAt,
    codigo: cert.code,
    modulos: curso ? CONTEUDO_PROGRAMATICO[curso.slug] : undefined,
    assinatura: assinatura ? { imagem: new Uint8Array(assinatura.imagem), mime: assinatura.mime, nome: assinatura.nome, cargo: assinatura.cargo } : null,
  });

  const nomeArquivo = `certificado-${cert.courseTitle}-${cert.studentName}`
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-zA-Z0-9]+/g, "-")
    .toLowerCase();
  return new NextResponse(Buffer.from(pdf), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `${req.nextUrl.searchParams.has("ver") ? "inline" : "attachment"}; filename="${nomeArquivo}.pdf"`,
      "Cache-Control": "private, no-store",
    },
  });
}
