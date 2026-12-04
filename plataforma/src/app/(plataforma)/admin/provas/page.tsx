"use client";

import { useCallback, useEffect, useState } from "react";
import { AdminHeader } from "../AdminHeader";

interface Questao {
  question: string;
  options: string[];
  correctIndex: number;
}
interface Curso {
  slug: string;
  title: string;
  prova: {
    id: string;
    minScore: number;
    ajustadaNoPainel: boolean;
    questoes: Questao[];
    tentativas: { aprovados: number; reprovados: number };
  } | null;
}
interface Cert {
  code: string;
  studentName: string;
  courseTitle: string;
  hours: number;
  issuedAt: string;
  email: string;
  cpf: string | null;
  nota: number | null;
}

const LETRAS = "ABCDEF";

function AssinaturaCertificado() {
  const [info, setInfo] = useState<{ nome: string; cargo: string; preview: string; atualizadoEm: string } | null>(null);
  const [nome, setNome] = useState("");
  const [cargo, setCargo] = useState("");
  const [arquivo, setArquivo] = useState<File | null>(null);
  const [msg, setMsg] = useState("");
  const [enviando, setEnviando] = useState(false);

  const carregar = useCallback(async () => {
    const r = await fetch("/api/admin/assinatura");
    if (!r.ok) return;
    const d = await r.json();
    setInfo(d.assinatura);
    if (d.assinatura) {
      setNome(d.assinatura.nome);
      setCargo(d.assinatura.cargo);
    }
  }, []);
  useEffect(() => { carregar(); }, [carregar]);

  async function salvar(e: React.FormEvent) {
    e.preventDefault();
    setMsg("");
    setEnviando(true);
    const fd = new FormData();
    fd.set("nome", nome);
    fd.set("cargo", cargo);
    if (arquivo) fd.set("imagem", arquivo);
    const r = await fetch("/api/admin/assinatura", { method: "POST", body: fd });
    const d = await r.json().catch(() => ({}));
    setEnviando(false);
    setMsg(r.ok ? "Assinatura salva. Ela já sai nos certificados emitidos e baixados a partir de agora." : d.error || "Erro ao salvar.");
    if (r.ok) { setArquivo(null); carregar(); }
  }

  async function remover() {
    if (!confirm("Remover a assinatura dos certificados?")) return;
    await fetch("/api/admin/assinatura", { method: "DELETE" });
    setInfo(null);
    setMsg("Assinatura removida.");
  }

  return (
    <section className="bg-brand-card border border-brand-border rounded-2xl p-4 sm:p-6">
      <h2 className="font-display text-xl font-extrabold text-white">Assinatura do certificado</h2>
      <p className="text-gray-400 text-sm mt-1">
        Envie a imagem da sua assinatura (PNG com fundo transparente fica melhor; JPG com fundo branco também funciona, até 1 MB).
        Ela é impressa acima da linha da instituição em todos os certificados. O certificado também tem uma linha para a assinatura do aluno.
      </p>
      <form onSubmit={salvar} className="mt-4 grid gap-4 sm:grid-cols-2">
        <div className="space-y-3">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1.5">Nome de quem assina</label>
            <input value={nome} onChange={(e) => setNome(e.target.value)} required maxLength={120} placeholder="Ex.: Maria da Silva" className="w-full bg-brand-dark border border-brand-border rounded-xl px-3 py-2.5 text-sm text-white" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1.5">Cargo</label>
            <input value={cargo} onChange={(e) => setCargo(e.target.value)} maxLength={120} placeholder="Ex.: Diretora / Coordenação Pedagógica" className="w-full bg-brand-dark border border-brand-border rounded-xl px-3 py-2.5 text-sm text-white" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1.5">Imagem da assinatura {info ? "(opcional, para trocar)" : ""}</label>
            <input type="file" accept="image/png,image/jpeg" onChange={(e) => setArquivo(e.target.files?.[0] ?? null)} className="block w-full text-sm text-gray-300 file:mr-3 file:rounded-lg file:border-0 file:bg-brand-orange file:px-3 file:py-2 file:text-white" />
          </div>
          <div className="flex flex-wrap gap-2">
            <button type="submit" disabled={enviando} className="bg-gradient-brand text-white font-semibold text-sm px-5 py-2.5 rounded-xl disabled:opacity-50">{enviando ? "Salvando…" : "Salvar assinatura"}</button>
            <a href="/api/admin/assinatura?exemplo=1" target="_blank" className="border border-brand-border text-gray-200 text-sm px-5 py-2.5 rounded-xl">Ver certificado de exemplo</a>
            {info && <button type="button" onClick={remover} className="text-sm text-red-400 px-3 py-2.5">Remover</button>}
          </div>
          {msg && <p className="text-sm text-gray-300">{msg}</p>}
        </div>
        <div className="bg-white rounded-xl p-4 flex flex-col items-center justify-center min-h-[140px]">
          {info ? (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={info.preview} alt="Assinatura" className="max-h-24 max-w-full object-contain" />
              <div className="w-56 border-t border-gray-800 mt-1 pt-1 text-center">
                <p className="text-xs font-bold text-gray-900">{info.nome}</p>
                <p className="text-[11px] text-gray-500">{info.cargo}</p>
              </div>
            </>
          ) : (
            <p className="text-sm text-gray-500">Nenhuma assinatura enviada ainda.</p>
          )}
        </div>
      </form>
    </section>
  );
}

