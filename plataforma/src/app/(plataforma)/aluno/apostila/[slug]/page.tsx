"use client";

import { Suspense, useCallback, useEffect, useRef, useState } from "react";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { aulasDoCurso, modulosDoCurso, tituloAula, type UnidadeEstudo } from "@/lib/unidades-curso";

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

  const unidades: UnidadeEstudo[] = numPages ? aulasDoCurso(slug, numPages) : [];
  const modulos = numPages ? modulosDoCurso(slug, numPages) : [];
  const moduloDaAula = (i: number) => modulos.find((m) => m.aulas.includes(i));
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
      <div className="min-h-screen flex items-center justify-center px-4 text-center bg-slate-100">
        <div className="bg-white border border-slate-200 rounded-2xl p-8">
          <p className="text-slate-800 font-semibold">{erro}</p>
          <Link href="/aluno" className="inline-block mt-4 text-teal-700 font-semibold">← Voltar aos meus cursos</Link>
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

  const tudoLido = unidades.length > 0 && unidadesConcluidas === unidades.length;

  const ListaUnidades = (
    <nav className="space-y-0.5">
      {modulos.map((m) => (
      <div key={m.numero} className="pb-1">
      <p className="px-3 pt-3 pb-1 text-[11px] font-bold uppercase tracking-wider text-teal-700">Módulo {m.numero}{m.horas ? ` · ${m.horas}h` : ""}</p>
      {m.aulas.map((i) => {
        const u = unidades[i];
        const p = progressoUnidade(u);
        const ok = p.feitas === p.total;
        const ativa = i === idxUnidade;
        return (
          <button
            key={i}
            onClick={() => { irPara(i); setMenuAberto(false); }}
            className={`w-full text-left rounded-xl px-3 py-2.5 transition ${ativa ? "bg-teal-50" : "hover:bg-slate-50"}`}
          >
            <div className="flex items-start gap-2.5">
              <span className={`mt-0.5 w-6 h-6 shrink-0 rounded-full flex items-center justify-center text-[10px] font-bold ${ok ? "bg-teal-600 text-white" : ativa ? "bg-white text-teal-700 ring-2 ring-teal-500" : "bg-slate-100 text-slate-500"}`}>
                {ok ? "✓" : i + 1}
              </span>
              <span className="min-w-0 flex-1">
                <span className={`block text-[13px] leading-snug ${ativa ? "text-teal-900 font-semibold" : "text-slate-700"}`}>{tituloAula(u.titulo)}</span>
                <span className="block text-[11px] text-slate-500 mt-0.5">{p.feitas} de {p.total} páginas</span>
              </span>
            </div>
          </button>
        );
      })}
      </div>
      ))}
      <div className="pt-2 mt-2 border-t border-slate-100 space-y-0.5">
        <Link href={`${cursoUrl}?aba=avaliacao`} className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 hover:bg-slate-50">
          <span className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] ${tudoLido ? "bg-amber-100 text-amber-700" : "bg-slate-100 text-slate-400"}`}><i className={`fa-solid ${tudoLido ? "fa-pen" : "fa-lock"}`}></i></span>
          <span className="min-w-0">
            <span className="block text-[13px] text-slate-800 font-semibold">Avaliação final</span>
            <span className="block text-[11px] text-slate-500">{tudoLido ? "Liberada" : "Liberada ao concluir todas as aulas"}</span>
          </span>
        </Link>
        <Link href={`${cursoUrl}?aba=avaliacao`} className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 hover:bg-slate-50">
          <span className="w-6 h-6 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center text-[10px]"><i className="fa-solid fa-award"></i></span>
          <span className="min-w-0">
            <span className="block text-[13px] text-slate-800 font-semibold">Certificado</span>
            <span className="block text-[11px] text-slate-500">Após a aprovação na avaliação</span>
          </span>
        </Link>
      </div>
    </nav>
  );

  return (
    <div className="min-h-screen bg-slate-100 text-slate-800">
      <header className="sticky top-0 z-40 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 py-2.5 flex items-center gap-3">
          <Link href={cursoUrl} className="shrink-0 w-9 h-9 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-500" title="Voltar ao curso"><i className="fa-solid fa-arrow-left"></i></Link>
          <button onClick={() => setMenuAberto((v) => !v)} className="lg:hidden shrink-0 text-xs font-semibold text-slate-700 border border-slate-200 rounded-lg px-2.5 py-1.5"><i className="fa-solid fa-list-ul mr-1"></i>Aulas</button>
          <div className="min-w-0 flex-1">
            <p className="text-[11px] text-slate-500 truncate">{dados?.curso.title ?? "Apostila"}{moduloDaAula(idxUnidade) ? ` · Módulo ${moduloDaAula(idxUnidade)!.numero} de ${modulos.length}` : ""}</p>
            <p className="text-slate-800 font-semibold text-sm truncate">{unidade ? tituloAula(unidade.titulo) : "Carregando…"}</p>
          </div>
          <div className="hidden sm:block w-56 shrink-0">
            <div className="flex justify-between text-[11px] text-slate-500 mb-1"><span>{unidadesConcluidas}/{unidades.length} aulas</span><b className="text-teal-700">{pct}%</b></div>
            <div className="h-2 rounded-full bg-slate-200 overflow-hidden"><div className="h-full bg-teal-600 transition-all" style={{ width: `${pct}%` }} /></div>
          </div>
          <div className="sm:hidden shrink-0 w-11 h-11 rounded-full border-2 border-teal-500 flex items-center justify-center text-[11px] font-bold text-teal-700">{pct}%</div>
        </div>
        <div className={`text-center text-xs py-1.5 border-t ${paginaOk ? "bg-teal-50 text-teal-700 border-teal-100" : estado === "lendo" ? "bg-amber-50 text-amber-700 border-amber-100" : "bg-slate-50 text-slate-500 border-slate-100"}`}>
          {semMapa ? "Progresso ainda não configurado para esta apostila" : `Página ${atual} · ${statusTxt}`}
        </div>
      </header>

      <div className="max-w-7xl mx-auto lg:grid lg:grid-cols-[300px_1fr] lg:gap-6 px-2 sm:px-4">
        <aside className={`${menuAberto ? "block" : "hidden"} lg:block lg:sticky lg:top-[96px] lg:self-start lg:max-h-[calc(100vh-112px)] overflow-y-auto my-4 bg-white border border-slate-200 rounded-2xl p-2`}>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1 px-3 pt-2">Conteúdo do curso</p>
          {ListaUnidades}
        </aside>

        <main className="py-4 sm:py-6 min-w-0">
          {unidade && (
            <div className="max-w-[860px] mx-auto mb-4 rounded-2xl bg-white border border-slate-200 p-4 sm:p-5">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-teal-700">Módulo {moduloDaAula(idxUnidade)?.numero ?? "…"} de {modulos.length} · Aula {(moduloDaAula(idxUnidade)?.aulas.indexOf(idxUnidade) ?? 0) + 1}</p>
              <h1 className="font-display text-lg sm:text-xl font-bold text-slate-800 mt-1">{tituloAula(unidade.titulo)}</h1>
              <p className="text-xs text-slate-500 mt-1">
                {paginasDaUnidade.length} páginas · {progressoUnidade(unidade).feitas} concluídas
              </p>
            </div>
          )}
          {!numPages && <p className="text-center text-slate-500 py-20">Carregando apostila…</p>}
          <div className="max-w-[860px] mx-auto space-y-4">
            {paginasDaUnidade.map((n) => {
              const done = lida(n);
              return (
                <div key={`${idxUnidade}-${n}`} data-page={n} className="relative bg-white shadow-sm ring-1 ring-slate-200 rounded-lg overflow-hidden" style={{ aspectRatio: `1 / ${ratio}` }}>
                  <canvas className="w-full h-full block" />
                  <span className={`absolute top-2 right-2 text-[10px] font-semibold px-2 py-0.5 rounded-full ${done ? "bg-teal-600 text-white" : "bg-slate-800/60 text-white"}`}>
                    {done ? "✓ lida" : `pág. ${n}`}
                  </span>
                </div>
              );
            })}
          </div>

          {unidade && (
            <div className="max-w-[860px] mx-auto mt-6 mb-8 flex flex-col sm:flex-row gap-3 justify-between">
              <button onClick={() => irPara(idxUnidade - 1)} disabled={idxUnidade === 0} className="px-5 py-3 rounded-xl border border-slate-300 bg-white text-slate-700 text-sm disabled:opacity-40">
                ← Aula anterior
              </button>
              {ultima ? (
                tudoLido ? (
                  <Link href={`${cursoUrl}?aba=avaliacao`} className="px-5 py-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-sm font-semibold text-center">
                    Ir para a avaliação final →
                  </Link>
                ) : (
                  <Link href={cursoUrl} className="px-5 py-3 rounded-xl bg-white border border-slate-300 text-slate-600 text-sm text-center">
                    <i className="fa-solid fa-lock mr-1.5"></i>Conclua todas as aulas para liberar a avaliação
                  </Link>
                )
              ) : (
                <button onClick={() => irPara(idxUnidade + 1)} className="px-5 py-3 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold">
                  Próxima aula →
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
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center bg-slate-100 text-slate-500">Carregando apostila…</div>}>
      <LeitorApostila />
    </Suspense>
  );
}
