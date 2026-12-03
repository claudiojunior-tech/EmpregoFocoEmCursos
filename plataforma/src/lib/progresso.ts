import prisma from "./prisma";

// ─────────────────────────────────────────────────────────────────────────────
// PROGRESSO DE ESTUDO
// O aluno só ganha progresso lendo a apostila DENTRO da plataforma (leitor
// próprio). Cada página tem um tempo mínimo de leitura, calculado pela
// quantidade de palavras. O tempo só conta quando:
//   • a página ocupa a maior parte da tela por alguns segundos (rolar rápido não conta);
//   • a aba está visível e em foco;
//   • há interação recente do aluno (sem interação por 60 s = leitura pausada).
// O servidor nunca credita mais tempo do que o tempo real decorrido entre dois
// envios, então abrir várias abas ou forjar requisições não acelera o progresso.
// ─────────────────────────────────────────────────────────────────────────────

const MAX_CREDITO_POR_ENVIO = 30; // segundos

let pronto: Promise<void> | null = null;
export function garantirTabelasProgresso(): Promise<void> {
  if (!pronto) {
    pronto = (async () => {
      await prisma.$executeRawUnsafe(`
        CREATE TABLE IF NOT EXISTS apostila_paginas (
          course_slug TEXT NOT NULL,
          page        INTEGER NOT NULL,
          words       INTEGER NOT NULL,
          min_seconds INTEGER NOT NULL,
          PRIMARY KEY (course_slug, page)
        )`);
      await prisma.$executeRawUnsafe(`
        CREATE TABLE IF NOT EXISTS progresso_paginas (
          user_id     TEXT NOT NULL,
          course_slug TEXT NOT NULL,
          page        INTEGER NOT NULL,
          seconds     INTEGER NOT NULL DEFAULT 0,
          done        BOOLEAN NOT NULL DEFAULT FALSE,
          updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
          PRIMARY KEY (user_id, course_slug, page)
        )`);
      await prisma.$executeRawUnsafe(`
        CREATE TABLE IF NOT EXISTS progresso_sessoes (
          user_id     TEXT NOT NULL,
          course_slug TEXT NOT NULL,
          last_beat   TIMESTAMPTZ NOT NULL,
          PRIMARY KEY (user_id, course_slug)
        )`);
    })().catch((e) => {
      pronto = null;
      throw e;
    });
  }
  return pronto;
}

/** Tempo mínimo (s) para considerar uma página lida, a partir do nº de palavras. */
export function tempoMinimo(words: number): number {
  if (words < 25) return 4; // capa, páginas de título ou quase vazias
  const leituraCompleta = (words / 200) * 60; // ~200 palavras por minuto
  return Math.max(12, Math.min(150, Math.round(leituraCompleta * 0.5)));
}

export async function salvarMapaPaginas(slug: string, pages: { page: number; words: number }[]) {
  await garantirTabelasProgresso();
  await prisma.$executeRaw`DELETE FROM apostila_paginas WHERE course_slug = ${slug}`;
  for (const p of pages) {
    await prisma.$executeRaw`
      INSERT INTO apostila_paginas (course_slug, page, words, min_seconds)
      VALUES (${slug}, ${p.page}, ${p.words}, ${tempoMinimo(p.words)})`;
  }
}

export interface Resumo {
  totalPaginas: number;
  paginasConcluidas: number;
  percentual: number;
  minutosRestantes: number;
  paginas: { page: number; seconds: number; min: number; done: boolean }[];
}

export async function resumoProgresso(userId: string, slug: string, detalhado = true): Promise<Resumo | null> {
  await garantirTabelasProgresso();
  const rows = await prisma.$queryRaw<{ page: number; min_seconds: number; seconds: number | null }[]>`
    SELECT ap.page, ap.min_seconds, pp.seconds
    FROM apostila_paginas ap
    LEFT JOIN progresso_paginas pp
      ON pp.course_slug = ap.course_slug AND pp.page = ap.page AND pp.user_id = ${userId}
    WHERE ap.course_slug = ${slug}
    ORDER BY ap.page`;
  if (rows.length === 0) return null;
  let total = 0, feito = 0, concluidas = 0;
  const paginas = rows.map((r) => {
    const s = Number(r.seconds ?? 0), m = Number(r.min_seconds);
    total += m;
    feito += Math.min(s, m);
    const done = s >= m;
    if (done) concluidas++;
    return { page: Number(r.page), seconds: s, min: m, done };
  });
  return {
    totalPaginas: rows.length,
    paginasConcluidas: concluidas,
    percentual: total ? Math.floor((feito / total) * 100) : 0,
    minutosRestantes: Math.ceil((total - feito) / 60),
    paginas: detalhado ? paginas : [],
  };
}

