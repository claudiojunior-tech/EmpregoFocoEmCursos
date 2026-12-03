"use client";

import { useState } from "react";
import Link from "next/link";
import { useSession } from "next-auth/react";

export default function TrocarSenhaPage() {
  const { data: session, update } = useSession();
  const [atual, setAtual] = useState("");
  const [nova, setNova] = useState("");
  const [conf, setConf] = useState("");
  const [msg, setMsg] = useState<{ ok: boolean; t: string } | null>(null);
  const [enviando, setEnviando] = useState(false);

  async function salvar(e: React.FormEvent) {
    e.preventDefault();
    if (nova !== conf) { setMsg({ ok: false, t: "A confirmação não confere com a nova senha." }); return; }
    setEnviando(true); setMsg(null);
    const r = await fetch("/api/aluno/senha", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ atual, nova }) });
    const d = await r.json().catch(() => ({}));
    setEnviando(false);
    if (!r.ok) { setMsg({ ok: false, t: d.error || "Não foi possível trocar a senha." }); return; }
    await update({ senhaTrocada: true });
    setAtual(""); setNova(""); setConf("");
    setMsg({ ok: true, t: "Senha alterada com sucesso!" });
  }

  const input = "w-full bg-brand-dark border border-brand-border focus:border-brand-orange rounded-xl px-4 py-3 text-sm text-white outline-none";
  const voltar = session?.user?.role === "ADMIN" ? "/admin" : "/aluno";
  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      <form onSubmit={salvar} className="w-full max-w-md bg-brand-card border border-brand-border rounded-2xl p-6 sm:p-8 space-y-4">
        <h1 className="font-display text-2xl font-extrabold text-white">Alterar senha</h1>
        <p className="text-sm text-gray-400">Use pelo menos 8 caracteres, com letras e números.</p>
        <div><label className="block text-sm text-gray-300 mb-1.5">Senha atual</label>
          <input type="password" required value={atual} onChange={(e) => setAtual(e.target.value)} className={input} autoComplete="current-password" /></div>
        <div><label className="block text-sm text-gray-300 mb-1.5">Nova senha</label>
          <input type="password" required minLength={8} value={nova} onChange={(e) => setNova(e.target.value)} className={input} autoComplete="new-password" /></div>
        <div><label className="block text-sm text-gray-300 mb-1.5">Confirmar nova senha</label>
          <input type="password" required minLength={8} value={conf} onChange={(e) => setConf(e.target.value)} className={input} autoComplete="new-password" /></div>
        {msg && <div className={`text-sm rounded-lg px-4 py-3 ${msg.ok ? "bg-emerald-500/10 text-emerald-300" : "bg-red-500/10 text-red-400"}`}>{msg.t}</div>}
        <button disabled={enviando} className="w-full bg-gradient-brand text-white font-semibold py-3.5 rounded-xl disabled:opacity-60">{enviando ? "Salvando..." : "Salvar nova senha"}</button>
        <Link href={voltar} className="block text-center text-sm text-gray-400 hover:text-white">← Voltar</Link>
      </form>
    </div>
  );
}
