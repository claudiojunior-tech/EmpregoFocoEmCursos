"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { useParams } from "next/navigation";
import { useSession } from "next-auth/react";
import Link from "next/link";
import { rastrear } from "@/lib/rastreio-cliente";
import { adicionarAoCarrinho, lerCarrinho } from "@/lib/carrinho-cliente";

type Forma = "pix" | "boleto" | "cartao";
interface Resultado {
  forma: Forma;
  valor: number;
  pix?: { codigo: string; qrCode: string; expiraEm: string | null };
  boleto?: { linha: string | null; vencimento: string | null; pdf: string | null };
  invoiceUrl?: string;
}

const OPCOES: { id: Forma; titulo: string; desc: string; icone: string }[] = [
  { id: "pix", titulo: "Pix", desc: "Aprovação na hora · copie o código e cole no app do banco", icone: "fa-brands fa-pix" },
  { id: "boleto", titulo: "Boleto", desc: "Copie o código de barras e pague no app do banco · compensa em até 3 dias úteis", icone: "fa-solid fa-barcode" },
  { id: "cartao", titulo: "Cartão de crédito", desc: "Pagamento em página segura do Asaas", icone: "fa-regular fa-credit-card" },
];

/** Copia o texto mesmo em navegadores antigos. */
async function copiarTexto(t: string) {
  try { await navigator.clipboard.writeText(t); return true; } catch {}
  const ta = document.createElement("textarea");
  ta.value = t; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0";
  document.body.appendChild(ta); ta.select();
  let ok = false; try { ok = document.execCommand("copy"); } catch {}
  document.body.removeChild(ta);
  return ok;
}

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
  const [forma, setForma] = useState<Forma>("pix");
  const [res, setRes] = useState<Resultado | null>(null);
  const [copiado, setCopiado] = useState(false);
  const [pago, setPago] = useState(false);
  const [perfil, setPerfil] = useState<{ nome?: string; email?: string; temCpf?: boolean; cpfMascarado?: string | null } | null>(null);
  const [trocarCpf, setTrocarCpf] = useState(false);
  const [noCarrinho, setNoCarrinho] = useState(0);

  useEffect(() => { setNoCarrinho(lerCarrinho().length); }, []);
  // Aluno logado: não pede de novo o que já está no cadastro
  useEffect(() => {
    if (status !== "authenticated") return;
    fetch("/api/aluno/perfil").then((r) => r.json()).then((p) => { setPerfil(p); if (p.telefone) setTel(p.telefone); }).catch(() => {});
  }, [status]);
  const pedirCpf = !perfil?.temCpf || trocarCpf;

  function irParaCarrinho() {
    adicionarAoCarrinho(slug);
    rastrear("AddToCart", { valor: curso ? Number(curso.price) : undefined, curso: curso?.title, slug });
    window.location.href = "/carrinho";
  }

  useEffect(() => {
    fetch(`/api/cursos/${slug}`).then(async (r) => {
      if (!r.ok) { setErro("Curso não encontrado."); return; }
      const c = await r.json();
      setCurso(c);
      rastrear("ViewContent", { valor: Number(c.price), curso: c.title, slug });
    });
  }, [slug]);

  async function pagar(e: React.FormEvent) {
    e.preventDefault();
    setErro(""); setEnviando(true); setCopiado(false);
    if (curso) rastrear("InitiateCheckout", { valor: Number(curso.price), curso: curso.title, slug, forma });
    const r = await fetch("/api/pagamentos/checkout", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ slug, cpf: pedirCpf ? cpf : undefined, telefone: tel, forma }),
    });
    const d = await r.json().catch(() => ({}));
    setEnviando(false);
    if (d.redirect) { window.location.href = d.redirect; return; }
    if (d.pedirCpf) setTrocarCpf(true);
    if (d.forma === "cartao" && d.invoiceUrl) { window.location.href = d.invoiceUrl; return; }
    if (d.pix || d.boleto) { setRes(d); setTimeout(() => document.getElementById("pagamento")?.scrollIntoView({ behavior: "smooth", block: "start" }), 50); return; }
    setErro(d.error || "Não foi possível gerar o pagamento. Tente novamente.");
  }

  // Enquanto o aluno paga, confere a confirmação (webhook) e libera o curso sozinho.
  const tick = useRef(0);
  useEffect(() => {
    if (!res || pago) return;
    const t = setInterval(async () => {
      tick.current++;
      if (tick.current % 6 === 0) fetch("/api/pagamentos/sincronizar", { method: "POST" }).catch(() => {});
      const r = await fetch(`/api/pagamentos/sincronizar?slug=${encodeURIComponent(slug)}`).then((x) => x.json()).catch(() => null);
      if (r?.pago) {
        setPago(true);
        if (r.pagamentoId) rastrear("Purchase", { valor: r.valor ?? undefined, curso: curso?.title, slug, forma: res?.forma }, r.pagamentoId);
        clearInterval(t);
        setTimeout(() => { window.location.href = r.courseId ? `/aluno/curso/${r.courseId}` : "/aluno"; }, 2500);
      }
    }, 5000);
    return () => clearInterval(t);
  }, [res, pago, slug]);

  async function copiar(t: string) {
    setErro("");
    const ok = await copiarTexto(t);
    setCopiado(ok);
    if (!ok) { // não deu para copiar sozinho: deixa o código selecionado para o aluno copiar
      const el = document.getElementById("codigo-pagamento") as HTMLTextAreaElement | null;
      el?.focus(); el?.select();
      setErro("Toque e segure no código acima e escolha Copiar.");
    }
    if (ok) setTimeout(() => setCopiado(false), 4000);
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

              {!res && (
                <button type="button" onClick={irParaCarrinho} className="mt-5 w-full border border-brand-orange/60 text-brand-amber hover:bg-brand-orange/10 font-semibold py-3 rounded-xl">
                  <i className="fa-solid fa-cart-plus mr-2"></i>Adicionar ao carrinho e escolher mais cursos
                  {noCarrinho > 0 && <span className="ml-2 text-xs text-gray-400">({noCarrinho} no carrinho)</span>}
                </button>
              )}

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

              {status === "authenticated" && res && (
                <div id="pagamento" className="mt-6 space-y-4 scroll-mt-4">
                  {pago ? (
                    <div className="rounded-2xl border border-emerald-500/40 bg-emerald-500/10 p-6 text-center">
                      <div className="text-4xl mb-2">🎉</div>
                      <p className="font-display text-lg font-bold text-white">Pagamento confirmado!</p>
                      <p className="text-sm text-gray-300 mt-1">Seu curso foi liberado. Abrindo a sua área do aluno…</p>
                    </div>
                  ) : res.pix ? (
                    <div className="rounded-2xl border border-emerald-500/40 bg-emerald-500/5 p-5">
                      <p className="font-display text-lg font-bold text-white">Pague com Pix copia e cola</p>
                      <ol className="mt-2 text-sm text-gray-300 space-y-1 list-decimal list-inside">
                        <li>Toque em <b className="text-white">Copiar código Pix</b>.</li>
                        <li>Abra o app do seu banco e entre em <b className="text-white">Pix → Pix Copia e Cola</b>.</li>
                        <li>Cole o código e confirme o pagamento de <b className="text-white">{brl(res.valor)}</b>.</li>
                      </ol>
                      <textarea id="codigo-pagamento" readOnly value={res.pix.codigo} rows={3} onFocus={(e) => e.currentTarget.select()} className="mt-4 w-full bg-brand-dark border border-brand-border rounded-xl px-3 py-2 text-xs text-gray-200 font-mono break-all resize-none" />
                      <button type="button" onClick={() => copiar(res.pix!.codigo)} className={`mt-2 w-full font-semibold py-3.5 rounded-xl text-white ${copiado ? "bg-emerald-700" : "bg-emerald-600 hover:bg-emerald-500"}`}>
                        {copiado ? "✓ Código copiado! Agora cole no app do banco" : "Copiar código Pix"}
                      </button>
                      <details className="mt-3 text-center">
                        <summary className="text-xs text-gray-400 cursor-pointer">Pagar pelo QR Code (de outro aparelho)</summary>
                        <img src={`data:image/png;base64,${res.pix.qrCode}`} alt="QR Code Pix" className="mx-auto mt-3 w-52 h-52 bg-white rounded-xl p-2" />
                      </details>
                    </div>
                  ) : res.boleto ? (
                    <div className="rounded-2xl border border-brand-border bg-brand-dark/40 p-5">
                      <p className="font-display text-lg font-bold text-white">Pague o boleto pelo app do banco</p>
                      <ol className="mt-2 text-sm text-gray-300 space-y-1 list-decimal list-inside">
                        <li>Toque em <b className="text-white">Copiar código de barras</b>.</li>
                        <li>No app do banco, entre em <b className="text-white">Pagar boleto → Digitar ou colar código</b>.</li>
                        <li>Cole o código e confirme o pagamento de <b className="text-white">{brl(res.valor)}</b>{res.boleto.vencimento ? ` até ${res.boleto.vencimento.split("-").reverse().join("/")}` : ""}.</li>
                      </ol>
                      {res.boleto.linha && (
                        <>
                          <textarea id="codigo-pagamento" readOnly value={res.boleto.linha} rows={2} onFocus={(e) => e.currentTarget.select()} className="mt-4 w-full bg-brand-dark border border-brand-border rounded-xl px-3 py-3 text-sm text-white font-mono tracking-wide break-all resize-none" />
                          <button type="button" onClick={() => copiar(res.boleto!.linha!)} className={`mt-2 w-full font-semibold py-3.5 rounded-xl text-white ${copiado ? "bg-emerald-700" : "bg-emerald-600 hover:bg-emerald-500"}`}>
                            {copiado ? "✓ Código copiado! Agora cole no app do banco" : "Copiar código de barras"}
                          </button>
                        </>
                      )}
                      {res.boleto.pdf && <a href={res.boleto.pdf} target="_blank" rel="noopener" className="mt-3 block text-center text-xs text-gray-400 underline">Prefere imprimir? Abrir o boleto em PDF</a>}
                      <p className="mt-3 text-xs text-gray-500">O boleto leva de 1 a 3 dias úteis para compensar. Assim que compensar, o curso é liberado automaticamente e você recebe o acesso na sua área do aluno.</p>
                    </div>
                  ) : null}
                  {erro && !pago && <div className="text-sm rounded-lg px-4 py-3 bg-amber-500/10 text-amber-300">{erro}</div>}
                  {!pago && (
                    <>
                      <div className="flex items-center justify-center gap-2 text-sm text-gray-300">
                        <span className="w-4 h-4 border-2 border-emerald-500/30 border-t-emerald-400 rounded-full animate-spin"></span>
                        {res.pix ? "Aguardando o pagamento… esta página atualiza sozinha." : "Aguardando a compensação do boleto."}
                      </div>
                      <button type="button" onClick={() => { setRes(null); setCopiado(false); setErro(""); }} className="w-full text-sm text-gray-400 hover:text-white">← Escolher outra forma de pagamento</button>
                    </>
                  )}
                </div>
              )}

              {status === "authenticated" && !res && (
                <form onSubmit={pagar} className="mt-6 space-y-4">
                  {perfil?.nome && (
                    <p className="text-xs text-gray-400 bg-brand-dark/50 rounded-lg px-3 py-2">Comprando como <b className="text-white">{perfil.nome}</b> · {perfil.email}</p>
                  )}
                  <div className="grid sm:grid-cols-2 gap-3">
                    {pedirCpf ? (
                    <div>
                      <label className="block text-sm text-gray-300 mb-1.5">CPF do aluno</label>
                      <input required inputMode="numeric" value={cpf} onChange={(e) => setCpf(mascaraCpf(e.target.value))} className={input} placeholder="000.000.000-00" />
                    </div>
                    ) : (
                    <div>
                      <span className="block text-sm text-gray-300 mb-1.5">CPF do aluno</span>
                      <p className="text-sm text-white py-3">{perfil?.cpfMascarado} <button type="button" onClick={() => setTrocarCpf(true)} className="ml-2 text-xs text-gray-400 underline">alterar</button></p>
                    </div>
                    )}
                    <div>
                      <label className="block text-sm text-gray-300 mb-1.5">WhatsApp <span className="text-gray-500">(opcional)</span></label>
                      <input inputMode="tel" value={tel} onChange={(e) => setTel(e.target.value.replace(/[^\d()\s+-]/g, "").slice(0, 20))} className={input} placeholder="(62) 9...." />
                    </div>
                  </div>
                  {pedirCpf && <label className="flex items-start gap-2 text-xs text-gray-400">
                    <input type="checkbox" required checked={aceite} onChange={(e) => setAceite(e.target.checked)} className="mt-0.5" />
                    <span>Li e concordo com a <a href="/politica-de-privacidade.html" target="_blank" className="underline">política de privacidade</a>. O CPF é usado apenas para emitir a cobrança e o certificado.</span>
                  </label>}
                  <fieldset>
                    <legend className="block text-sm text-gray-300 mb-2">Como você quer pagar?</legend>
                    <div className="space-y-2">
                      {OPCOES.map((o) => (
                        <label key={o.id} className={`flex items-center gap-3 rounded-xl border px-4 py-3 cursor-pointer transition ${forma === o.id ? "border-emerald-500 bg-emerald-500/10" : "border-brand-border hover:border-white/20"}`}>
                          <input type="radio" name="forma" value={o.id} checked={forma === o.id} onChange={() => setForma(o.id)} className="accent-emerald-500" />
                          <i className={`${o.icone} text-lg w-6 text-center ${forma === o.id ? "text-emerald-400" : "text-gray-400"}`}></i>
                          <span className="flex-1 min-w-0">
                            <span className="block text-sm font-semibold text-white">{o.titulo}{o.id === "pix" && <span className="ml-2 text-[10px] font-bold uppercase bg-emerald-500 text-white px-1.5 py-0.5 rounded">mais rápido</span>}</span>
                            <span className="block text-xs text-gray-400">{o.desc}</span>
                          </span>
                        </label>
                      ))}
                    </div>
                  </fieldset>
                  {erro && <div className="text-sm rounded-lg px-4 py-3 bg-red-500/10 text-red-400">{erro}</div>}
                  <button disabled={enviando} className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-semibold py-3.5 rounded-xl disabled:opacity-60">
                    {enviando ? "Gerando…" : forma === "pix" ? `Gerar Pix de ${brl(curso.price)}` : forma === "boleto" ? `Gerar boleto de ${brl(curso.price)}` : `Pagar ${brl(curso.price)} com cartão`}
                  </button>
                  <p className="text-[11px] text-gray-500 text-center">
                    O acesso à apostila e à avaliação final é liberado automaticamente assim que o pagamento for confirmado. Compra protegida com garantia de 7 dias.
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
