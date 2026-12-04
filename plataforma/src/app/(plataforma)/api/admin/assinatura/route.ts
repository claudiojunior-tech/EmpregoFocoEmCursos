import { NextRequest, NextResponse } from "next/server";
import { exigirAdmin } from "@/lib/sessao";
import { buscarAssinatura, salvarAssinatura, removerAssinatura, tipoImagem } from "@/lib/assinatura";
import { gerarCertificadoPdf } from "@/lib/certificado-pdf";
import { CONTEUDO_PROGRAMATICO } from "@/lib/conteudo-programatico";

const MAX = 1024 * 1024; // 1 MB

// Assinatura da instituição usada nos certificados (somente administração).
export async function GET(req: NextRequest) {
  if (!(await exigirAdmin())) return NextResponse.json({ error: "Acesso restrito à administração." }, { status: 403 });
  const a = await buscarAssinatura();
  if (req.nextUrl.searchParams.get("exemplo")) {
    // Certificado de exemplo (dados fictícios) para conferir o layout
    const pdf = await gerarCertificadoPdf({
      nome: "Nome Completo do Aluno Exemplo",
      cpf: "000.000.000-00",
      curso: "Auxiliar Administrativo",
      horas: 50,
      nota: 90,
      inicio: new Date(Date.now() - 20 * 86400000),
      conclusao: new Date(),
      emissao: new Date(),
      codigo: "EFC-EXEMPLO-0000",
      modulos: CONTEUDO_PROGRAMATICO["auxiliar-administrativo"],
      assinatura: a ? { imagem: new Uint8Array(a.imagem), mime: a.mime, nome: a.nome, cargo: a.cargo } : null,
    });
    return new NextResponse(Buffer.from(pdf), {
      headers: { "Content-Type": "application/pdf", "Content-Disposition": 'inline; filename="certificado-exemplo.pdf"', "Cache-Control": "no-store" },
    });
  }
  if (!a) return NextResponse.json({ assinatura: null });
  return NextResponse.json({
    assinatura: {
      nome: a.nome,
      cargo: a.cargo,
      atualizadoEm: a.atualizadoEm,
      preview: `data:${a.mime};base64,${a.imagem.toString("base64")}`,
    },
  });
}

export async function POST(req: NextRequest) {
  if (!(await exigirAdmin())) return NextResponse.json({ error: "Acesso restrito à administração." }, { status: 403 });
  const form = await req.formData().catch(() => null);
  const arquivo = form?.get("imagem");
  const nome = String(form?.get("nome") ?? "").trim().slice(0, 120);
  const cargo = String(form?.get("cargo") ?? "").trim().slice(0, 120);
  if (!nome) return NextResponse.json({ error: "Informe o nome de quem assina." }, { status: 400 });

  let imagem: Buffer | null = null;
  if (arquivo && typeof arquivo !== "string" && arquivo.size > 0) {
    if (arquivo.size > MAX) return NextResponse.json({ error: "A imagem deve ter no máximo 1 MB." }, { status: 400 });
    imagem = Buffer.from(await arquivo.arrayBuffer());
  } else {
    imagem = (await buscarAssinatura())?.imagem ?? null; // só atualizou nome/cargo
  }
  if (!imagem) return NextResponse.json({ error: "Envie a imagem da assinatura (PNG ou JPG)." }, { status: 400 });
  const mime = tipoImagem(imagem);
  if (!mime) return NextResponse.json({ error: "Formato inválido. Use PNG (de preferência com fundo transparente) ou JPG." }, { status: 400 });

  await salvarAssinatura({ imagem, mime, nome, cargo });
  return NextResponse.json({ ok: true });
}

export async function DELETE() {
  if (!(await exigirAdmin())) return NextResponse.json({ error: "Acesso restrito à administração." }, { status: 403 });
  await removerAssinatura();
  return NextResponse.json({ ok: true });
}
