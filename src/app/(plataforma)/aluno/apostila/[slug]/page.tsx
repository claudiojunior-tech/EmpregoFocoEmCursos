"use client";

import { Suspense, useCallback, useEffect, useRef, useState } from "react";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { unidadesDoCurso, type UnidadeEstudo } from "@/lib/unidades-curso";

// ─────────────────────────────────────────────────────────────────────────────
// LEITOR DE APOSTILA COM CONTROLE DE ESTUDO
// Regras para o tempo contar (rolar a página sem ler NÃO conta):
//  1. A página precisa ocupar a maior parte da área de leitura;
//  2. Ela precisa ficar parada na tela por pelo menos 3 s (rolagem rápida zera a contagem);
//  3. A aba precisa estar visível e a janela em foco;
//  4. Precisa haver interação recente (mouse, teclado, toque ou rolagem) — após 60 s
//     sem nenhuma interação, a leitura é pausada.
// O servidor ainda limita o crédito ao tempo real decorrido entre os envios.
// ─────────────────────────────────────────────────────────────────────────────

const ESTABILIDADE_S = 3;
const OCIOSO_S = 60;
const ENVIO_S = 10;

interface PaginaInfo { page: number; seconds: number; min: number; done: boolean }
interface Dados {
  curso: { title: string; hours: number; id: string };
  totalPaginas: number;
  paginasConcluidas: number;
  percentual: number;
  minutosRestantes: number;
  paginas: PaginaInfo[];
}

type PdfDoc = {
  numPages: number;
  getPage: (n: number) => Promise<{
    getViewport: (o: { scale: number }) => { width: number; height: number };
    render: (o: { canvasContext: CanvasRenderingContext2D; viewport: unknown }) => { promise: Promise<void> };
  }>;
};

