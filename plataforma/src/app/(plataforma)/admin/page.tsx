"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { AdminHeader } from "./AdminHeader";

interface Curso { slug: string; title: string; hours: number; apostila: { complete: boolean } | null }
interface Matricula {
  id: string;
  status: "PENDENTE" | "ATIVO" | "CONCLUIDO" | "CANCELADO";
  enrolledAt: string;
  updatedAt: string;
  user: { name: string; email: string; phone: string | null };
  course: { title: string; slug: string };
  payments: { status: string; amount: string; provider: string; paidAt: string | null }[];
  progresso: number | null;
}

function senhaAleatoria() {
  const chars = "abcdefghjkmnpqrstuvwxyz23456789";
  let s = "";
  const arr = new Uint32Array(8);
  crypto.getRandomValues(arr);
  for (const n of arr) s += chars[n % chars.length];
  return s;
}

const STATUS: Record<Matricula["status"], { label: string; cls: string }> = {
  ATIVO: { label: "Liberado", cls: "bg-emerald-500/15 text-emerald-400" },
  CONCLUIDO: { label: "Concluído", cls: "bg-sky-500/15 text-sky-400" },
  PENDENTE: { label: "Pendente", cls: "bg-amber-500/15 text-amber-400" },
  CANCELADO: { label: "Bloqueado", cls: "bg-red-500/15 text-red-400" },
};