export default function ProvasPage() {
  const [cursos, setCursos] = useState<Curso[]>([]);
  const [certs, setCerts] = useState<Cert[]>([]);
  const [sel, setSel] = useState("");
  const [gabarito, setGabarito] = useState<number[]>([]);
  const [aviso, setAviso] = useState("");
  const [busca, setBusca] = useState("");

  const carregar = useCallback(async () => {
    const r = await fetch("/api/admin/provas");
    if (!r.ok) return;
    const d = await r.json();
    setCursos(d.cursos);
    setCerts(d.certificados);
  }, []);
  useEffect(() => { carregar(); }, [carregar]);

  const curso = cursos.find((c) => c.slug === sel) ?? null;
  useEffect(() => {
    setGabarito(curso?.prova ? curso.prova.questoes.map((q) => q.correctIndex) : []);
    setAviso("");
  }, [sel, curso?.prova]);

  async function salvar() {
    if (!curso) return;
    if (!confirm(`Salvar o gabarito da prova de ${curso.title}?`)) return;
    const r = await fetch(`/api/admin/provas/${curso.slug}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ gabarito }),
    });
    const d = await r.json().catch(() => ({}));
    setAviso(r.ok ? "Gabarito salvo." : d.error || "Erro ao salvar.");
    if (r.ok) carregar();
  }

  const alterado = curso?.prova ? curso.prova.questoes.some((q, i) => q.correctIndex !== gabarito[i]) : false;
  const certsFiltrados = certs.filter((c) =>
    `${c.studentName} ${c.email} ${c.courseTitle} ${c.code} ${c.cpf ?? ""}`.toLowerCase().includes(busca.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-brand-dark">
      <AdminHeader />
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-white">Provas e certificados</h1>
          <p className="text-gray-400 mt-1 text-sm">
            Provas finais de cada curso (as mesmas dos formulários). A correção é automática; o aluno aprovado emite o próprio certificado.
          </p>
        </div>

        <AssinaturaCertificado />

        <section className="bg-brand-card border border-brand-border rounded-2xl p-4 sm:p-6">
          <label className="block text-sm font-medium text-gray-300 mb-1.5">Curso</label>
          <select value={sel} onChange={(e) => setSel(e.target.value)} className="w-full bg-brand-dark border border-brand-border rounded-xl px-3 py-2.5 text-sm text-white">
            <option value="">Escolha o curso…</option>
            {cursos.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.title} {c.prova ? `· ${c.prova.questoes.length} questões` : "· sem prova"}
              </option>
            ))}
          </select>

          {curso && !curso.prova && <p className="mt-4 text-sm text-amber-400">Este curso ainda não tem prova cadastrada.</p>}

          {curso?.prova && (
            <div className="mt-5 space-y-4">
              <div className="flex flex-wrap gap-2 text-xs">
                <span className="px-2.5 py-1 rounded-full bg-white/5 text-gray-300">Nota mínima: {curso.prova.minScore}%</span>
                <span className="px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-400">Aprovações: {curso.prova.tentativas.aprovados}</span>
                <span className="px-2.5 py-1 rounded-full bg-red-500/15 text-red-400">Reprovações: {curso.prova.tentativas.reprovados}</span>
                {curso.prova.ajustadaNoPainel && <span className="px-2.5 py-1 rounded-full bg-brand-orange/15 text-brand-orange">Gabarito ajustado no painel</span>}
              </div>
              <p className="text-xs text-gray-500">A alternativa marcada em verde é a correta. Para corrigir o gabarito, clique na alternativa certa e salve.</p>
              {curso.prova.questoes.map((q, i) => (
                <div key={i} className="bg-brand-dark border border-brand-border rounded-xl p-4">
                  <p className="text-white text-sm font-medium"><span className="text-brand-orange font-bold mr-1">{i + 1}.</span> {q.question}</p>
                  <div className="mt-3 grid gap-1.5">
                    {q.options.map((o, j) => (
                      <button
                        key={j}
                        type="button"
                        onClick={() => setGabarito((g) => g.map((x, k) => (k === i ? j : x)))}
                        className={`text-left text-sm px-3 py-2 rounded-lg border transition ${
                          gabarito[i] === j ? "border-emerald-500 bg-emerald-500/10 text-emerald-300" : "border-transparent text-gray-400 hover:bg-white/5"
                        }`}
                      >
                        <b className="mr-2">{LETRAS[j]})</b>{o}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
              <div className="flex items-center gap-3">
                <button onClick={salvar} disabled={!alterado} className="bg-gradient-brand text-white font-semibold text-sm px-5 py-2.5 rounded-xl disabled:opacity-40">
                  Salvar gabarito
                </button>
                {aviso && <span className="text-sm text-gray-300">{aviso}</span>}
              </div>
            </div>
          )}
        </section>

        <section className="bg-brand-card border border-brand-border rounded-2xl p-4 sm:p-6 min-w-0">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display text-xl font-extrabold text-white">Certificados emitidos ({certs.length})</h2>
            <input value={busca} onChange={(e) => setBusca(e.target.value)} placeholder="Buscar aluno, CPF, curso ou código" className="min-w-0 flex-1 sm:flex-none sm:w-72 bg-brand-dark border border-brand-border rounded-xl px-3 py-2 text-sm text-white" />
          </div>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs uppercase tracking-wider text-gray-500 border-b border-brand-border">
                  <th className="py-2 pr-3">Aluno</th>
                  <th className="py-2 pr-3">Curso</th>
                  <th className="py-2 pr-3">Nota</th>
                  <th className="py-2 pr-3">Emissão</th>
                  <th className="py-2 pr-3">Código</th>
                  <th className="py-2"></th>
                </tr>
              </thead>
              <tbody>
                {certsFiltrados.map((c) => (
                  <tr key={c.code} className="border-b border-brand-border/60 text-gray-300">
                    <td className="py-2 pr-3">
                      <p className="text-white">{c.studentName}</p>
                      <p className="text-xs text-gray-500">{c.cpf ?? ""} {c.email}</p>
                    </td>
                    <td className="py-2 pr-3">{c.courseTitle} · {c.hours}h</td>
                    <td className="py-2 pr-3">{c.nota != null ? `${c.nota}%` : "—"}</td>
                    <td className="py-2 pr-3 whitespace-nowrap">{new Date(c.issuedAt).toLocaleDateString("pt-BR")}</td>
                    <td className="py-2 pr-3 font-mono text-xs whitespace-nowrap">{c.code}</td>
                    <td className="py-2 whitespace-nowrap">
                      <a href={`/api/aluno/certificado/${encodeURIComponent(c.code)}`} target="_blank" className="text-brand-orange hover:text-brand-amber text-xs font-semibold">PDF</a>
                    </td>
                  </tr>
                ))}
                {certsFiltrados.length === 0 && (
                  <tr><td colSpan={6} className="py-6 text-center text-gray-500">Nenhum certificado emitido ainda.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}
