import { PDFDocument, StandardFonts, rgb, PDFFont, PDFPage } from "pdf-lib";
import QRCode from "qrcode";
import { LOGO_JPG_BASE64 } from "./logo-certificado";

export const EMPRESA = {
  nome: "Emprego em Foco Cursos",
  cnpj: "70.376.613/0001-03",
  cidade: "Goiânia - GO",
  site: "https://empregofocoemcursos.vercel.app",
};

export interface DadosCertificado {
  nome: string;
  cpf: string | null;
  curso: string;
  horas: number;
  nota: number | null;
  inicio: Date | null;
  conclusao: Date;
  emissao: Date;
  codigo: string;
  modulos?: { titulo: string; horas: string | null }[];
  /** Assinatura da instituição (imagem PNG/JPG + quem assina). */
  assinatura?: { imagem: Uint8Array; mime: "image/png" | "image/jpeg"; nome: string; cargo: string } | null;
}

const LARANJA = rgb(1, 0.416, 0);
const AMBAR = rgb(1, 0.647, 0.122);
const ESCURO = rgb(0.043, 0.051, 0.071);
const TEXTO = rgb(0.13, 0.14, 0.17);
const CINZA = rgb(0.42, 0.44, 0.5);

function data(d: Date) {
  return d.toLocaleDateString("pt-BR", { timeZone: "America/Sao_Paulo" });
}
function dataExtenso(d: Date) {
  return d.toLocaleDateString("pt-BR", { day: "numeric", month: "long", year: "numeric", timeZone: "America/Sao_Paulo" });
}

/** Quebra o texto em linhas que cabem na largura. */
function quebrar(texto: string, fonte: PDFFont, tam: number, largura: number): string[] {
  const palavras = texto.split(/\s+/);
  const linhas: string[] = [];
  let atual = "";
  for (const p of palavras) {
    const teste = atual ? `${atual} ${p}` : p;
    if (fonte.widthOfTextAtSize(teste, tam) > largura && atual) {
      linhas.push(atual);
      atual = p;
    } else atual = teste;
  }
  if (atual) linhas.push(atual);
  return linhas;
}

function centro(page: PDFPage, texto: string, y: number, fonte: PDFFont, tam: number, cor = TEXTO) {
  const w = fonte.widthOfTextAtSize(texto, tam);
  page.drawText(texto, { x: (page.getWidth() - w) / 2, y, size: tam, font: fonte, color: cor });
}

/** Texto com trechos em negrito, centralizado e com quebra de linha. */
function paragrafoMisto(
  page: PDFPage,
  partes: { t: string; b?: boolean }[],
  y: number,
  largura: number,
  tam: number,
  reg: PDFFont,
  neg: PDFFont,
  entre = 1.55
): number {
  // tokens com a fonte de cada palavra
  const tokens: { t: string; f: PDFFont }[] = [];
  for (const p of partes) for (const w of p.t.split(/(\s+)/).filter((x) => x && !/^\s+$/.test(x))) tokens.push({ t: w, f: p.b ? neg : reg });
  const linhas: { t: string; f: PDFFont }[][] = [];
  let linha: { t: string; f: PDFFont }[] = [];
  let larg = 0;
  const esp = reg.widthOfTextAtSize(" ", tam);
  for (const tk of tokens) {
    const w = tk.f.widthOfTextAtSize(tk.t, tam);
    if (linha.length && larg + esp + w > largura) {
      linhas.push(linha);
      linha = [];
      larg = 0;
    }
    larg += (linha.length ? esp : 0) + w;
    linha.push(tk);
  }
  if (linha.length) linhas.push(linha);
  for (const l of linhas) {
    const total = l.reduce((s, tk, i) => s + tk.f.widthOfTextAtSize(tk.t, tam) + (i ? esp : 0), 0);
    let x = (page.getWidth() - total) / 2;
    for (const tk of l) {
      page.drawText(tk.t, { x, y, size: tam, font: tk.f, color: TEXTO });
      x += tk.f.widthOfTextAtSize(tk.t, tam) + esp;
    }
    y -= tam * entre;
  }
  return y;
}

