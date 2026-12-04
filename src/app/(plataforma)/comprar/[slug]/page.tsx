"use client";

import { Suspense, useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { useSession } from "next-auth/react";
import Link from "next/link";

interface Curso { title: string; slug: string; hours: number; price: number; image: string | null; description: string; category: string }

const brl = (v: number) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const mascaraCpf = (v: string) =>
  v.replace(/\D/g, "").slice(0, 11).replace(/(\d{3})(\d)/, "$1.$2").replace(/(\d{3})(\d)/, "$1.$2").replace(/(\d{3})(\d{1,2})$/, "$1-$2");

function Comprar() {
  const { slug } = useParams<{ slug: string }>();
  const { status } = useSession();
  const [curso, setCurso] = useState<Curso | null>(null);
  const [erro, setErro] = useState("");
  const [cpf, setCpf] = useState("");
  const [tel, setTel] = useState("");
  const [aceite, setAceite] = useState(false);
  const [enviando, setEnviando] = useState(false);

  useEffect(() => {
    fetch(`/api/cursos/${slug}`).then(async (r) => (r.ok ? setCurso(await r.json()) : setErro("Curso não encontrado.")));
  }, [slug]);

  async function pagar(e: React.FormEvent) {
    e.preventDefault();
    setErro(""); setEnviando(true);
    const r = await fetch("/api/pagamentos/checkout", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ slug, cpf, telefone: tel }),
    });
    const d = await r.json().catch(() => ({}));
    if (d.invoiceUrl) { window.location.href = d.invoiceUrl; return; }
    if (d.redirect) { window.location.href = d.redirect; return; }
    setErro(d.error || "Não foi possível gerar o pagamento. Tente novamente.");
    setEnviando(false);
  }

  const voltaParaCa = encodeURIComponent(`/comprar/${slug}`);
  const input = "w-full bg-brand-dark border border-brand-border focus:border-brand-orange rounded-xl px-4 py-3 text-sm text-white outline-none";

  return (
    <div className="min-h-screen px-4 py-10">
      <div className="max-w-4xl mx-auto">
        <Link href="/" className="text-sm text-gray-400 hover:text-white">← Voltar ao catálogo</Link>
        {!curso && !erro && <p className="text-gray-300 mt-10 text-center">Carregando…</p>}
        {erro && !curso && <p className="text-red-400 mt-10 text-center">{erro}</p>}
        {curso && (
          <div className="mt-6 grid md:grid-cols-[320px_1fr] gap-6">
            <div className="bg-brand-card border border-brand-border rounded-2xl overflow-hidden self-start">
              {curso.image && <img src={curso.image} alt={`Capa do curso de ${curso.title}`} className="w-full aspect-[4/5] object-cover object-top" />}
            </div>
            <div className="bg-brand-card border border-brand-border rounded-2xl p-6 sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-wider text-brand-amber">{curso.category}</p>
              <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-white mt-1">{curso.title}</h1>
              <p className="text-gray-400 text-sm mt-2">{curso.description}</p>
              <ul className="mt-4 text-sm text-gray-300 space-y-1">
                <li>✓ {curso.hours} horas · 100% on-line e autoinstrucional</li>
                <li>✓ Apostila completa liberada logo após a confirmação do pagamento</li>
                <li>✓ Avaliação final e certificado de conclusão inclusos</li>
              </ul>
              <div className="mt-5 flex items-baseline gap-3 border-t border-brand-border pt-5">
                <span className="font-display text-3xl font-extrabold text-white">{brl(curso.price)}</span>
                <span className="text-sm text-gray-400">pagamento único · Pix, cartão ou boleto · garantia de 7 dias</span>
              </div>

              {status === "loading" && <p className="mt-6 text-gray-400 text-sm">Carregando…</p>}

              {status === "unauthenticated" && (
                <div className="mt-6 space-y-3">
                  <p className="text-sm text-gray-300">Para comprar, crie sua conta de aluno (leva 1 minuto) ou entre na sua conta.</p>
                  <div className="grid sm:grid-cols-2 gap-3">
                    <Link href={`/cadastro?next=${voltaParaCa}`} className="bg-gradient-brand text-white font-semibold py-3 rounded-xl text-center">Criar conta e comprar</Link>
                    <Link href={`/login?callbackUrl=${voltaParaCa}`} className="border border-brand-border text-gray-200 font-semibold py-3 rounded-xl text-center hover:text-white">Já tenho conta</Link>
                  </div>
                </div>
              )}

              {status === "authenticated" && (
                <form onSubmit={pagar} className="mt-6 space-y-4">
                  <div className="grid sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-sm text-gray-300 mb-1.5">CPF do aluno</label>
                      <input required inputMode="numeric" value={cpf} onChange={(e) => setCpf(mascaraCpf(e.target.value))} className={input} placeholder="000.000.000-00" />
                    </div>
                    <div>
                      <label className="block text-sm text-gray-300 mb-1.5">WhatsApp <span className="text-gray-500">(opcional)</span></label>
                      <input inputMode="tel" value={tel} onChange={(e) => setTel(e.target.value.replace(/[^\d()\s+-]/g, "").slice(0, 20))} className={input} placeholder="(62) 9...." />
                    </div>
                  </div>
                  <label className="flex items-start gap-2 text-xs text-gray-400">
                    <input type="checkbox" required checked={aceite} onChange={(e) => setAceite(e.target.checked)} className="mt-0.5" />
                    <span>Li e concordo com a <a href="/politica-de-privacidade.html" target="_blank" className="underline">política de privacidade</a>. O CPF é usado apenas para emitir a cobrança e o certificado.</span>
                  </label>
                  {erro && <div className="text-sm rounded-lg px-4 py-3 bg-red-500/10 text-red-400">{erro}</div>}
                  <button disabled={enviando} className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-semibold py-3.5 rounded-xl disabled:opacity-60">
                    {enviando ? "Gerando pagamento…" : `Pagar ${brl(curso.price)} com segurança`}
                  </button>
                  <p className="text-[11px] text-gray-500 text-center">
                    Você será levado à página segura do Asaas para pagar com Pix, cartão ou boleto. O acesso à apostila e à avaliação final é liberado automaticamente assim que o pagamento for confirmado. Garantia de 7 dias: se não gostar, cancele pela área do aluno e receba 100% de volta.
                  </p>
                </form>
              )}

              <a href={`https://wa.me/5562992896710?text=${encodeURIComponent(`Olá! Tenho uma dúvida sobre o curso de ${curso.title}.`)}`} target="_blank" rel="noopener" className="mt-5 block text-center text-sm text-gray-400 hover:text-white">
                Dúvidas? Fale com a gente no WhatsApp
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function Page() {
  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <Comprar />
    </Suspense>
  );
}
