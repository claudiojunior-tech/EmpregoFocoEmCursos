import { PDFDocument, StandardFonts, rgb, PDFFont, PDFPage } from "pdf-lib";
import QRCode from "qrcode";
import { FUNDO_CERTIFICADO_JPG_BASE64 } from "./fundo-certificado";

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
const DOURADO = rgb(0.72, 0.55, 0.24);
const LARANJA_TAB = rgb(0.87, 0.51, 0.13);
const CREME = rgb(0.98, 0.976, 0.968);
const ZEBRA = rgb(0.945, 0.933, 0.91);
const MARROM = rgb(0.62, 0.36, 0.08);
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
  const serifIta = await pdf.embedFont(StandardFonts.TimesRomanItalic);
  const serif = await pdf.embedFont(StandardFonts.TimesRoman);
  const fundo = await pdf.embedJpg(Buffer.from(FUNDO_CERTIFICADO_JPG_BASE64, "base64"));

  // Arte de fundo (logo, "CERTIFICADO", moldura dourada). O quadro claro do
  // meio vai de x=115 a 727 e de y=24 a 353.
  page.drawImage(fundo, { x: 0, y: 0, width: W, height: H });
  const cx = W / 2;
  const larguraQuadro = 580;

  let y = 334;
  centro(page, "CERTIFICAMOS QUE", y, reg, 11.5, TEXTO);

  y -= 36;
  let tamNome = 30;
  while (serifIta.widthOfTextAtSize(d.nome, tamNome) > larguraQuadro - 40 && tamNome > 16) tamNome -= 1;
  centro(page, d.nome, y, serifIta, tamNome, ESCURO);

  y -= 26;
  if (d.cpf) centro(page, `CPF: ${d.cpf}`, y, reg, 11, TEXTO);
  y -= 10;
  page.drawLine({ start: { x: cx - 270, y }, end: { x: cx + 270, y }, thickness: 0.9, color: DOURADO });

  y -= 18;
  centro(page, "concluiu o Curso Livre de Capacitação Profissional em", y, reg, 10.5, TEXTO);

  y -= 24;
  const titulo = d.curso.toUpperCase();
  let tamTit = 16;
  while (neg.widthOfTextAtSize(titulo, tamTit) > larguraQuadro - 30 && tamTit > 10) tamTit -= 0.5;
  centro(page, titulo, y, neg, tamTit, ESCURO);

  y -= 20;
  centro(page, `${EMPRESA.nome}  |  CNPJ: ${EMPRESA.cnpj}`, y, reg, 9.5, TEXTO);

  y -= 22;
  const periodo = d.inicio ? `, realizado de ${data(d.inicio)} a ${data(d.conclusao)} na modalidade on-line,` : ", na modalidade on-line,";
  y = paragrafoMisto(
    page,
    [
      { t: `com carga horária de ${d.horas} horas${periodo}` },
      { t: "tendo cumprido os requisitos de conclusão e aprovação na avaliação final." },
    ],
    y,
    larguraQuadro - 110,
    10.5,
    reg,
    neg,
    1.5
  );

  // Quadro de informações: conclusão | carga horária | aproveitamento
  const caixas: [string, string][] = [
    ["DATA DE CONCLUSÃO", data(d.conclusao)],
    ["CARGA HORÁRIA", `${d.horas} HORAS`],
  ];
  if (d.nota != null) caixas.push(["APROVEITAMENTO", `${d.nota}%`]);
  const bw = caixas.length === 3 ? 420 : 400;
  const bh = 34;
  const bx = cx - bw / 2;
  const by = y - bh + 8;
  page.drawRectangle({ x: bx, y: by, width: bw, height: bh, color: rgb(0.94, 0.93, 0.9), borderColor: DOURADO, borderWidth: 0.9 });
  const cw = bw / caixas.length;
  caixas.forEach(([rot, val], i) => {
    const x0 = bx + i * cw;
    if (i) page.drawLine({ start: { x: x0, y: by + 5 }, end: { x: x0, y: by + bh - 5 }, thickness: 0.6, color: DOURADO });
    const wr = reg.widthOfTextAtSize(rot, 7.5);
    page.drawText(rot, { x: x0 + (cw - wr) / 2, y: by + bh - 11, size: 7.5, font: reg, color: TEXTO });
    const wv = neg.widthOfTextAtSize(val, 12.5);
    page.drawText(val, { x: x0 + (cw - wv) / 2, y: by + 7, size: 12.5, font: neg, color: ESCURO });
  });

  y = by - 15;
  centro(page, `${EMPRESA.cidade.replace(" - ", " – ")}, ${dataExtenso(d.emissao)}.`, y, reg, 9.5, TEXTO);

  // Assinaturas
  const yLinha = 62;
  const xAss = 196;
  const lAss = 210;
  if (d.assinatura) {
    const img = d.assinatura.mime === "image/png" ? await pdf.embedPng(d.assinatura.imagem) : await pdf.embedJpg(d.assinatura.imagem);
    const esc = Math.min((lAss - 40) / img.width, 34 / img.height);
    const w = img.width * esc;
    const h = img.height * esc;
    page.drawImage(img, { x: xAss + (lAss - w) / 2, y: yLinha - 2, width: w, height: h });
  }
  page.drawLine({ start: { x: xAss, y: yLinha }, end: { x: xAss + lAss, y: yLinha }, thickness: 0.8, color: TEXTO });
  const quem = d.assinatura?.nome || EMPRESA.nome;
  const cargo = d.assinatura?.cargo ? `${d.assinatura.cargo} · ${EMPRESA.nome}` : EMPRESA.nome;
  const wq = neg.widthOfTextAtSize(quem, 8.5);
  page.drawText(quem, { x: xAss + (lAss - wq) / 2, y: yLinha - 11, size: 8.5, font: neg, color: TEXTO });
  const wc = reg.widthOfTextAtSize(cargo, 7);
  page.drawText(cargo, { x: xAss + (lAss - wc) / 2, y: yLinha - 20, size: 7, font: reg, color: CINZA });

  const xAluno = 436;
  const lAluno = 170;
  page.drawLine({ start: { x: xAluno, y: yLinha }, end: { x: xAluno + lAluno, y: yLinha }, thickness: 0.8, color: TEXTO });
  const rotAluno = "Assinatura do(a) aluno(a)";
  page.drawText(rotAluno, { x: xAluno + (lAluno - reg.widthOfTextAtSize(rotAluno, 8.5)) / 2, y: yLinha - 11, size: 8.5, font: reg, color: TEXTO });

  // Autenticidade: QR Code + código, no canto do quadro
  const url = `${EMPRESA.site}/verificar-certificado?code=${encodeURIComponent(d.codigo)}`;
  const qrPng = await QRCode.toBuffer(url, { errorCorrectionLevel: "M", margin: 1, width: 240, color: { dark: "#1A1A1A", light: "#FAF9F7" } });
  const qr = await pdf.embedPng(qrPng);
  const qs = 50;
  const xQr = 727 - 10 - qs;
  page.drawImage(qr, { x: xQr, y: 44, width: qs, height: qs });
  const cod = d.codigo;
  page.drawText(cod, { x: xQr + (qs - neg.widthOfTextAtSize(cod, 5.6)) / 2, y: 36, size: 5.6, font: neg, color: MARROM });
  const verif = "Verifique a autenticidade em";
  const site = `${EMPRESA.site.replace(/^https?:\/\//, "")}/verificar-certificado`;
  const tamV = 6.5;
  const linhaV = `${verif} ${site}  ·  Código ${cod}`;
  centro(page, linhaV, 31, reg, tamV, CINZA);

  if (d.modulos && d.modulos.length) {
    versoConteudo(pdf.addPage([842, 595]), d, { reg, neg, ita, serif });
  }

  return pdf.save();
}

