import { randomInt } from "crypto";
import prisma from "./prisma";
import { resumoProgresso } from "./progresso";

// ─────────────────────────────────────────────────────────────────────────────
// Regras da avaliação final e do certificado.
//  • A prova fica no fim da trilha: é liberada quando o aluno conclui todas as
//    aulas (páginas) da apostila no leitor da plataforma.
//  • Reprovado: nova tentativa após ESPERA_MINUTOS (evita "chute" repetido).
//  • Aprovado: o próprio aluno emite o certificado, que recebe um código único
//    verificável publicamente em /verificar-certificado.
// ─────────────────────────────────────────────────────────────────────────────

export const ESPERA_MINUTOS = 30;
export const MAX_TENTATIVAS_DIA = 5;

export interface SituacaoProva {
  liberada: boolean;
  motivo: string | null;
  percentualEstudo: number | null;
  aprovado: boolean;
  melhorNota: number | null;
  proximaTentativa: string | null; // ISO, quando houver espera
}

export async function situacaoProva(opts: {
  userId: string;
  role?: string;
  courseId: string;
  slug: string;
  assessmentId: string | null;
}): Promise<SituacaoProva> {
  const tentativas = opts.assessmentId
    ? await prisma.assessmentAttempt.findMany({
        where: { userId: opts.userId, assessmentId: opts.assessmentId },
        orderBy: { completedAt: "desc" },
        select: { score: true, passed: true, completedAt: true },
      })
    : [];
  const aprovado = tentativas.some((t) => t.passed);
  const melhorNota = tentativas.length ? Math.max(...tentativas.map((t) => t.score)) : null;
  const base = { aprovado, melhorNota, proximaTentativa: null as string | null };

  if (!opts.assessmentId) {
    return { ...base, liberada: false, motivo: "A avaliação deste curso ainda não foi cadastrada.", percentualEstudo: null };
  }

  // A prova fica no fim da trilha: só é liberada depois que o aluno conclui
  // todas as páginas da apostila no leitor da plataforma.
  let percentualEstudo: number | null = null;
  const r = await resumoProgresso(opts.userId, opts.slug, false).catch(() => null);
  if (r) percentualEstudo = r.percentual;

  if (aprovado) return { ...base, liberada: true, motivo: null, percentualEstudo };

  if (opts.role !== "ADMIN") {
    if (!r || !r.totalPaginas) {
      return { ...base, liberada: false, motivo: "A apostila deste curso está sendo publicada. A avaliação final é liberada depois que você concluir todas as aulas.", percentualEstudo };
    }
    if (r.paginasConcluidas < r.totalPaginas) {
      return { ...base, liberada: false, motivo: `Conclua todas as aulas da apostila para liberar a avaliação final. Você já estudou ${r.percentual}% do conteúdo.`, percentualEstudo };
    }
  }

  // Intervalo entre tentativas e limite diário
  const agora = Date.now();
  const ultima = tentativas[0]?.completedAt ? new Date(tentativas[0].completedAt).getTime() : 0;
  const hoje = tentativas.filter((t) => t.completedAt && agora - new Date(t.completedAt).getTime() < 24 * 3600 * 1000).length;
  if (opts.role !== "ADMIN") {
    if (ultima && agora - ultima < ESPERA_MINUTOS * 60 * 1000) {
      const prox = new Date(ultima + ESPERA_MINUTOS * 60 * 1000);
      return { ...base, proximaTentativa: prox.toISOString(), liberada: false, motivo: `Revise a apostila. Uma nova tentativa fica disponível às ${prox.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit", timeZone: "America/Sao_Paulo" })}.`, percentualEstudo };
    }
    if (hoje >= MAX_TENTATIVAS_DIA) {
      return { ...base, liberada: false, motivo: `Limite de ${MAX_TENTATIVAS_DIA} tentativas em 24 horas atingido. Tente novamente amanhã.`, percentualEstudo };
    }
  }
  return { ...base, liberada: true, motivo: null, percentualEstudo };
}

// ── Certificados ────────────────────────────────────────────────────────────

let tabela: Promise<void> | null = null;
/** Dados complementares do certificado (CPF, nota, período). */
export function garantirTabelaCertificados(): Promise<void> {
  if (!tabela) {
    tabela = prisma
      .$executeRawUnsafe(
        `CREATE TABLE IF NOT EXISTS certificados_extra (
          code TEXT PRIMARY KEY,
          cpf TEXT,
          nota INTEGER,
          inicio TIMESTAMP(3),
          conclusao TIMESTAMP(3),
          created_at TIMESTAMP(3) NOT NULL DEFAULT NOW()
        )`
      )
      .then(() => undefined)
      .catch((e) => {
        tabela = null;
        throw e;
      });
  }
  return tabela;
}

export interface CertificadoExtra {
  cpf: string | null;
  nota: number | null;
  inicio: Date | null;
  conclusao: Date | null;
}

export async function dadosExtraCertificado(code: string): Promise<CertificadoExtra | null> {
  await garantirTabelaCertificados();
  const r = await prisma.$queryRaw<CertificadoExtra[]>`
    SELECT cpf, nota, inicio, conclusao FROM certificados_extra WHERE code = ${code}`;
  return r[0] ?? null;
}

const ALFABETO = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // sem 0/O e 1/I
export async function gerarCodigoCertificado(): Promise<string> {
  for (let i = 0; i < 10; i++) {
    let s = "";
    for (let j = 0; j < 8; j++) s += ALFABETO[randomInt(ALFABETO.length)];
    const code = `EFC-${new Date().getFullYear()}-${s.slice(0, 4)}-${s.slice(4)}`;
    const existe = await prisma.certificate.findUnique({ where: { code } });
    if (!existe) return code;
  }
  throw new Error("Não foi possível gerar o código do certificado.");
}

export function formatarCpf(cpf: string): string {
  const d = cpf.replace(/\D/g, "");
  return d.length === 11 ? `${d.slice(0, 3)}.${d.slice(3, 6)}.${d.slice(6, 9)}-${d.slice(9)}` : cpf;
}

/** CPF parcialmente oculto para a verificação pública (LGPD). */
export function cpfMascarado(cpf: string | null): string | null {
  if (!cpf) return null;
  const d = cpf.replace(/\D/g, "");
  return d.length === 11 ? `***.${d.slice(3, 6)}.${d.slice(6, 9)}-**` : null;
}
