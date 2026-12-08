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

const OURO = rgb(0.84, 0.66, 0.32);
const OURO_ESCURO = rgb(0.6, 0.45, 0.18);
const PRETO_LUXO = rgb(0.055, 0.055, 0.06);
const PAPEL = rgb(0.988, 0.98, 0.962);

/** Texto com espaçamento entre letras (efeito de título de luxo). */
function espacado(page: PDFPage, texto: string, x: number, y: number, fonte: PDFFont, tam: number, cor: ReturnType<typeof rgb>, esp: number, centralizar = false) {
  const larg = [...texto].reduce((s, c) => s + fonte.widthOfTextAtSize(c, tam), 0) + esp * (texto.length - 1);
  let xx = centralizar ? x - larg / 2 : x;
  for (const c of texto) {
    page.drawText(c, { x: xx, y, size: tam, font: fonte, color: cor });
    xx += fonte.widthOfTextAtSize(c, tam) + esp;
  }
  return larg;
}

/** Losango dourado (ornamento). */
function losango(page: PDFPage, x: number, y: number, r: number, cor = OURO) {
  page.drawSvgPath(`M 0 ${-r} L ${r} 0 L 0 ${r} L ${-r} 0 Z`, { x, y, color: cor });
}

/** Linha dourada com losango no meio. */
function filete(page: PDFPage, cx: number, y: number, meia: number) {
  page.drawLine({ start: { x: cx - meia, y }, end: { x: cx - 8, y }, thickness: 0.8, color: OURO });
  page.drawLine({ start: { x: cx + 8, y }, end: { x: cx + meia, y }, thickness: 0.8, color: OURO });
  losango(page, cx, y, 4);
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
  const serif = await pdf.embedFont(StandardFonts.TimesRoman);
  const serifNeg = await pdf.embedFont(StandardFonts.TimesRomanBold);
  const serifIta = await pdf.embedFont(StandardFonts.TimesRomanItalic);
  const logo = await pdf.embedJpg(Buffer.from(LOGO_JPG_BASE64, "base64"));
  const cx = W / 2;

  // Papel e moldura dupla dourada com cantos ornamentados
  page.drawRectangle({ x: 0, y: 0, width: W, height: H, color: PAPEL });
  page.drawRectangle({ x: 12, y: 12, width: W - 24, height: H - 24, borderColor: OURO_ESCURO, borderWidth: 2.4 });
  page.drawRectangle({ x: 19, y: 19, width: W - 38, height: H - 38, borderColor: OURO, borderWidth: 0.7 });
  for (const [x, y] of [[19, 19], [W - 19, 19], [19, H - 19], [W - 19, H - 19]]) losango(page, x, y, 5.5, OURO_ESCURO);

  // Faixa superior preta com fitas laranja/douradas e a logo
  const faixa = 108;
  const yF = H - 20 - faixa;
  page.drawRectangle({ x: 20, y: yF, width: W - 40, height: faixa, color: PRETO_LUXO });
  const xr = W - 20;
  // Fitas diagonais (laranja e douradas) no canto direito da faixa — SVG: y cresce para baixo
  const fita = (x0: number, larg: number, cor: ReturnType<typeof rgb>) =>
    page.drawSvgPath(`M ${x0} 0 L ${x0 + larg} 0 L ${x0 + larg + faixa} ${faixa} L ${x0 + faixa} ${faixa} Z`, { x: 20, y: yF + faixa, color: cor });
  const base0 = W - 40 - faixa;
  fita(base0 - 150, 9, OURO);
  fita(base0 - 128, 46, rgb(0.93, 0.45, 0.07));
  fita(base0 - 72, 5, rgb(1, 0.82, 0.5));
  fita(base0 - 52, 22, OURO_ESCURO);
  page.drawRectangle({ x: 20, y: yF - 3, width: W - 40, height: 3, color: OURO });
  page.drawRectangle({ x: 20, y: yF - 4.2, width: W - 40, height: 1.2, color: rgb(0.93, 0.45, 0.07) });

  page.drawImage(logo, { x: 42, y: yF + 6, width: 96, height: 96 });
  page.drawLine({ start: { x: 152, y: yF + 22 }, end: { x: 152, y: yF + faixa - 22 }, thickness: 0.8, color: OURO });
  espacado(page, "CERTIFICADO", 170, yF + 50, serifNeg, 40, OURO, 3);
  espacado(page, "DE CONCLUSÃO DE CURSO", 172, yF + 28, reg, 11.5, rgb(0.95, 0.95, 0.95), 2.6);

  // Corpo
  let y = yF - 56;
  espacado(page, "CERTIFICAMOS QUE", cx, y, reg, 10.5, CINZA, 2.2, true);
  y -= 48;
  let tamNome = 34;
  while (serifIta.widthOfTextAtSize(d.nome, tamNome) > W - 170 && tamNome > 18) tamNome -= 1;
  centro(page, d.nome, y, serifIta, tamNome, ESCURO);
  y -= 14;
  filete(page, cx, y, 230);
  y -= 19;
  if (d.cpf) {
    centro(page, `CPF ${d.cpf}`, y, reg, 10.5, CINZA);
    y -= 25;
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
  y = paragrafoMisto(page, partes, y, W - 150, 13.5, reg, neg, 1.65);

  y -= 8;
  const base =
    "Curso livre, de formação inicial e continuada, ofertado nos termos da Lei nº 9.394/1996 (LDB) e do Decreto nº 5.154/2004.";
  for (const l of quebrar(base, ita, 9, W - 230)) {
    centro(page, l, y, ita, 9, CINZA);
    y -= 12.5;
  }

  // Rodapé: local/data, assinaturas, selo e QR
  const yRod = 70;
  page.drawText(`${EMPRESA.cidade}, ${dataExtenso(d.emissao)}.`, { x: 62, y: yRod + 94, size: 10, font: reg, color: TEXTO });

  const yLinha = yRod + 30;
  const xAss = 62;
  const lAss = 210;
  if (d.assinatura) {
    const img = d.assinatura.mime === "image/png" ? await pdf.embedPng(d.assinatura.imagem) : await pdf.embedJpg(d.assinatura.imagem);
    const esc = Math.min((lAss - 20) / img.width, 42 / img.height);
    const w = img.width * esc;
    const h = img.height * esc;
    page.drawImage(img, { x: xAss + (lAss - w) / 2, y: yLinha - 4, width: w, height: h });
  }
  page.drawLine({ start: { x: xAss, y: yLinha }, end: { x: xAss + lAss, y: yLinha }, thickness: 0.8, color: OURO_ESCURO });
  const quem = d.assinatura?.nome || EMPRESA.nome;
  const cargo = d.assinatura?.cargo ? `${d.assinatura.cargo} · ${EMPRESA.nome}` : "Coordenação de Cursos";
  page.drawText(quem, { x: xAss, y: yLinha - 13, size: 9.5, font: neg, color: TEXTO });
  page.drawText(cargo, { x: xAss, y: yLinha - 24, size: 8, font: reg, color: CINZA });
  page.drawText(`CNPJ ${EMPRESA.cnpj}`, { x: xAss, y: yLinha - 34, size: 8, font: reg, color: CINZA });

  const xAluno = xAss + lAss + 28;
  page.drawLine({ start: { x: xAluno, y: yLinha }, end: { x: xAluno + lAss, y: yLinha }, thickness: 0.8, color: OURO_ESCURO });
  page.drawText("Assinatura do(a) aluno(a)", { x: xAluno, y: yLinha - 13, size: 9.5, font: neg, color: TEXTO });
  let nomeAluno = d.nome;
  while (reg.widthOfTextAtSize(nomeAluno, 8) > lAss && nomeAluno.length > 10) nomeAluno = nomeAluno.slice(0, -2);
  page.drawText(nomeAluno, { x: xAluno, y: yLinha - 24, size: 8, font: reg, color: CINZA });

  // Selo dourado
  const sx = xAluno + lAss + 62;
  const sy = yLinha + 6;
  page.drawCircle({ x: sx, y: sy, size: 34, color: OURO_ESCURO });
  page.drawCircle({ x: sx, y: sy, size: 31, color: OURO });
  page.drawCircle({ x: sx, y: sy, size: 26, borderColor: rgb(1, 0.93, 0.78), borderWidth: 0.8, color: OURO });
  page.drawSvgPath(`M -12 0 L -20 30 L -9 24 L -4 36 L 0 2 Z`, { x: sx, y: sy - 20, color: OURO_ESCURO });
  page.drawSvgPath(`M 12 0 L 20 30 L 9 24 L 4 36 L 0 2 Z`, { x: sx, y: sy - 20, color: OURO_ESCURO });
  page.drawCircle({ x: sx, y: sy, size: 26, borderColor: rgb(1, 0.93, 0.78), borderWidth: 0.8, color: OURO });
  for (const [t, dy, f, s] of [["CERTIFICADO", 7, neg, 6.2], ["AUTÊNTICO", -1, serifNeg, 8.2], ["EMPREGO EM FOCO", -10, neg, 4.6]] as [string, number, PDFFont, number][]) {
    page.drawText(t, { x: sx - f.widthOfTextAtSize(t, s) / 2, y: sy + dy - s / 3, size: s, font: f, color: PRETO_LUXO });
  }

  // QR Code de autenticidade com moldura dourada
  const url = `${EMPRESA.site}/verificar-certificado?code=${encodeURIComponent(d.codigo)}`;
  const qrPng = await QRCode.toBuffer(url, { errorCorrectionLevel: "M", margin: 1, width: 300, color: { dark: "#0E0E0F", light: "#FCFAF5" } });
  const qr = await pdf.embedPng(qrPng);
  const qs = 72;
  const xQr = W - 50 - qs;
  const yQr = yRod - 22;
  page.drawRectangle({ x: xQr - 3, y: yQr - 3, width: qs + 6, height: qs + 6, borderColor: OURO, borderWidth: 1 });
  page.drawImage(qr, { x: xQr, y: yQr, width: qs, height: qs });
  const linhasVer = ["Código de autenticidade", d.codigo, "Verifique em", "empregofocoemcursos.vercel.app", "/verificar-certificado"];
  let yv = yQr + qs + 50;
  void serif;
  linhasVer.forEach((l, i) => {
    const f = i === 1 ? neg : reg;
    const s = i === 1 ? 9.5 : 7.5;
    page.drawText(l, { x: xQr + qs - f.widthOfTextAtSize(l, s), y: yv, size: s, font: f, color: i === 1 ? OURO_ESCURO : CINZA });
    yv -= i === 1 ? 12 : 9.5;
  });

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
