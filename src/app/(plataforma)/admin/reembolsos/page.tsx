"use client";

import { useCallback, useEffect, useState } from "react";
import { AdminHeader } from "../AdminHeader";

interface Pedido {
  id: string;
  status: string;
  motivo: string | null;
  detalhe: string | null;
  valor: string | null;
  created_at: string;
  nome: string;
  email: string;
  curso: string;
}

export default function ReembolsosPage() {
  const [lista, setLista] = useState<Pedido[]>([]);
  const carregar = useCallback(async () => {
    const r = await fetch("/api/admin/reembolsos");
    if (r.ok) setLista(await r.json());
  }, []);
  useEffect(() => { carregar(); }, [carregar]);

  async function marcar(id: string) {
    if (!confirm("Confirmar que a devolução deste valor já foi feita ao aluno?")) return;
    const r = await fetch("/api/admin/reembolsos", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id }) });
    if (r.ok) carregar();
  }

  return (
    <div className="min-h-screen bg-brand-dark">
      <AdminHeader />
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-white">Garantia de 7 dias</h1>
          <p className="text-gray-400 mt-1 text-sm">
            Pedidos de cancelamento feitos pelos alunos na área do aluno. Pagamentos por Pix e cartão são estornados automaticamente pelo Asaas;
            os que ficarem como <b className="text-amber-300">solicitado</b> (ex.: boleto) precisam de devolução manual — depois de devolver, clique em “Marcar como devolvido”.
            O acesso ao curso é encerrado assim que o aluno pede o cancelamento.
          </p>
        </div>
        <section className="bg-brand-card border border-brand-border rounded-2xl p-4 sm:p-6 overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs uppercase tracking-wider text-gray-500 border-b border-brand-border">
                <th className="py-2 pr-3">Data</th><th className="py-2 pr-3">Aluno</th><th className="py-2 pr-3">Curso</th><th className="py-2 pr-3">Valor</th><th className="py-2 pr-3">Situação</th><th className="py-2"></th>
              </tr>
            </thead>
            <tbody>
              {lista.map((p) => (
                <tr key={p.id} className="border-b border-brand-border/60 text-gray-300 align-top">
                  <td className="py-2 pr-3 whitespace-nowrap">{new Date(p.created_at).toLocaleDateString("pt-BR")}</td>
                  <td className="py-2 pr-3"><p className="text-white">{p.nome}</p><p className="text-xs text-gray-500">{p.email}</p>{p.motivo && <p className="text-xs text-gray-400 mt-1">Motivo: {p.motivo}</p>}</td>
                  <td className="py-2 pr-3">{p.curso}</td>
                  <td className="py-2 pr-3 whitespace-nowrap">{p.valor ? `R$ ${Number(p.valor).toFixed(2).replace(".", ",")}` : "—"}</td>
                  <td className="py-2 pr-3">
                    <span className={`text-xs px-2 py-0.5 rounded-full ${p.status === "reembolsado" ? "bg-emerald-500/15 text-emerald-400" : "bg-amber-500/15 text-amber-300"}`}>{p.status}</span>
                    {p.detalhe && <p className="text-xs text-gray-500 mt-1 max-w-xs">{p.detalhe}</p>}
                  </td>
                  <td className="py-2">{p.status !== "reembolsado" && <button onClick={() => marcar(p.id)} className="text-xs font-semibold text-brand-orange">Marcar como devolvido</button>}</td>
                </tr>
              ))}
              {lista.length === 0 && <tr><td colSpan={6} className="py-6 text-center text-gray-500">Nenhum pedido de cancelamento.</td></tr>}
            </tbody>
          </table>
        </section>
      </main>
    </div>
  );
}