/** Percentual de vários alunos/cursos de uma vez (painel e lista de cursos). */
export async function percentuais(pares: { userId: string; slug: string }[]): Promise<Map<string, number>> {
  await garantirTabelasProgresso();
  const mapa = new Map<string, number>();
  if (pares.length === 0) return mapa;
  const slugs = [...new Set(pares.map((p) => p.slug))];
  const users = [...new Set(pares.map((p) => p.userId))];
  const totais = await prisma.$queryRaw<{ course_slug: string; total: bigint }[]>`
    SELECT course_slug, SUM(min_seconds)::bigint AS total FROM apostila_paginas
    WHERE course_slug = ANY(${slugs}) GROUP BY course_slug`;
  const feitos = await prisma.$queryRaw<{ user_id: string; course_slug: string; feito: bigint }[]>`
    SELECT pp.user_id, pp.course_slug, SUM(LEAST(pp.seconds, ap.min_seconds))::bigint AS feito
    FROM progresso_paginas pp
    JOIN apostila_paginas ap ON ap.course_slug = pp.course_slug AND ap.page = pp.page
    WHERE pp.user_id = ANY(${users}) AND pp.course_slug = ANY(${slugs})
    GROUP BY pp.user_id, pp.course_slug`;
  const tot = new Map(totais.map((t) => [t.course_slug, Number(t.total)]));
  const fe = new Map(feitos.map((f) => [`${f.user_id}|${f.course_slug}`, Number(f.feito)]));
  for (const p of pares) {
    const t = tot.get(p.slug);
    if (!t) continue;
    mapa.set(`${p.userId}|${p.slug}`, Math.floor(((fe.get(`${p.userId}|${p.slug}`) ?? 0) / t) * 100));
  }
  return mapa;
}

/**
 * Registra tempo de leitura enviado pelo leitor. O crédito total de cada envio
 * é limitado ao tempo real decorrido desde o envio anterior (máx. 30 s).
 */
export async function registrarLeitura(userId: string, slug: string, itens: { page: number; seconds: number }[]) {
  await garantirTabelasProgresso();
  const agora = new Date();
  const sess = await prisma.$queryRaw<{ last_beat: Date }[]>`
    SELECT last_beat FROM progresso_sessoes WHERE user_id = ${userId} AND course_slug = ${slug}`;
  const decorrido = sess[0] ? (agora.getTime() - new Date(sess[0].last_beat).getTime()) / 1000 : 10;
  let orcamento = Math.max(0, Math.min(MAX_CREDITO_POR_ENVIO, Math.floor(decorrido + 1)));

  await prisma.$executeRaw`
    INSERT INTO progresso_sessoes (user_id, course_slug, last_beat) VALUES (${userId}, ${slug}, ${agora})
    ON CONFLICT (user_id, course_slug) DO UPDATE SET last_beat = EXCLUDED.last_beat`;

  for (const it of itens) {
    if (orcamento <= 0) break;
    const page = Math.trunc(Number(it.page));
    const pedido = Math.max(0, Math.min(MAX_CREDITO_POR_ENVIO, Math.trunc(Number(it.seconds))));
    if (!page || !pedido) continue;
    const credito = Math.min(pedido, orcamento);
    orcamento -= credito;
    await prisma.$executeRaw`
      INSERT INTO progresso_paginas (user_id, course_slug, page, seconds, done, updated_at)
      SELECT ${userId}, ${slug}, ap.page, ${credito}, ${credito} >= ap.min_seconds, NOW()
      FROM apostila_paginas ap WHERE ap.course_slug = ${slug} AND ap.page = ${page}
      ON CONFLICT (user_id, course_slug, page) DO UPDATE
        SET seconds = progresso_paginas.seconds + EXCLUDED.seconds,
            done = (progresso_paginas.seconds + EXCLUDED.seconds) >= (
              SELECT min_seconds FROM apostila_paginas WHERE course_slug = ${slug} AND page = ${page}),
            updated_at = NOW()`;
  }
}