function LeitorApostila() {
  const { slug } = useParams<{ slug: string }>();
  const router = useRouter();
  const busca = useSearchParams();
  const [menuAberto, setMenuAberto] = useState(false);
  const [dados, setDados] = useState<Dados | null>(null);
  const [erro, setErro] = useState("");
  const [numPages, setNumPages] = useState(0);
  const [ratio, setRatio] = useState(1.414);
  const [atual, setAtual] = useState(1);
  const [estado, setEstado] = useState<"lendo" | "aguardando" | "pausado" | "oculto">("aguardando");
  const [segPagina, setSegPagina] = useState<Record<number, number>>({});

  const unidades: UnidadeEstudo[] = numPages ? unidadesDoCurso(slug, numPages) : [];
  const idxUnidade = Math.min(Math.max(Number(busca.get("u") ?? 0) || 0, 0), Math.max(unidades.length - 1, 0));
  const unidade = unidades[idxUnidade];
  const paginasDaUnidade = unidade ? Array.from({ length: unidade.ate - unidade.de + 1 }, (_, i) => unidade.de + i) : [];

  const docRef = useRef<PdfDoc | null>(null);
  const renderizadas = useRef<Set<number>>(new Set());
  const visibilidade = useRef<Map<number, number>>(new Map());
  const paginaAtual = useRef(1);
  const desdeQuando = useRef(Date.now());
  const ultimaInteracao = useRef(Date.now());
  const pendente = useRef<Map<number, number>>(new Map());
  const minimos = useRef<Map<number, number>>(new Map());

  // Carrega progresso + PDF
  useEffect(() => {
    let cancel = false;
    (async () => {
      const r = await fetch(`/api/aluno/progresso/${slug}`);
      if (!r.ok) { setErro((await r.json().catch(() => ({}))).error || "Sem acesso a esta apostila."); return; }
      const d: Dados = await r.json();
      if (cancel) return;
      setDados(d);
      d.paginas.forEach((p) => minimos.current.set(p.page, p.min));
      setSegPagina(Object.fromEntries(d.paginas.map((p) => [p.page, p.seconds])));
      try {
        const pdfjs = await import("pdfjs-dist");
        pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";
        const doc = (await pdfjs.getDocument({ url: `/api/aluno/apostila/${slug}`, disableRange: true, withCredentials: true }).promise) as unknown as PdfDoc;
        if (cancel) return;
        docRef.current = doc;
        const p1 = await doc.getPage(1);
        const v = p1.getViewport({ scale: 1 });
        setRatio(v.height / v.width);
        setNumPages(doc.numPages);
      } catch {
        setErro("Não foi possível abrir a apostila. Atualize a página e tente novamente.");
      }
    })();
    return () => { cancel = true; };
  }, [slug]);

  const renderizar = useCallback(async (n: number, canvas: HTMLCanvasElement) => {
    const doc = docRef.current;
    if (!doc || renderizadas.current.has(n)) return;
    renderizadas.current.add(n);
    const page = await doc.getPage(n);
    const largura = canvas.parentElement?.clientWidth || 800;
    const base = page.getViewport({ scale: 1 });
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const viewport = page.getViewport({ scale: (largura / base.width) * dpr });
    canvas.width = viewport.width;
    canvas.height = viewport.height;
    const ctx = canvas.getContext("2d");
    if (ctx) await page.render({ canvasContext: ctx, viewport }).promise;
  }, []);

  // Observadores: renderização preguiçosa e qual página está sendo lida
  useEffect(() => {
    if (!numPages) return;
    const lazy = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          const n = Number((e.target as HTMLElement).dataset.page);
          renderizar(n, e.target.querySelector("canvas") as HTMLCanvasElement);
        }
      });
    }, { rootMargin: "1200px 0px" });
    const leitura = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        const n = Number((e.target as HTMLElement).dataset.page);
        // fração da ÁREA DE LEITURA (altura da janela) ocupada pela página
        const ocupacao = e.intersectionRect.height / window.innerHeight;
        visibilidade.current.set(n, e.isIntersecting ? ocupacao : 0);
      });
      let melhor = paginaAtual.current, maior = 0;
      visibilidade.current.forEach((v, n) => { if (v > maior) { maior = v; melhor = n; } });
      if (maior >= 0.55 && melhor !== paginaAtual.current) {
        paginaAtual.current = melhor;
        desdeQuando.current = Date.now();
        setAtual(melhor);
      } else if (maior < 0.55) {
        desdeQuando.current = Date.now(); // nenhuma página dominando a tela (rolando)
      }
    }, { threshold: Array.from({ length: 21 }, (_, i) => i / 20) });
    document.querySelectorAll("[data-page]").forEach((el) => { lazy.observe(el); leitura.observe(el); });
    return () => { lazy.disconnect(); leitura.disconnect(); };
  }, [numPages, renderizar, idxUnidade]);

  // Ao trocar de unidade: volta ao topo e reinicia a contagem
  useEffect(() => {
    renderizadas.current = new Set();
    visibilidade.current = new Map();
    desdeQuando.current = Date.now();
    if (unidade) { paginaAtual.current = unidade.de; setAtual(unidade.de); }
    window.scrollTo({ top: 0 });
    setMenuAberto(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [idxUnidade, numPages]);

  const irPara = (i: number) => {
    enviar();
    router.push(`/aluno/apostila/${slug}?u=${i}`);
  };

  // Interação do aluno
  useEffect(() => {
    const marcar = () => { ultimaInteracao.current = Date.now(); };
    const evs = ["mousemove", "keydown", "wheel", "touchstart", "touchmove", "scroll", "click"];
    evs.forEach((e) => window.addEventListener(e, marcar, { passive: true }));
    return () => evs.forEach((e) => window.removeEventListener(e, marcar));
  }, []);

  const enviar = useCallback(async (beacon = false) => {
    if (pendente.current.size === 0) return;
    const itens = [...pendente.current.entries()].map(([page, seconds]) => ({ page, seconds }));
    pendente.current.clear();
    const body = JSON.stringify({ itens });
    if (beacon && navigator.sendBeacon) {
      navigator.sendBeacon(`/api/aluno/progresso/${slug}`, new Blob([body], { type: "text/plain" }));
      return;
    }
    const r = await fetch(`/api/aluno/progresso/${slug}`, { method: "POST", body, keepalive: true }).catch(() => null);
    if (r?.ok) {
      const d = await r.json();
      setDados((old) => (old ? { ...old, percentual: d.percentual, paginasConcluidas: d.paginasConcluidas, minutosRestantes: d.minutosRestantes } : old));
    }
  }, [slug]);

  // Relógio de leitura (1 s) + envio periódico
  useEffect(() => {
    if (!numPages) return;
    let contador = 0;
    const t = setInterval(() => {
      const agora = Date.now();
      const visivel = document.visibilityState === "visible" && document.hasFocus();
      const ativo = agora - ultimaInteracao.current < OCIOSO_S * 1000;
      const estavel = agora - desdeQuando.current >= ESTABILIDADE_S * 1000;
      const dominante = (visibilidade.current.get(paginaAtual.current) ?? 0) >= 0.55;
      if (!visivel) setEstado("oculto");
      else if (!ativo) setEstado("pausado");
      else if (!estavel || !dominante) setEstado("aguardando");
      else {
        setEstado("lendo");
        const n = paginaAtual.current;
        pendente.current.set(n, (pendente.current.get(n) ?? 0) + 1);
        setSegPagina((s) => ({ ...s, [n]: (s[n] ?? 0) + 1 }));
      }
      if (++contador % ENVIO_S === 0) enviar();
    }, 1000);
    const sair = () => { if (document.visibilityState === "hidden") enviar(true); };
    document.addEventListener("visibilitychange", sair);
    window.addEventListener("pagehide", () => enviar(true));
    return () => { clearInterval(t); document.removeEventListener("visibilitychange", sair); enviar(true); };
  }, [numPages, enviar]);

  if (erro) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 text-center">
        <div>
          <p className="text-white font-semibold">{erro}</p>
          <Link href="/aluno" className="inline-block mt-4 text-brand-orange">← Voltar aos meus cursos</Link>
        </div>
      </div>
    );
  }

  const minAtual = minimos.current.get(atual) ?? 0;
  const segAtual = Math.min(segPagina[atual] ?? 0, minAtual || Infinity);
  const paginaOk = minAtual > 0 && (segPagina[atual] ?? 0) >= minAtual;
  const pct = dados?.percentual ?? 0;
  const semMapa = dados && dados.totalPaginas === 0;
  const lida = (n: number) => (minimos.current.get(n) ?? 0) > 0 && (segPagina[n] ?? 0) >= (minimos.current.get(n) ?? 0);
  const progressoUnidade = (u: UnidadeEstudo) => {
    let feitas = 0;
    for (let n = u.de; n <= u.ate; n++) if (lida(n)) feitas++;
    return { feitas, total: u.ate - u.de + 1 };
  };
  const unidadesConcluidas = unidades.filter((u) => { const p = progressoUnidade(u); return p.feitas === p.total; }).length;
  const ultima = idxUnidade === unidades.length - 1;
  const cursoUrl = dados ? `/aluno/curso/${dados.curso.id}` : "/aluno";

  const statusTxt = paginaOk
    ? "✓ Página concluída"
    : estado === "lendo" ? `Lendo… ${segAtual}s de ${minAtual}s`
    : estado === "pausado" ? "⏸ Leitura pausada — mova o mouse ou toque na tela para continuar"
    : estado === "oculto" ? "⏸ Leitura pausada (janela fora de foco)"
    : "Posicione a página na tela para começar a contar";

  const ListaUnidades = (
    <nav className="space-y-1.5">
      {unidades.map((u, i) => {
        const p = progressoUnidade(u);
        const ok = p.feitas === p.total;
        const ativa = i === idxUnidade;
        return (
          <button
            key={i}
            onClick={() => irPara(i)}
            className={`w-full text-left rounded-xl px-3 py-2.5 border transition ${ativa ? "bg-brand-orange/10 border-brand-orange/50" : "bg-brand-card border-brand-border hover:border-white/20"}`}
          >
            <div className="flex items-start gap-2.5">
              <span className={`mt-0.5 w-6 h-6 shrink-0 rounded-full flex items-center justify-center text-[11px] font-bold ${ok ? "bg-emerald-600 text-white" : ativa ? "bg-brand-orange text-white" : "bg-white/10 text-gray-300"}`}>
                {ok ? "✓" : i + 1}
              </span>
              <span className="min-w-0 flex-1">
                <span className={`block text-[13px] leading-snug ${ativa ? "text-white font-semibold" : "text-gray-200"}`}>{u.titulo}</span>
                <span className="block text-[11px] text-gray-500 mt-0.5">{p.feitas} de {p.total} páginas{u.horas ? ` · ${u.horas}` : ""}</span>
              </span>
            </div>
          </button>
        );
      })}
      <Link href={`${cursoUrl}?aba=avaliacao`} className="block rounded-xl px-3 py-2.5 border border-emerald-500/30 bg-emerald-500/5 hover:bg-emerald-500/10">
        <div className="flex items-center gap-2.5">
          <span className="w-6 h-6 rounded-full bg-emerald-600/80 text-white flex items-center justify-center text-[12px]">📝</span>
          <span className="text-[13px] text-emerald-300 font-semibold">Avaliação final</span>
        </div>
      </Link>
      <Link href={`${cursoUrl}?aba=avaliacao`} className="block rounded-xl px-3 py-2.5 border border-brand-border bg-brand-card hover:border-white/20">
        <div className="flex items-center gap-2.5">
          <span className="w-6 h-6 rounded-full bg-white/10 text-white flex items-center justify-center text-[12px]">🎓</span>
          <span className="text-[13px] text-gray-200">Certificado</span>
        </div>
      </Link>
    </nav>
  );

  return (
    <div className="min-h-screen bg-[#1d2027]">
      <header className="sticky top-0 z-40 bg-brand-dark/95 backdrop-blur border-b border-brand-border">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-3">
          <Link href={cursoUrl} className="text-gray-400 hover:text-white text-sm shrink-0">← Curso</Link>
          <button onClick={() => setMenuAberto((v) => !v)} className="lg:hidden shrink-0 text-xs font-semibold text-white border border-brand-border rounded-lg px-2.5 py-1.5">☰ Unidades</button>
          <div className="min-w-0 flex-1">
            <p className="text-[11px] text-gray-400 truncate">{dados?.curso.title ?? "Apostila"} · Unidade {unidades.length ? idxUnidade + 1 : "…"} de {unidades.length || "…"}</p>
            <p className="text-white font-semibold text-sm truncate">{unidade?.titulo ?? "Carregando…"}</p>
          </div>
          <div className="hidden sm:block w-56 shrink-0">
            <div className="flex justify-between text-[11px] text-gray-300 mb-1"><span>{unidadesConcluidas}/{unidades.length} unidades</span><b className="text-brand-amber">{pct}%</b></div>
            <div className="h-2 rounded-full bg-white/10 overflow-hidden"><div className="h-full bg-gradient-brand transition-all" style={{ width: `${pct}%` }} /></div>
          </div>
          <div className="sm:hidden shrink-0 w-11 h-11 rounded-full border-2 border-brand-orange/60 flex items-center justify-center text-[11px] font-bold text-white">{pct}%</div>
        </div>
        <div className={`text-center text-xs py-1.5 ${paginaOk ? "bg-emerald-600/20 text-emerald-300" : estado === "lendo" ? "bg-brand-orange/15 text-brand-amber" : "bg-white/5 text-gray-300"}`}>
          {semMapa ? "Progresso ainda não configurado para esta apostila" : `Página ${atual} · ${statusTxt}`}
        </div>
      </header>

      <div className="max-w-7xl mx-auto lg:grid lg:grid-cols-[300px_1fr] lg:gap-6 px-2 sm:px-4">
        <aside className={`${menuAberto ? "block" : "hidden"} lg:block lg:sticky lg:top-[92px] lg:self-start lg:max-h-[calc(100vh-110px)] overflow-y-auto py-4`}>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-500 mb-2 px-1">Conteúdo do curso</p>
          {ListaUnidades}
        </aside>

        <main className="py-4 sm:py-6 min-w-0">
          {unidade && (
            <div className="max-w-[860px] mx-auto mb-4 rounded-2xl bg-gradient-to-br from-brand-card to-brand-deep border border-brand-border p-4 sm:p-5">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-brand-orange">Unidade {idxUnidade + 1} de {unidades.length}</p>
              <h1 className="font-display text-lg sm:text-xl font-extrabold text-white mt-1">{unidade.titulo}</h1>
              <p className="text-xs text-gray-400 mt-1">
                {paginasDaUnidade.length} páginas{unidade.horas ? ` · carga horária ${unidade.horas}` : ""} · {progressoUnidade(unidade).feitas} concluídas
              </p>
            </div>
          )}
          {!numPages && <p className="text-center text-gray-300 py-20">Carregando apostila…</p>}
          <div className="max-w-[860px] mx-auto space-y-4">
            {paginasDaUnidade.map((n) => {
              const done = lida(n);
              return (
                <div key={`${idxUnidade}-${n}`} data-page={n} className="relative bg-white shadow-xl rounded-sm overflow-hidden" style={{ aspectRatio: `1 / ${ratio}` }}>
                  <canvas className="w-full h-full block" />
                  <span className={`absolute top-2 right-2 text-[10px] font-semibold px-2 py-0.5 rounded-full ${done ? "bg-emerald-600 text-white" : "bg-black/50 text-white"}`}>
                    {done ? "✓ lida" : `pág. ${n}`}
                  </span>
                </div>
              );
            })}
          </div>

          {unidade && (
            <div className="max-w-[860px] mx-auto mt-6 flex flex-col sm:flex-row gap-3 justify-between">
              <button onClick={() => irPara(idxUnidade - 1)} disabled={idxUnidade === 0} className="px-5 py-3 rounded-xl border border-brand-border text-gray-200 text-sm disabled:opacity-30">
                ← Unidade anterior
              </button>
              {ultima ? (
                <Link href={`${cursoUrl}?aba=avaliacao`} className="px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold text-center">
                  Ir para a avaliação final →
                </Link>
              ) : (
                <button onClick={() => irPara(idxUnidade + 1)} className="px-5 py-3 rounded-xl bg-gradient-brand text-white text-sm font-semibold">
                  Próxima unidade →
                </button>
              )}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default function Page() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-gray-300">Carregando apostila…</div>}>
      <LeitorApostila />
    </Suspense>
  );
}
