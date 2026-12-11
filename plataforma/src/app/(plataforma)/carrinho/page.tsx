"use client";

import { useEffect, useRef, useState } from "react";
import { useSession } from "next-auth/react";
import Link from "next/link";
import { rastrear } from "@/lib/rastreio-cliente";
import { lerCarrinho, salvarCarrinho, limparCarrinho } from "@/lib/carrinho-cliente";

type Forma = "pix" | "boleto" | "cartao";
interface Resultado {
  forma: Forma;
  valor: number;
  cobrancaId: string;
  cursos: string[];
  pix?: { codigo: string; qrCode: string; expiraEm: string | null };
  boleto?: { linha: string | null; vencimento: string | null; pdf: string | null };
  invoiceUrl?: string;
}
interface Curso { title: string; slug: string; hours: number; price: number; image: string | null; category: string }
interface Perfil { logado: boolean; nome?: string; email?: string; temCpf?: boolean; cpfMascarado?: string | null; telefone?: string }

const OPCOES: { id: Forma; titulo: string; desc: string; icone: string }[] = [
  { id: "pix", titulo: "Pix", desc: "Aprovação na hora · copie o código e cole no app do banco", icone: "fa-brands fa-pix" },
  { id: "boleto", titulo: "Boleto", desc: "Copie o código de barras e pague no app do banco · compensa em até 3 dias úteis", icone: "fa-solid fa-barcode" },
  { id: "cartao", titulo: "Cartão de crédito", desc: "Pagamento em página segura do Asaas", icone: "fa-regular fa-credit-card" },
];

const brl = (v: number) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const mascaraCpf = (v: string) =>
  v.replace(/\D/g, "").slice(0, 11).replace(/(\d{3})(\d)/, "$1.$2").replace(/(\d{3})(\d)/, "$1.$2").replace(/(\d{3})(\d{1,2})$/, "$1-$2");

async function copiarTexto(t: string) {
  try { await navigator.clipboard.writeText(t); return true; } catch {}
  const ta = document.createElement("textarea");
  ta.value = t; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0";
  document.body.appendChild(ta); ta.select();
  let ok = false; try { ok = document.execCommand("copy"); } catch {}
  document.body.removeChild(ta);
  return ok;
}