export async function gerarCertificadoPdf(d: DadosCertificado): Promise<Uint8Array> {
  const pdf = await PDFDocument.create();
  pdf.setTitle(`Certificado - ${d.curso} - ${d.nome}`);
  pdf.setAuthor(EMPRESA.nome);
  pdf.setSubject(`Certificado de conclusão ${d.codigo}`);
  pdf.setCreator(EMPRESA.nome);

  const page = pdf.addPage([842, 595]); // A4 paisagem
  const W = page.getWidth();
  const H = page.getHeight();
  const reg = await pdf.embedFont(StandardFonts.Helvetica);
  const neg = await pdf.embedFont(StandardFonts.HelveticaBold);
  const ita = await pdf.embedFont(StandardFonts.HelveticaOblique);
  const logo = await pdf.embedJpg(Buffer.from(LOGO_JPG_BASE64, "base64"));

  // Moldura
  page.drawRectangle({ x: 14, y: 14, width: W - 28, height: H - 28, borderColor: LARANJA, borderWidth: 3 });
  page.drawRectangle({ x: 22, y: 22, width: W - 44, height: H - 44, borderColor: AMBAR, borderWidth: 0.8 });

  // Faixa superior escura com a logo
  const faixa = 104;
  page.drawRectangle({ x: 23, y: H - 23 - faixa, width: W - 46, height: faixa, color: ESCURO });
  page.drawRectangle({ x: 23, y: H - 23 - faixa - 4, width: W - 46, height: 4, color: LARANJA });
  page.drawImage(logo, { x: 46, y: H - 23 - faixa + 6, width: 92, height: 92 });
  page.drawText("CERTIFICADO", { x: 160, y: H - 78, size: 34, font: neg, color: rgb(1, 1, 1) });
  page.drawText("DE CONCLUSÃO DE CURSO", { x: 162, y: H - 104, size: 13, font: neg, color: AMBAR });
  const sub = "Curso livre de qualificação profissional";
  page.drawText(sub, { x: W - 46 - reg.widthOfTextAtSize(sub, 10), y: H - 104, size: 10, font: reg, color: rgb(0.8, 0.82, 0.86) });

  // Corpo
  let y = H - 175;
  centro(page, "Certificamos que", y, reg, 13, CINZA);
  y -= 38;
  let tamNome = 30;
  while (neg.widthOfTextAtSize(d.nome, tamNome) > W - 160 && tamNome > 16) tamNome -= 1;
  centro(page, d.nome, y, neg, tamNome, ESCURO);
  y -= 10;
  page.drawLine({ start: { x: W / 2 - 220, y }, end: { x: W / 2 + 220, y }, thickness: 1, color: AMBAR });
  y -= 18;
  if (d.cpf) {
    centro(page, `CPF ${d.cpf}`, y, reg, 11, CINZA);
    y -= 26;
  } else y -= 8;

  const partes: { t: string; b?: boolean }[] = [
    { t: "concluiu com aproveitamento o curso" },
    { t: d.curso, b: true },
    { t: "com carga horária de" },
    { t: `${d.horas} horas,`, b: true },
    { t: "na modalidade a distância (on-line e autoinstrucional)," },
  ];
  if (d.inicio) partes.push({ t: `no período de ${data(d.inicio)} a ${data(d.conclusao)},` });
  else partes.push({ t: `concluído em ${data(d.conclusao)},` });
  partes.push({ t: "tendo obtido" }, { t: d.nota != null ? `${d.nota}% de aproveitamento` : "aprovação", b: true }, { t: "na avaliação final." });
  y = paragrafoMisto(page, partes, y, W - 190, 13.5, reg, neg);

  y -= 4;
  const base =
    "Curso livre, de formação inicial e continuada, ofertado nos termos da Lei nº 9.394/1996 (LDB) e do Decreto nº 5.154/2004.";
  for (const l of quebrar(base, ita, 9.5, W - 220)) {
    centro(page, l, y, ita, 9.5, CINZA);
    y -= 13;
  }

  // Rodapé: local/data, assinatura, QR
  const yRod = 70;
  page.drawText(`${EMPRESA.cidade}, ${dataExtenso(d.emissao)}.`, { x: 60, y: yRod + 88, size: 10.5, font: reg, color: TEXTO });

  // Assinatura da instituição (imagem) e espaço para a assinatura do aluno
  const yLinha = yRod + 26;
  const xAss = 60;
  const lAss = 215;
  if (d.assinatura) {
    const img = d.assinatura.mime === "image/png" ? await pdf.embedPng(d.assinatura.imagem) : await pdf.embedJpg(d.assinatura.imagem);
    const maxW = lAss - 20;
    const maxH = 44;
    const esc = Math.min(maxW / img.width, maxH / img.height);
    const w = img.width * esc;
    const h = img.height * esc;
    page.drawImage(img, { x: xAss + (lAss - w) / 2, y: yLinha - 4, width: w, height: h });
  }
  page.drawLine({ start: { x: xAss, y: yLinha }, end: { x: xAss + lAss, y: yLinha }, thickness: 0.8, color: TEXTO });
  const quem = d.assinatura?.nome || EMPRESA.nome;
  const cargo = d.assinatura?.cargo ? `${d.assinatura.cargo} · ${EMPRESA.nome}` : "Coordenação de Cursos";
  page.drawText(quem, { x: xAss, y: yLinha - 13, size: 9.5, font: neg, color: TEXTO });
  page.drawText(cargo, { x: xAss, y: yLinha - 24, size: 8, font: reg, color: CINZA });
  page.drawText(`CNPJ ${EMPRESA.cnpj}`, { x: xAss, y: yLinha - 34, size: 8, font: reg, color: CINZA });

  const xAluno = xAss + lAss + 30;
  page.drawLine({ start: { x: xAluno, y: yLinha }, end: { x: xAluno + lAss, y: yLinha }, thickness: 0.8, color: TEXTO });
  page.drawText("Assinatura do(a) aluno(a)", { x: xAluno, y: yLinha - 13, size: 9.5, font: neg, color: TEXTO });
  let nomeAluno = d.nome;
  while (reg.widthOfTextAtSize(nomeAluno, 8) > lAss && nomeAluno.length > 10) nomeAluno = nomeAluno.slice(0, -2);
  page.drawText(nomeAluno, { x: xAluno, y: yLinha - 24, size: 8, font: reg, color: CINZA });

  const url = `${EMPRESA.site}/verificar-certificado?code=${encodeURIComponent(d.codigo)}`;
  const qrPng = await QRCode.toBuffer(url, { errorCorrectionLevel: "M", margin: 1, width: 300, color: { dark: "#0B0D12", light: "#FFFFFF" } });
  const qr = await pdf.embedPng(qrPng);
  const qs = 84;
  const xQr = W - 60 - qs;
  page.drawImage(qr, { x: xQr, y: yRod - 6, width: qs, height: qs });
  const linhasVer = ["Código de autenticidade", d.codigo, "Verifique em", "empregofocoemcursos.vercel.app", "/verificar-certificado"];
  let yv = yRod + 66;
  linhasVer.forEach((l, i) => {
    const f = i === 1 ? neg : reg;
    const s = i === 1 ? 11 : 8.5;
    page.drawText(l, { x: xQr - 12 - f.widthOfTextAtSize(l, s), y: yv, size: s, font: f, color: i === 1 ? LARANJA : CINZA });
    yv -= i === 1 ? 15 : 11.5;
  });

  if (d.modulos && d.modulos.length) {
    versoConteudo(pdf.addPage([842, 595]), d, { reg, neg, ita, logo });
  }

  return pdf.save();
}