export default function AdminPage() {
  const [cursos, setCursos] = useState<Curso[]>([]);
  const [matriculas, setMatriculas] = useState<Matricula[]>([]);
  const [busca, setBusca] = useState("");
  const [form, setForm] = useState({ email: "", nome: "", telefone: "", senha: "", slug: "" });
  const [enviando, setEnviando] = useState(false);
  const [msg, setMsg] = useState<{ tipo: "ok" | "erro"; texto: string } | null>(null);

  useEffect(() => {
    setForm((f) => ({ ...f, senha: senhaAleatoria() }));
    fetch("/api/admin/apostilas").then((r) => (r.ok ? r.json() : [])).then(setCursos);
  }, []);

  const carregar = useCallback(async (q = "") => {
    const r = await fetch(`/api/admin/matriculas${q ? `?q=${encodeURIComponent(q)}` : ""}`);
    if (r.ok) setMatriculas(await r.json());
  }, []);

  useEffect(() => { carregar(); }, [carregar]);

  const cursoEscolhido = useMemo(() => cursos.find((c) => c.slug === form.slug), [cursos, form.slug]);

  async function liberar(e: React.FormEvent) {
    e.preventDefault();
    setEnviando(true);
    setMsg(null);
    const r = await fetch("/api/admin/matriculas", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const d = await r.json();
    setEnviando(false);
    if (!r.ok) {
      setMsg({ tipo: "erro", texto: d.error || "Erro ao liberar." });
      return;
    }
    const linhas = [
      `✅ Curso "${d.curso}" liberado para ${d.aluno.nome} (${d.aluno.email}).`,
      d.contaCriada
        ? `Conta criada. Envie ao aluno: site empregofocoemcursos.vercel.app/login — email: ${d.aluno.email} — senha provisória: ${form.senha}`
        : "O aluno já tinha conta: ele entra com o email e a senha que já usa.",
      d.jaMatriculado ? "Obs.: este aluno já tinha matrícula neste curso — o acesso foi reativado, sem duplicar." : "",
    ].filter(Boolean);
    setMsg({ tipo: "ok", texto: linhas.join("\n") });
    setForm({ email: "", nome: "", telefone: "", senha: senhaAleatoria(), slug: form.slug });
    carregar(busca);
  }

  async function mudarStatus(m: Matricula, status: "ATIVO" | "CANCELADO") {
    const acao = status === "CANCELADO" ? "bloquear o acesso de" : "reativar o acesso de";
    if (!confirm(`Deseja ${acao} ${m.user.name} ao curso ${m.course.title}?`)) return;
    const r = await fetch(`/api/admin/matriculas/${m.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (r.ok) carregar(busca);
  }

  const input = "w-full bg-brand-dark border border-brand-border focus:border-brand-orange rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 outline-none transition";

  return (
    <div className="min-h-screen flex flex-col">
      <AdminHeader />
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 grid lg:grid-cols-[400px_1fr] gap-8 items-start">
        <section className="bg-brand-card border border-brand-border rounded-2xl p-6">
          <h1 className="font-display text-xl font-extrabold text-white">Liberar curso</h1>
          <p className="text-sm text-gray-400 mt-1">
            Use depois de confirmar o pagamento pelo WhatsApp/Pix. Se o aluno ainda não tiver conta, ela é criada aqui.
          </p>
          <form onSubmit={liberar} className="mt-5 space-y-4">
            <div>
              <label className="block text-sm text-gray-300 mb-1.5">Curso comprado</label>
              <select required value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} className={input}>
                <option value="">Escolha o curso…</option>
                {cursos.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {c.title}{c.apostila?.complete ? "" : " (apostila ainda não enviada)"}
                  </option>
                ))}
              </select>
              {cursoEscolhido && !cursoEscolhido.apostila?.complete && (
                <p className="text-xs text-amber-400 mt-1.5">Atenção: a apostila deste curso ainda não foi enviada. O aluno verá o curso, mas o PDF ficará indisponível até o envio.</p>
              )}
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1.5">Email do aluno</label>
              <input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className={input} placeholder="aluno@email.com" />
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1.5">Nome completo <span className="text-gray-500">(aluno novo)</span></label>
              <input value={form.nome} onChange={(e) => setForm({ ...form, nome: e.target.value })} className={input} placeholder="Como vai sair no certificado" />
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1.5">WhatsApp <span className="text-gray-500">(opcional)</span></label>
              <input value={form.telefone} onChange={(e) => setForm({ ...form, telefone: e.target.value })} className={input} placeholder="(62) 9...." />
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1.5">Senha provisória <span className="text-gray-500">(aluno novo)</span></label>
              <div className="flex gap-2">
                <input value={form.senha} onChange={(e) => setForm({ ...form, senha: e.target.value })} className={input} />
                <button type="button" onClick={() => setForm({ ...form, senha: senhaAleatoria() })} className="shrink-0 px-3 rounded-xl border border-brand-border text-gray-300 hover:text-white text-xs">Gerar</button>
              </div>
            </div>
            {msg && (
              <div className={`text-sm rounded-lg px-4 py-3 whitespace-pre-line ${msg.tipo === "ok" ? "bg-emerald-500/10 border border-emerald-500/30 text-emerald-300" : "bg-red-500/10 border border-red-500/30 text-red-400"}`}>
                {msg.texto}
              </div>
            )}
            <button disabled={enviando} className="w-full bg-gradient-brand text-white font-semibold py-3.5 rounded-xl disabled:opacity-60">
              {enviando ? "Liberando..." : "Confirmar pagamento e liberar acesso"}
            </button>
          </form>
        </section>

        <section className="bg-brand-card border border-brand-border rounded-2xl p-4 sm:p-6 min-w-0">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display text-xl font-extrabold text-white">Matrículas</h2>
            <form onSubmit={(e) => { e.preventDefault(); carregar(busca); }} className="flex gap-2 w-full sm:w-auto">
              <input value={busca} onChange={(e) => setBusca(e.target.value)} placeholder="Buscar aluno, email ou curso" className="min-w-0 flex-1 bg-brand-dark border border-brand-border rounded-xl px-3 py-2 text-sm text-white outline-none focus:border-brand-orange" />
              <button className="px-3 py-2 rounded-xl bg-brand-soft border border-brand-border text-sm text-gray-200">Buscar</button>
            </form>
          </div>
          <div className="mt-5 overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs uppercase tracking-wider text-gray-500 border-b border-brand-border">
                  <th className="py-2 pr-3">Aluno</th>
                  <th className="py-2 pr-3">Curso</th>
                  <th className="py-2 pr-3">Pagamento</th>
                  <th className="py-2 pr-3">Estudo</th>
                  <th className="py-2 pr-3">Acesso</th>
                  <th className="py-2"></th>
                </tr>
              </thead>
              <tbody>
                {matriculas.length === 0 && (
                  <tr><td colSpan={6} className="py-8 text-center text-gray-500">Nenhuma matrícula encontrada.</td></tr>
                )}
                {matriculas.map((m) => (
                  <tr key={m.id} className="border-b border-brand-border/60 align-top">
                    <td className="py-3 pr-3">
                      <p className="text-white font-medium">{m.user.name}</p>
                      <p className="text-xs text-gray-400">{m.user.email}</p>
                    </td>
                    <td className="py-3 pr-3 text-gray-200">{m.course.title}</td>
                    <td className="py-3 pr-3 text-xs text-gray-400">
                      {m.payments[0]
                        ? `${m.payments[0].status === "APROVADO" ? "Confirmado" : m.payments[0].status} · R$ ${Number(m.payments[0].amount).toFixed(2).replace(".", ",")}${m.payments[0].paidAt ? ` · ${new Date(m.payments[0].paidAt).toLocaleDateString("pt-BR")}` : ""}`
                        : "—"}
                    </td>
                    <td className="py-3 pr-3 text-xs">
                      {m.progresso === null ? <span className="text-gray-500">—</span> : (
                        <div className="w-24">
                          <div className="flex justify-between text-gray-300"><span>{m.progresso}%</span></div>
                          <div className="h-1.5 rounded-full bg-white/10 overflow-hidden mt-1"><div className="h-full bg-gradient-brand" style={{ width: `${m.progresso}%` }} /></div>
                        </div>
                      )}
                    </td>
                    <td className="py-3 pr-3">
                      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${STATUS[m.status].cls}`}>{STATUS[m.status].label}</span>
                    </td>
                    <td className="py-3 text-right whitespace-nowrap">
                      {m.status === "CANCELADO" || m.status === "PENDENTE" ? (
                        <button onClick={() => mudarStatus(m, "ATIVO")} className="text-xs text-emerald-400 hover:underline">Liberar</button>
                      ) : (
                        <button onClick={() => mudarStatus(m, "CANCELADO")} className="text-xs text-red-400 hover:underline">Bloquear</button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}