/** Horas no formato curto: "5 horas" → "5h". */
function horasCurtas(h: string | null) {
  if (!h) return "";
  const m = h.match(/(\d+(?:[.,]\d+)?)/);
  return m ? `${m[1]}h` : h;
}

/** Verso: conteúdo programático do curso. */
function versoConteudo(page: PDFPage, d: DadosCertificado, f: { reg: PDFFont; neg: PDFFont; ita: PDFFont; serif: PDFFont }) {
  const W = page.getWidth();
  const H = page.getHeight();
  const mods = d.modulos ?? [];

  // Fundo creme, moldura dourada e cabeçalho escuro com faixa laranja
  page.drawRectangle({ x: 0, y: 0, width: W, height: H, color: CREME });
  page.drawRectangle({ x: 13, y: 13, width: W - 26, height: H - 26, borderColor: DOURADO, borderWidth: 2 });
  const topoFaixa = H - 13;
  const faixa = 78;
  page.drawRectangle({ x: 13, y: topoFaixa - faixa, width: W - 26, height: faixa, color: rgb(0.09, 0.09, 0.09) });
  page.drawRectangle({ x: 13, y: topoFaixa - faixa - 5, width: W - 26, height: 5, color: LARANJA_TAB });
  centro(page, "EMPREGO EM FOCO CURSOS", topoFaixa - 30, f.neg, 16, rgb(0.95, 0.72, 0.4));
  centro(page, "CONTEÚDO PROGRAMÁTICO", topoFaixa - 62, f.serif, 21, rgb(1, 1, 1));

  const sub = `${d.curso.toUpperCase()}  |  ${d.horas} HORAS`;
  let tamSub = 12.5;
  while (f.neg.widthOfTextAtSize(sub, tamSub) > W - 120 && tamSub > 8) tamSub -= 0.5;
  centro(page, sub, topoFaixa - faixa - 30, f.neg, tamSub, ESCURO);

  // Tabela
  const mx = 56;
  const tw = W - mx * 2;
  const yCab = topoFaixa - faixa - 48; // topo do cabeçalho da tabela
  const hCab = 28;
  const yRodapeTabela = 92; // base da linha de total
  const hTotal = 24;
  const disponivel = yCab - hCab - (yRodapeTabela + hTotal);
  const hLinha = Math.min(28, disponivel / Math.max(mods.length, 1));
  const tam = Math.max(7, Math.min(9.5, hLinha * 0.45));
  const xNum = mx + 18;
  const xTxt = mx + 92;
  const temHoras = mods.some((m) => m.horas);
  const xHoras = mx + tw - 62;
  const larguraTexto = (temHoras ? xHoras - 20 : mx + tw - 16) - xTxt;

  page.drawRectangle({ x: mx, y: yCab - hCab, width: tw, height: hCab, color: rgb(0.16, 0.16, 0.16) });
  const yTxtCab = yCab - hCab / 2 - 3.5;
  page.drawText("MÓDULO", { x: mx + 16, y: yTxtCab, size: 9.5, font: f.neg, color: rgb(1, 1, 1) });
  page.drawText("CONTEÚDO", { x: xTxt, y: yTxtCab, size: 9.5, font: f.neg, color: rgb(1, 1, 1) });
  if (temHoras) page.drawText("HORAS", { x: xHoras - 4, y: yTxtCab, size: 9.5, font: f.neg, color: rgb(1, 1, 1) });

  let yTop = yCab - hCab;
  mods.forEach((m, i) => {
    page.drawRectangle({ x: mx, y: yTop - hLinha, width: tw, height: hLinha, color: i % 2 === 0 ? ZEBRA : CREME });
    const meio = yTop - hLinha / 2 - tam * 0.35;
    page.drawText(String(i + 1).padStart(2, "0"), { x: xNum, y: meio, size: tam, font: f.neg, color: MARROM });
    let t = tam;
    let linhas = quebrar(m.titulo, f.reg, t, larguraTexto);
    while (linhas.length > (hLinha >= 2.4 * t ? 2 : 1) && t > 6) {
      t -= 0.25;
      linhas = quebrar(m.titulo, f.reg, t, larguraTexto);
    }
    linhas = linhas.slice(0, 2);
    let yy = yTop - (hLinha - linhas.length * t * 1.15) / 2 - t * 0.85;
    for (const l of linhas) {
      page.drawText(l, { x: xTxt, y: yy, size: t, font: f.reg, color: TEXTO });
      yy -= t * 1.15;
    }
    if (m.horas) {
      const h = horasCurtas(m.horas);
      page.drawText(h, { x: xHoras + 8, y: meio, size: tam, font: f.neg, color: ESCURO });
    }
    yTop -= hLinha;
  });
  // Bordas laterais douradas da tabela
  page.drawLine({ start: { x: mx, y: yCab - hCab }, end: { x: mx, y: yTop }, thickness: 0.8, color: DOURADO });
  page.drawLine({ start: { x: mx + tw, y: yCab - hCab }, end: { x: mx + tw, y: yTop }, thickness: 0.8, color: DOURADO });

  // Total
  page.drawRectangle({ x: mx, y: yTop - hTotal, width: tw, height: hTotal, color: LARANJA_TAB });
  const rotTotal = "CARGA HORÁRIA TOTAL";
  const valTotal = `${d.horas}h`;
  const yT = yTop - hTotal / 2 - 3.5;
  page.drawText(valTotal, { x: xHoras + 8, y: yT, size: 11, font: f.neg, color: rgb(1, 1, 1) });
  page.drawText(rotTotal, { x: xHoras - 20 - f.neg.widthOfTextAtSize(rotTotal, 9.5), y: yT + 1, size: 9.5, font: f.neg, color: rgb(1, 1, 1) });

  // Rodapé
  centro(page, "Curso livre de qualificação profissional  •  Modalidade on-line", 66, f.reg, 9, TEXTO);
  centro(page, `${EMPRESA.nome}  |  CNPJ: ${EMPRESA.cnpj}  |  Certificado ${d.codigo}`, 52, f.reg, 9, TEXTO);
  centro(
    page,
    "Curso livre, de formação inicial e continuada, nos termos da Lei nº 9.394/1996 (LDB) e do Decreto nº 5.154/2004.",
    36,
    f.ita,
    7.5,
    CINZA
  );
}
