import prisma from "./prisma";

// As apostilas (PDF) ficam guardadas no próprio banco PostgreSQL, divididas em
// partes de até ~3 MB. Assim elas NUNCA ficam em pasta pública nem no GitHub,
// e só são entregues pela rota protegida /api/aluno/apostila/[slug].

export const TAMANHO_PARTE = 3 * 1024 * 1024; // 3 MB (limite de envio da Vercel é 4,5 MB)

let tabelasProntas: Promise<void> | null = null;

export function garantirTabelas(): Promise<void> {
  if (!tabelasProntas) {
    tabelasProntas = (async () => {
      await prisma.$executeRawUnsafe(`
        CREATE TABLE IF NOT EXISTS apostilas (
          course_slug  TEXT PRIMARY KEY,
          file_name    TEXT NOT NULL,
          size_bytes   INTEGER NOT NULL DEFAULT 0,
          total_parts  INTEGER NOT NULL,
          complete     BOOLEAN NOT NULL DEFAULT FALSE,
          uploaded_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
        )`);
      await prisma.$executeRawUnsafe(`
        CREATE TABLE IF NOT EXISTS apostila_partes (
          course_slug TEXT NOT NULL,
          part        INTEGER NOT NULL,
          data        BYTEA NOT NULL,
          PRIMARY KEY (course_slug, part)
        )`);
    })().catch((e) => {
      tabelasProntas = null;
      throw e;
    });
  }
  return tabelasProntas;
}

export interface ApostilaInfo {
  course_slug: string;
  file_name: string;
  size_bytes: number;
  total_parts: number;
  complete: boolean;
  uploaded_at: Date;
}

export async function listarApostilas(): Promise<ApostilaInfo[]> {
  await garantirTabelas();
  return prisma.$queryRaw<ApostilaInfo[]>`
    SELECT course_slug, file_name, size_bytes, total_parts, complete, uploaded_at FROM apostilas`;
}

export async function buscarApostila(slug: string): Promise<ApostilaInfo | null> {
  await garantirTabelas();
  const rows = await prisma.$queryRaw<ApostilaInfo[]>`
    SELECT course_slug, file_name, size_bytes, total_parts, complete, uploaded_at
    FROM apostilas WHERE course_slug = ${slug}`;
  return rows[0] ?? null;
}

export async function salvarParte(opts: {
  slug: string;
  fileName: string;
  part: number;
  total: number;
  data: Uint8Array;
}) {
  await garantirTabelas();
  const { slug, fileName, part, total, data } = opts;

  if (part === 0) {
    // Novo envio: apaga a versão anterior desta apostila
    await prisma.$executeRaw`DELETE FROM apostila_partes WHERE course_slug = ${slug}`;
    await prisma.$executeRaw`
      INSERT INTO apostilas (course_slug, file_name, size_bytes, total_parts, complete, uploaded_at)
      VALUES (${slug}, ${fileName}, 0, ${total}, FALSE, NOW())
      ON CONFLICT (course_slug) DO UPDATE
        SET file_name = EXCLUDED.file_name, size_bytes = 0, total_parts = EXCLUDED.total_parts,
            complete = FALSE, uploaded_at = NOW()`;
  }

  const buf = Buffer.from(data);
  await prisma.$executeRaw`
    INSERT INTO apostila_partes (course_slug, part, data) VALUES (${slug}, ${part}, ${buf})
    ON CONFLICT (course_slug, part) DO UPDATE SET data = EXCLUDED.data`;

  if (part === total - 1) {
    const r = await prisma.$queryRaw<{ n: bigint; bytes: bigint | null }[]>`
      SELECT COUNT(*)::bigint AS n, SUM(OCTET_LENGTH(data))::bigint AS bytes
      FROM apostila_partes WHERE course_slug = ${slug}`;
    const n = Number(r[0]?.n ?? 0);
    const bytes = Number(r[0]?.bytes ?? 0);
    if (n !== total) {
      throw new Error(`Envio incompleto: ${n} de ${total} partes recebidas. Envie o arquivo novamente.`);
    }
    await prisma.$executeRaw`
      UPDATE apostilas SET complete = TRUE, size_bytes = ${bytes}, uploaded_at = NOW()
      WHERE course_slug = ${slug}`;
    return { complete: true, size: bytes };
  }
  return { complete: false };
}

export async function removerApostila(slug: string) {
  await garantirTabelas();
  await prisma.$executeRaw`DELETE FROM apostila_partes WHERE course_slug = ${slug}`;
  await prisma.$executeRaw`DELETE FROM apostilas WHERE course_slug = ${slug}`;
}

// Entrega o PDF em streaming, uma parte por vez (não carrega o arquivo inteiro na memória)
export function streamApostila(info: ApostilaInfo): ReadableStream<Uint8Array> {
  let part = 0;
  return new ReadableStream<Uint8Array>({
    async pull(controller) {
      if (part >= info.total_parts) {
        controller.close();
        return;
      }
      const rows = await prisma.$queryRaw<{ data: Uint8Array }[]>`
        SELECT data FROM apostila_partes WHERE course_slug = ${info.course_slug} AND part = ${part}`;
      part++;
      if (!rows[0]) {
        controller.error(new Error("Parte da apostila não encontrada"));
        return;
      }
      controller.enqueue(new Uint8Array(rows[0].data));
    },
  });
}
