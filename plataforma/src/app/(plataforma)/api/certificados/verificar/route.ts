import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { consumirLimite, ipDoCliente } from "@/lib/seguranca";
import { dadosExtraCertificado, cpfMascarado } from "@/lib/avaliacao";

// Verificação pública de autenticidade (usada pelo QR Code do certificado).
// Mostra só o necessário para conferência; o CPF aparece parcialmente oculto (LGPD).
export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get("code")?.trim().toUpperCase();
  if (!code || code.length > 64) {
    return NextResponse.json({ error: "Código de autenticação é obrigatório" }, { status: 400 });
  }
  if (!(await consumirLimite(`verif:${ipDoCliente(request.headers)}`, 60, 600))) {
    return NextResponse.json({ error: "Muitas consultas. Aguarde alguns minutos." }, { status: 429 });
  }

  // Códigos antigos (UUID) eram minúsculos; os novos são EFC-AAAA-XXXX-XXXX.
  const certificate =
    (await prisma.certificate.findUnique({ where: { code } })) ??
    (await prisma.certificate.findUnique({ where: { code: code.toLowerCase() } }));
  if (!certificate) {
    return NextResponse.json({ error: "Certificado não encontrado" }, { status: 404 });
  }
  const extra = await dadosExtraCertificado(certificate.code).catch(() => null);

  return NextResponse.json({
    studentName: certificate.studentName,
    courseTitle: certificate.courseTitle,
    hours: certificate.hours,
    issuedAt: certificate.issuedAt,
    code: certificate.code,
    cpf: cpfMascarado(extra?.cpf ?? null),
    nota: extra?.nota ?? null,
    inicio: extra?.inicio ?? null,
    conclusao: extra?.conclusao ?? null,
  });
}
