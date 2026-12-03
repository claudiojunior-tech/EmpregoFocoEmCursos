"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AdminHeader } from "../AdminHeader";

const PARTE = 3 * 1024 * 1024;

interface Curso {
  slug: string;
  title: string;
  hours: number;
  image: string | null;
  apostila: { fileName: string; size: number; complete: boolean; uploadedAt: string; paginasMapeadas: number } | null;
}

function mb(n: number) {
  return (n / 1024 / 1024).toFixed(1).replace(".", ",") + " MB";
}

export default function ApostilasPage() {
  const [cursos, setCursos] = useState<Curso[]>([]);
  const [progresso, setProgresso] = useState<Record<string, string>>({});
  const [aviso, setAviso] = useState("");
  const inputs = useRef<Record<string, HTMLInputElement | null>>({});

  const carregar = useCallback(async () => {
    const r = await fetch("/api/admin/apostilas");
    if (r.ok) setCursos(await r.json());
  }, []);
  useEffect(() => { carregar(); }, [carregar]);

  // Lê o PDF no navegador e conta as palavras de cada página (define o tempo mínimo de leitura)
  async function mapearPaginas(slug: string, fonte: File | string) {
    setProgresso((p) => ({ ...p, [slug]: "Mapeando páginas…" }));
    try {
      const pdfjs = await import("pdfjs-dist");
      pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";
      const src = typeof fonte === "string" ? { url: fonte, disableRange: true } : { data: new Uint8Array(await fonte.arrayBuffer()) };
      const doc = await pdfjs.getDocument(src).promise;
      const pages: { page: number; words: number }[] = [];
      for (let i = 1; i <= doc.numPages; i++) {
        const tc = await (await doc.getPage(i)).getTextContent();
        const texto = tc.items.map((it) => ("str" in it ? it.str : "")).join(" ");
        pages.push({ page: i, words: texto.split(/\s+/).filter((w) => /[\p{L}\d]/u.test(w)).length });
      }
      const r = await fetch(`/api/admin/apostilas/${slug}/paginas`, {
        method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ pages }),
      });
      setProgresso((p) => ({ ...p, [slug]: r.ok ? `✅ Enviada · ${pages.length} páginas mapeadas` : "❌ Falha ao mapear páginas" }));
      return r.ok;
    } catch {
      setProgresso((p) => ({ ...p, [slug]: "❌ Falha ao ler o PDF para mapear páginas" }));
      return false;
    }
  }

  async function enviar(slug: string, file: File) {
    if (!file.name.toLowerCase().endsWith(".pdf")) {
      setProgresso((p) => ({ ...p, [slug]: "❌ Envie um arquivo PDF" }));
      return false;
    }
    const total = Math.max(1, Math.ceil(file.size / PARTE));
    for (let i = 0; i < total; i++) {
      setProgresso((p) => ({ ...p, [slug]: `Enviando… ${Math.round((i / total) * 100)}%` }));
      const pedaco = file.slice(i * PARTE, Math.min(file.size, (i + 1) * PARTE));
      const r = await fetch(`/api/admin/apostilas/${slug}?part=${i}&total=${total}&name=${encodeURIComponent(file.name)}`, {
        method: "POST",
        headers: { "Content-Type": "application/octet-stream" },
        body: pedaco,
      });
      if (!r.ok) {
        const d = await r.json().catch(() => ({}));
        setProgresso((p) => ({ ...p, [slug]: `❌ ${d.error || "Falha no envio"}` }));
        return false;
      }
    }
    setProgresso((p) => ({ ...p, [slug]: "✅ Enviada" }));
    await mapearPaginas(slug, file);
    return true;
  }

  async function enviarUm(slug: string, file?: File) {
    if (!file) return;
    await enviar(slug, file);
    carregar();
  }

  // Envio em lote: arquivos nomeados com o código do curso (ex.: excel.pdf, garcom.pdf)
  async function enviarLote(files: FileList | null) {
    if (!files) return;
    if (cursos.length === 0) { setAviso("Aguarde a lista de cursos carregar e tente de novo."); return; }
    const slugs = new Set(cursos.map((c) => c.slug));
    const ignorados: string[] = [];
    for (const f of Array.from(files)) {
      const slug = f.name.toLowerCase().replace(/\.pdf$/, "");
      if (!slugs.has(slug)) { ignorados.push(f.name); continue; }
      await enviar(slug, f);
    }
    setAviso(ignorados.length ? `Arquivos ignorados (nome não corresponde a nenhum curso): ${ignorados.join(", ")}` : "");
    carregar();
  }

  async function remover(c: Curso) {
    if (!confirm(`Remover a apostila de ${c.title}? Os alunos deixarão de ver o PDF até um novo envio.`)) return;
    await fetch(`/api/admin/apostilas/${c.slug}`, { method: "DELETE" });
    setProgresso((p) => ({ ...p, [c.slug]: "" }));
    carregar();
  }

  const faltando = cursos.filter((c) => !c.apostila?.complete);

  return (
    <div className="min-h-screen flex flex-col">
      <AdminHeader />
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl font-extrabold text-white">Apostilas dos cursos</h1>
            <p className="text-sm text-gray-400 mt-1 max-w-2xl">
              Os PDFs ficam guardados de forma privada. Somente alunos com pagamento confirmado no curso (e a administração) conseguem abrir.
            </p>
          </div>
          <label className="cursor-pointer bg-gradient-brand text-white font-semibold text-sm px-5 py-3 rounded-xl">
            Enviar vários PDFs de uma vez
            <input type="file" accept="application/pdf" multiple className="hidden" onChange={(e) => enviarLote(e.target.files)} />
          </label>
        </div>
        <p className="text-xs text-gray-500 mt-2">No envio em lote, o nome do arquivo deve ser o código do curso (ex.: <code>excel.pdf</code>, <code>garcom.pdf</code>).</p>
        {aviso && <p className="mt-3 text-sm text-amber-400">{aviso}</p>}

        <div className="mt-6 grid sm:grid-cols-3 gap-4">
          <div className="bg-brand-card border border-brand-border rounded-2xl p-5"><p className="text-xs text-gray-400 uppercase tracking-wider">Cursos</p><p className="text-3xl font-black text-white mt-1">{cursos.length}</p></div>
          <div className="bg-brand-card border border-brand-border rounded-2xl p-5"><p className="text-xs text-gray-400 uppercase tracking-wider">Com apostila</p><p className="text-3xl font-black text-emerald-400 mt-1">{cursos.length - faltando.length}</p></div>
          <div className="bg-brand-card border border-brand-border rounded-2xl p-5"><p className="text-xs text-gray-400 uppercase tracking-wider">Faltando apostila</p><p className="text-3xl font-black text-amber-400 mt-1">{faltando.length}</p></div>
        </div>

        <div className="mt-6 bg-brand-card border border-brand-border rounded-2xl overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs uppercase tracking-wider text-gray-500 border-b border-brand-border">
                <th className="py-3 px-4">Curso</th>
                <th className="py-3 px-4">Código</th>
                <th className="py-3 px-4">Apostila</th>
                <th className="py-3 px-4 text-right">Ações</th>
              </tr>
            </thead>
            <tbody>
              {cursos.map((c) => (
                <tr key={c.slug} className="border-b border-brand-border/60">
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-3">
                      {c.image && <img src={c.image} alt="" className="w-10 h-12 object-cover object-top rounded-md border border-brand-border" />}
                      <div>
                        <p className="text-white font-medium">{c.title}</p>
                        <p className="text-xs text-gray-500">{c.hours} horas</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-xs text-gray-400"><code>{c.slug}</code></td>
                  <td className="py-3 px-4 text-xs">
                    {progresso[c.slug] ? (
                      <span className="text-gray-200">{progresso[c.slug]}</span>
                    ) : c.apostila?.complete ? (
                      <span className="text-emerald-400">✓ Enviada · {mb(c.apostila.size)} · {new Date(c.apostila.uploadedAt).toLocaleDateString("pt-BR")}
                        {c.apostila.paginasMapeadas ? ` · ${c.apostila.paginasMapeadas} págs.` : <span className="text-amber-400"> · progresso não configurado</span>}</span>
                    ) : (
                      <span className="text-amber-400">Faltando</span>
                    )}
                  </td>
                  <td className="py-3 px-4 text-right whitespace-nowrap space-x-3">
                    {c.apostila?.complete && !c.apostila.paginasMapeadas && (
                      <button onClick={async () => { await mapearPaginas(c.slug, `/api/aluno/apostila/${c.slug}`); carregar(); }} className="text-xs text-amber-400 hover:underline">Configurar progresso</button>
                    )}
                    {c.apostila?.complete && (
                      <a href={`/api/aluno/apostila/${c.slug}`} target="_blank" rel="noopener" className="text-xs text-sky-400 hover:underline">Ver</a>
                    )}
                    <button onClick={() => inputs.current[c.slug]?.click()} className="text-xs text-brand-orange hover:underline">
                      {c.apostila?.complete ? "Substituir" : "Enviar PDF"}
                    </button>
                    {c.apostila && (
                      <button onClick={() => remover(c)} className="text-xs text-red-400 hover:underline">Remover</button>
                    )}
                    <input
                      ref={(el) => { inputs.current[c.slug] = el; }}
                      type="file"
                      accept="application/pdf"
                      className="hidden"
                      onChange={(e) => { enviarUm(c.slug, e.target.files?.[0]); e.target.value = ""; }}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
