import prisma from "./prisma";

// Assinatura da instituição impressa nos certificados.
// Fica guardada no banco (não no código, que é público no GitHub) e é
// enviada pela administração no painel "Provas e certificados".

export interface AssinaturaCertificado {
  imagem: Buffer;
  mime: "image/png" | "image/jpeg";
  nome: string;
  cargo: string;
  atualizadoEm: Date;
}

let tabela: Promise<void> | null = null;
function garantirTabela(): Promise<void> {
  if (!tabela) {
    tabela = prisma
      .$executeRawUnsafe(
        `CREATE TABLE IF NOT EXISTS assinatura_certificado (
          id INTEGER PRIMARY KEY,
          imagem BYTEA NOT NULL,
          mime TEXT NOT NULL,
          nome TEXT NOT NULL DEFAULT '',
          cargo TEXT NOT NULL DEFAULT '',
          atualizado_em TIMESTAMP(3) NOT NULL DEFAULT NOW()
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

export async function buscarAssinatura(): Promise<AssinaturaCertificado | null> {
  await garantirTabela();
  const r = await prisma.$queryRaw<{ imagem: Buffer; mime: string; nome: string; cargo: string; atualizado_em: Date }[]>`
    SELECT imagem, mime, nome, cargo, atualizado_em FROM assinatura_certificado WHERE id = 1`;
  if (!r[0]) return null;
  return {
    imagem: Buffer.from(r[0].imagem),
    mime: r[0].mime === "image/jpeg" ? "image/jpeg" : "image/png",
    nome: r[0].nome,
    cargo: r[0].cargo,
    atualizadoEm: r[0].atualizado_em,
  };
}

export async function salvarAssinatura(a: { imagem: Buffer; mime: "image/png" | "image/jpeg"; nome: string; cargo: string }) {
  await garantirTabela();
  await prisma.$executeRaw`
    INSERT INTO assinatura_certificado (id, imagem, mime, nome, cargo, atualizado_em)
    VALUES (1, ${a.imagem}, ${a.mime}, ${a.nome}, ${a.cargo}, NOW())
    ON CONFLICT (id) DO UPDATE SET imagem = EXCLUDED.imagem, mime = EXCLUDED.mime,
      nome = EXCLUDED.nome, cargo = EXCLUDED.cargo, atualizado_em = NOW()`;
}

export async function removerAssinatura() {
  await garantirTabela();
  await prisma.$executeRaw`DELETE FROM assinatura_certificado WHERE id = 1`;
}

/** Confere o tipo real do arquivo pelos primeiros bytes. */
export function tipoImagem(b: Buffer): "image/png" | "image/jpeg" | null {
  if (b.length > 8 && b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47) return "image/png";
  if (b.length > 3 && b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return "image/jpeg";
  return null;
}