export default function CarrinhoPage() {
  const { status } = useSession();
  const [slugs, setSlugs] = useState<string[] | null>(null);
  const [cursos, setCursos] = useState<Curso[]>([]);
  const [jaTem, setJaTem] = useState<string[]>([]);
  const [perfil, setPerfil] = useState<Perfil | null>(null);
  const [cpf, setCpf] = useState("");
  const [trocarCpf, setTrocarCpf] = useState(false);
  const [tel, setTel] = useState("");
  const [aceite, setAceite] = useState(false);
  const [forma, setForma] = useState<Forma>("pix");
  const [enviando, setEnviando] = useState(false);
  const [erro, setErro] = useState("");
  const [res, setRes] = useState<Resultado | null>(null);
  const [copiado, setCopiado] = useState(false);
  const [pago, setPago] = useState(false);

  // Carrinho salvo neste navegador
  useEffect(() => { setSlugs(lerCarrinho()); }, []);

  useEffect(() => {
    if (!slugs) return;
    Promise.all(slugs.map((s) => fetch(`/api/cursos/${s}`).then((r) => (r.ok ? r.json() : null)).catch(() => null)))
      .then((lista) => {
        const ok = lista.filter(Boolean) as Curso[];
        setCursos(ok);
        if (ok.length !== slugs.length) salvarCarrinho(ok.map((c) => c.slug)); // tira cursos que não existem mais
      });
  }, [slugs]);

  // Aluno logado: dados já salvos e cursos que ele já tem
  useEffect(() => {
    if (status !== "authenticated") return;
    fetch("/api/aluno/perfil").then((r) => r.json()).then((p: Perfil) => { setPerfil(p); if (p.telefone) setTel(p.telefone); }).catch(() => {});
    fetch("/api/aluno/enrollments").then((r) => (r.ok ? r.json() : [])).then((l: { status: string; course: { slug: string } }[]) => {
      setJaTem(l.filter((e) => e.status === "ATIVO" || e.status === "CONCLUIDO").map((e) => e.course.slug));
    }).catch(() => {});
  }, [status]);

  const aPagar = cursos.filter((c) => !jaTem.includes(c.slug));
  const total = aPagar.reduce((s, c) => s + Number(c.price), 0);

  function remover(slug: string) {
    const novo = (slugs || []).filter((s) => s !== slug);
    salvarCarrinho(novo);
    setSlugs(novo);
    setCursos((cs) => cs.filter((c) => c.slug !== slug));
  }

  async function pagar(e: React.FormEvent) {
    e.preventDefault();
    setErro(""); setEnviando(true); setCopiado(false);
    rastrear("InitiateCheckout", { valor: total, curso: aPagar.map((c) => c.title).join(", "), slug: "carrinho", forma });
    const usarSalvo = perfil?.temCpf && !trocarCpf;
    const r = await fetch("/api/pagamentos/carrinho", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ slugs: aPagar.map((c) => c.slug), cpf: usarSalvo ? undefined : cpf, telefone: tel, forma }),
    });
    const d = await r.json().catch(() => ({}));
    setEnviando(false);
    if (d.jaMatriculado) { limparCarrinho(); window.location.href = "/aluno"; return; }
    if (d.pedirCpf) { setTrocarCpf(true); }
    if (d.forma === "cartao" && d.invoiceUrl) { window.location.href = d.invoiceUrl; return; }
    if (d.pix || d.boleto) { setRes(d); setTimeout(() => document.getElementById("pagamento")?.scrollIntoView({ behavior: "smooth", block: "start" }), 50); return; }
    setErro(d.error || "Não foi possível gerar o pagamento. Tente novamente.");
  }

  // Enquanto o aluno paga, confere a confirmação e libera os cursos sozinho.
  const tick = useRef(0);
  useEffect(() => {
    if (!res || pago) return;
    const t = setInterval(async () => {
      tick.current++;
      const r = await fetch(`/api/pagamentos/carrinho?cobranca=${encodeURIComponent(res.cobrancaId)}`).then((x) => x.json()).catch(() => null);
      if (r?.pago) {
        setPago(true);
        clearInterval(t);
        for (const c of r.cursos as { pagamentoId: string; valor: number; titulo: string; slug: string }[]) {
          rastrear("Purchase", { valor: c.valor, curso: c.titulo, slug: c.slug, forma: res.forma }, c.pagamentoId);
        }
        limparCarrinho();
        setTimeout(() => { window.location.href = "/aluno"; }, 2500);
      }
    }, 5000);
    return () => clearInterval(t);
  }, [res, pago]);

  async function copiar(t: string) {
    setErro("");
    const ok = await copiarTexto(t);
    setCopiado(ok);
    if (!ok) {
      const el = document.getElementById("codigo-pagamento") as HTMLTextAreaElement | null;
      el?.focus(); el?.select();
      setErro("Toque e segure no código acima e escolha Copiar.");
    }
    if (ok) setTimeout(() => setCopiado(false), 4000);
  }

  const volta = encodeURIComponent("/carrinho");
  const input = "w-full bg-brand-dark border border-brand-border focus:border-brand-orange rounded-xl px-4 py-3 text-sm text-white outline-none";
  const pedirCpf = !perfil?.temCpf || trocarCpf;

  return (
    <div className="min-h-screen px-4 py-10">
      <div className="max-w-4xl mx-auto">
        <Link href="/#cursos" className="text-sm text-gray-400 hover:text-white">← Continuar escolhendo cursos</Link>
        <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-white mt-4">Seu carrinho</h1>

        {slugs === null ? <p className="text-gray-300 mt-10 text-center">Carregando…</p> : !slugs.length && !res ? (
          <div className="mt-8 bg-brand-card border border-brand-border rounded-2xl p-8 text-center">
            <p className="text-gray-300">Seu carrinho está vazio.</p>
            <Link href="/#cursos" className="inline-block mt-4 bg-gradient-brand text-white font-semibold px-6 py-3 rounded-xl">Ver cursos</Link>
          </div>
        ) : (
          <div className="mt-6 grid md:grid-cols-[1fr_380px] gap-6 items-start">
            <div className="bg-brand-card border border-brand-border rounded-2xl divide-y divide-brand-border">
              {cursos.map((c) => (
                <div key={c.slug} className="flex gap-4 p-4 items-center">
                  {c.image && <img src={c.image} alt="" className="w-16 h-20 rounded-lg object-cover object-top flex-shrink-0" />}
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-brand-amber font-semibold uppercase tracking-wider">{c.category}</p>
                    <p className="text-white font-semibold">{c.title}</p>
                    <p className="text-xs text-gray-400">{c.hours} horas · certificado incluso</p>
                    {jaTem.includes(c.slug) && <p className="text-xs text-emerald-400 mt-1">Você já tem este curso — não será cobrado.</p>}
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className={`font-semibold ${jaTem.includes(c.slug) ? "text-gray-500 line-through" : "text-white"}`}>{brl(Number(c.price))}</p>
                    {!res && <button type="button" onClick={() => remover(c.slug)} className="text-xs text-gray-400 hover:text-red-400 mt-1">Remover</button>}
                  </div>
                </div>
              ))}
              {!cursos.length && slugs.length > 0 && <p className="p-6 text-gray-400 text-sm">Carregando cursos…</p>}
            </div>

            <div className="bg-brand-card border border-brand-border rounded-2xl p-5 sm:p-6 md:sticky md:top-4">
              <div className="flex items-baseline justify-between">
                <span className="text-gray-300">{aPagar.length} {aPagar.length === 1 ? "curso" : "cursos"}</span>
                <span className="font-display text-2xl font-extrabold text-white">{brl(total)}</span>
              </div>
              <p className="text-xs text-gray-400 mt-1">Um único pagamento para todos os cursos · garantia de 7 dias</p>

              {status === "loading" && <p className="mt-5 text-gray-400 text-sm">Carregando…</p>}

              {status === "unauthenticated" && (
                <div className="mt-5 space-y-3">
                  <p className="text-sm text-gray-300">Para finalizar, entre na sua conta ou crie uma (leva 1 minuto). Seu carrinho fica salvo.</p>
                  <Link href={`/login?callbackUrl=${volta}`} className="block bg-gradient-brand text-white font-semibold py-3 rounded-xl text-center">Entrar e finalizar</Link>
                  <Link href={`/cadastro?next=${volta}`} className="block border border-brand-border text-gray-200 font-semibold py-3 rounded-xl text-center hover:text-white">Criar conta</Link>
                </div>
              )}

              {status === "authenticated" && perfil?.nome && !res && (
                <p className="mt-4 text-xs text-gray-400 bg-brand-dark/50 rounded-lg px-3 py-2">
                  Comprando como <b className="text-white">{perfil.nome}</b> · {perfil.email}
                </p>
              )}

              {status === "authenticated" && res && (
                <div id="pagamento" className="mt-5 space-y-4 scroll-mt-4">
                  {pago ? (
                    <div className="rounded-2xl border border-emerald-500/40 bg-emerald-500/10 p-6 text-center">
                      <div className="text-4xl mb-2">🎉</div>
                      <p className="font-display text-lg font-bold text-white">Pagamento confirmado!</p>
                      <p className="text-sm text-gray-300 mt-1">Seus cursos foram liberados. Abrindo a sua área do aluno…</p>
                    </div>
                  ) : res.pix ? (
                    <div className="rounded-2xl border border-emerald-500/40 bg-emerald-500/5 p-4">
                      <p className="font-display text-lg font-bold text-white">Pague com Pix copia e cola</p>
                      <ol className="mt-2 text-sm text-gray-300 space-y-1 list-decimal list-inside">
                        <li>Toque em <b className="text-white">Copiar código Pix</b>.</li>
                        <li>No app do banco, entre em <b className="text-white">Pix → Pix Copia e Cola</b>.</li>
                        <li>Cole e confirme o pagamento de <b className="text-white">{brl(res.valor)}</b>.</li>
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
                    <div className="rounded-2xl border border-brand-border bg-brand-dark/40 p-4">
                      <p className="font-display text-lg font-bold text-white">Pague o boleto pelo app do banco</p>
                      <p className="mt-2 text-sm text-gray-300">Valor: <b className="text-white">{brl(res.valor)}</b>{res.boleto.vencimento ? ` · vence em ${res.boleto.vencimento.split("-").reverse().join("/")}` : ""}</p>
                      {res.boleto.linha && (
                        <>
                          <textarea id="codigo-pagamento" readOnly value={res.boleto.linha} rows={2} onFocus={(e) => e.currentTarget.select()} className="mt-3 w-full bg-brand-dark border border-brand-border rounded-xl px-3 py-3 text-sm text-white font-mono break-all resize-none" />
                          <button type="button" onClick={() => copiar(res.boleto!.linha!)} className={`mt-2 w-full font-semibold py-3.5 rounded-xl text-white ${copiado ? "bg-emerald-700" : "bg-emerald-600 hover:bg-emerald-500"}`}>
                            {copiado ? "✓ Código copiado!" : "Copiar código de barras"}
                          </button>
                        </>
                      )}
                      {res.boleto.pdf && <a href={res.boleto.pdf} target="_blank" rel="noopener" className="mt-3 block text-center text-xs text-gray-400 underline">Abrir o boleto em PDF</a>}
                      <p className="mt-3 text-xs text-gray-500">Assim que o boleto compensar (1 a 3 dias úteis), todos os cursos são liberados automaticamente na sua área do aluno.</p>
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

              {status === "authenticated" && !res && aPagar.length > 0 && (
                <form onSubmit={pagar} className="mt-4 space-y-4">
                  {pedirCpf ? (
                    <div>
                      <label className="block text-sm text-gray-300 mb-1.5">CPF do aluno</label>
                      <input required inputMode="numeric" value={cpf} onChange={(e) => setCpf(mascaraCpf(e.target.value))} className={input} placeholder="000.000.000-00" />
                    </div>
                  ) : (
                    <p className="text-sm text-gray-300">CPF: <b className="text-white">{perfil?.cpfMascarado}</b> <button type="button" onClick={() => setTrocarCpf(true)} className="ml-2 text-xs text-gray-400 underline">alterar</button></p>
                  )}
                  <div>
                    <label className="block text-sm text-gray-300 mb-1.5">WhatsApp <span className="text-gray-500">(opcional)</span></label>
                    <input inputMode="tel" value={tel} onChange={(e) => setTel(e.target.value.replace(/[^\d()\s+-]/g, "").slice(0, 20))} className={input} placeholder="(62) 9...." />
                  </div>
                  {pedirCpf && (
                    <label className="flex items-start gap-2 text-xs text-gray-400">
                      <input type="checkbox" required checked={aceite} onChange={(e) => setAceite(e.target.checked)} className="mt-0.5" />
                      <span>Li e concordo com a <a href="/politica-de-privacidade.html" target="_blank" className="underline">política de privacidade</a>. O CPF é usado apenas para emitir a cobrança e o certificado.</span>
                    </label>
                  )}
                  <fieldset>
                    <legend className="block text-sm text-gray-300 mb-2">Como você quer pagar?</legend>
                    <div className="space-y-2">
                      {OPCOES.map((o) => (
                        <label key={o.id} className={`flex items-center gap-3 rounded-xl border px-3 py-2.5 cursor-pointer transition ${forma === o.id ? "border-emerald-500 bg-emerald-500/10" : "border-brand-border hover:border-white/20"}`}>
                          <input type="radio" name="forma" value={o.id} checked={forma === o.id} onChange={() => setForma(o.id)} className="accent-emerald-500" />
                          <i className={`${o.icone} text-lg w-6 text-center ${forma === o.id ? "text-emerald-400" : "text-gray-400"}`}></i>
                          <span className="flex-1 min-w-0">
                            <span className="block text-sm font-semibold text-white">{o.titulo}</span>
                            <span className="block text-[11px] text-gray-400">{o.desc}</span>
                          </span>
                        </label>
                      ))}
                    </div>
                  </fieldset>
                  {erro && <div className="text-sm rounded-lg px-4 py-3 bg-red-500/10 text-red-400">{erro}</div>}
                  <button disabled={enviando} className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-semibold py-3.5 rounded-xl disabled:opacity-60">
                    {enviando ? "Gerando…" : forma === "pix" ? `Gerar Pix de ${brl(total)}` : forma === "boleto" ? `Gerar boleto de ${brl(total)}` : `Pagar ${brl(total)} com cartão`}
                  </button>
                  <p className="text-[11px] text-gray-500 text-center">Todos os cursos são liberados automaticamente assim que o pagamento for confirmado.</p>
                </form>
              )}
              {status === "authenticated" && !res && cursos.length > 0 && !aPagar.length && (
                <Link href="/aluno" className="mt-5 block bg-gradient-brand text-white font-semibold py-3 rounded-xl text-center">Você já tem todos — ir para a área do aluno</Link>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
