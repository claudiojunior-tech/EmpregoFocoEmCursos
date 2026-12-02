import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET(request: NextRequest) {
 const code = request.nextUrl.searchParams.get("code");

 if (!code) {
 return NextResponse.json(
 { error: "Código de autenticação é obrigatório" },
 { status: 400 }
 );
 }

 const certificate = await prisma.certificate.findUnique({
 where: { code: code.trim() },
 select: {
 studentName: true,
 courseTitle: true,
 hours: true,
 issuedAt: true,
 code: true,
 },
 });

 if (!certificate) {
 return NextResponse.json(
 { error: "Certificado não encontrado" },
 { status: 404 }
 );
 }

 return NextResponse.json(certificate);
}