/** Verso: conteúdo programático do curso. */
function versoConteudo(
  page: PDFPage,
  d: DadosCertificado,
  f: { reg: PDFFont; neg: PDFFont; ita: PDFFont; logo: Awaited<ReturnType<PDFDocument["embedJpg"]>> }
) {
  const W = page.getWidth();
  const H = page.getHeight();
  const mods = d.modulos ?? [];
  page.drawRectangle({ x: 14, y: 14, width: W - 28, height: H - 28, borderColor: LARANJA, borderWidth: 3 });
  page.drawRectangle({ x: 22, y: 22, width: W - 44, height: H - 44, borderColor: AMBAR, borderWidth: 0.8 });
  const faixa = 58;
  page.drawRectangle({ x: 23, y: H - 23 - faixa, width: W - 46, height: faixa, color: ESCURO });
  page.drawRectangle({ x: 23, y: H - 23 - faixa - 3, width: W - 46, height: 3, color: LARANJA });
  page.drawImage(f.logo, { x: 40, y: H - 23 - faixa + 4, width: 50, height: 50 });
  page.drawText("CONTEÚDO PROGRAMÁTICO", { x: 104, y: H - 56, size: 18, font: f.neg, color: rgb(1, 1, 1) });
  const sub = `${d.curso} · ${d.horas} horas`;
  let tamSub = 11;
  while (f.reg.widthOfTextAtSize(sub, tamSub) > W - 140 && tamSub > 8) tamSub -= 0.5;
  page.drawText(sub, { x: 104, y: H - 73, size: tamSub, font: f.reg, color: AMBAR });

  // Tabela (uma ou duas colunas conforme a quantidade de módulos)
  const topo = H - 23 - faixa - 28;
  const base = 78;
  const colunas = mods.length > 11 ? 2 : 1;
  const porColuna = Math.ceil(mods.length / colunas);
  const margem = 44;
  const gap = 18;
  const larguraCol = (W - margem * 2 - gap * (colunas - 1)) / colunas;
  const alturaLinha = Math.min(34, (topo - base) / porColuna);
  const tam = Math.min(10.5, Math.max(7.5, alturaLinha * 0.36));
  const temHoras = mods.some((m) => m.horas);
  const larguraHoras = temHoras ? 58 : 0;

  mods.forEach((m, i) => {
    const col = Math.floor(i / porColuna);
    const lin = i % porColuna;
    const x = margem + col * (larguraCol + gap);
    const yTop = topo - lin * alturaLinha;
    if (lin % 2 === 0) page.drawRectangle({ x, y: yTop - alturaLinha + 2, width: larguraCol, height: alturaLinha - 2, color: rgb(1, 0.965, 0.93) });
    const num = String(i + 1).padStart(2, "0");
    page.drawText(num, { x: x + 8, y: yTop - alturaLinha / 2 - tam / 2 + 1, size: tam + 1, font: f.neg, color: LARANJA });
    const larguraTexto = larguraCol - 40 - larguraHoras - 8;
    let linhas = quebrar(m.titulo, f.reg, tam, larguraTexto);
    let t = tam;
    while (linhas.length > 2 && t > 6.5) {
      t -= 0.5;
      linhas = quebrar(m.titulo, f.reg, t, larguraTexto);
    }
    linhas = linhas.slice(0, 2);
    const blocoAltura = linhas.length * t * 1.2;
    let yy = yTop - (alturaLinha - blocoAltura) / 2 - t + 1;
    for (const l of linhas) {
      page.drawText(l, { x: x + 36, y: yy, size: t, font: f.reg, color: TEXTO });
      yy -= t * 1.2;
    }
    if (m.horas) {
      const w = f.neg.widthOfTextAtSize(m.horas, tam);
      page.drawText(m.horas, { x: x + larguraCol - 8 - w, y: yTop - alturaLinha / 2 - tam / 2 + 1, size: tam, font: f.neg, color: TEXTO });
    }
  });

  // Rodapé do verso
  const total = `Carga horária total: ${d.horas} horas · Modalidade a distância (on-line e autoinstrucional)`;
  page.drawText(total, { x: margem, y: 56, size: 10, font: f.neg, color: TEXTO });
  const ver = `Certificado ${d.codigo} · ${EMPRESA.nome} · CNPJ ${EMPRESA.cnpj}`;
  page.drawText(ver, { x: margem, y: 40, size: 8.5, font: f.reg, color: CINZA });
  const url = "Autenticidade: empregofocoemcursos.vercel.app/verificar-certificado";
  page.drawText(url, { x: W - margem - f.reg.widthOfTextAtSize(url, 8.5), y: 40, size: 8.5, font: f.reg, color: CINZA });
}
