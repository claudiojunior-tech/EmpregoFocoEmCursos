"use client";

import { Suspense } from "react";
import { useSession } from "next-auth/react";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Link from "next/link";
import { linkCurriculo } from "@/lib/curriculo";
import { aulasDoCurso, modulosDoCurso, tituloAula, type UnidadeEstudo } from "@/lib/unidades-curso";

interface Lesson {
 id: string;
 title: string;
 order: number;
 content: string;
 type: string;
}

interface Module {
 id: string;
 title: string;
 order: number;
 content: string | null;
 pdfUrl: string | null;
 lessons: Lesson[];
}

interface Question {
 question: string;
 options: string[];
}

interface Assessment {
 id: string;
 questions: Question[];
 minScore: number;
 totalQuestoes: number;
}

interface Prova {
 liberada: boolean;
 motivo: string | null;
 percentualEstudo: number | null;
 aprovado: boolean;
 melhorNota: number | null;
 proximaTentativa: string | null;
}

interface Attempt {
 id: string;
 score: number;
 passed: boolean;
 attemptNumber: number;
 completedAt: string;
}

interface Certificate {
 code: string;
 issuedAt: string;
 download?: string;
}

interface CourseData {
 course: {
 id: string;
 slug: string;
 title: string;
 hours: number;
 category: string;
 description: string;
 modules: Module[];
 assessments: Assessment[];
 };
 enrollment: {
 status: string;
 enrolledAt: string;
 completedAt: string | null;
 };
 attempts: Attempt[];
 certificate: Certificate | null;
 apostila: { size: number; uploadedAt: string } | null;
 prova: Prova;
}

interface Grupo {
 numero: number;
 topicos: string[];
 horas: number | null;
 aulas: { idx: number; u: UnidadeEstudo }[];
}

function Anel({ feito, total, tamanho = 64 }: { feito: number; total: number; tamanho?: number }) {
 const r = tamanho / 2 - 5;
 const c = 2 * Math.PI * r;
 const pct = total ? feito / total : 0;
 return (
 <div className="relative shrink-0" style={{ width: tamanho, height: tamanho }}>
 <svg width={tamanho} height={tamanho} className="-rotate-90">
 <circle cx={tamanho / 2} cy={tamanho / 2} r={r} fill="none" stroke="currentColor" strokeWidth="5" className="text-slate-200" />
 <circle cx={tamanho / 2} cy={tamanho / 2} r={r} fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - pct)} className="text-teal-600 transition-all" />
 </svg>
 <span className="absolute inset-0 flex items-center justify-center text-xs font-bold text-slate-700">{feito}/{total}</span>
 </div>
 );
}

function CursoDetailContent() {
 const { data: session, status } = useSession();
 const params = useParams();
 const router = useRouter();
 const courseId = params.id as string;

 const [data, setData] = useState<CourseData | null>(null);
 const [loading, setLoading] = useState(true);
 const [error, setError] = useState("");
 const [progresso, setProgresso] = useState<{ percentual: number; totalPaginas: number; paginasConcluidas: number; minutosRestantes: number; paginas?: { page: number; done: boolean }[] } | null>(null);
 const [garantia, setGarantia] = useState<{ elegivel: boolean; motivo: string | null; prazoAte: string | null; pedido: { status: string; criadoEm: string; detalhe: string | null } | null } | null>(null);
 const [cancelarAberto, setCancelarAberto] = useState(false);
 const [cancelMotivo, setCancelMotivo] = useState("");
 const [cancelOk, setCancelOk] = useState(false);
 const [cancelMsg, setCancelMsg] = useState("");
 const [cancelando, setCancelando] = useState(false);

 const [activeTab, setActiveTab] = useState<"conteudo" | "avaliacao">("conteudo");
 const [abertos, setAbertos] = useState<Record<number, boolean>>({});

 const [answers, setAnswers] = useState<Record<number, number>>({});
 const [submitting, setSubmitting] = useState(false);
 const [lastResult, setLastResult] = useState<{ score: number; passed: boolean; acertos?: number; total?: number } | null>(null);
 const [certNome, setCertNome] = useState("");
 const [certCpf, setCertCpf] = useState("");
 const [certOk, setCertOk] = useState(false);
 const [certErro, setCertErro] = useState("");
 const [emitindo, setEmitindo] = useState(false);

 useEffect(() => {
 if (status === "unauthenticated") {
 router.push("/login");
 return;
 }
 if (status === "authenticated") {
 fetchCourse();
 }
 }, [status, courseId, router]);

 async function fetchCourse() {
 try {
 const res = await fetch(`/api/aluno/curso/${courseId}`);
 if (!res.ok) {
 const err = await res.json();
 setError(err.error || "Erro ao carregar curso");
 return;
 }
 const courseData = await res.json();
 setData(courseData);
 fetch(`/api/aluno/progresso/${courseData.course.slug}`).then((r) => (r.ok ? r.json() : null)).then((p) => p && setProgresso(p)).catch(() => {});
 fetch(`/api/aluno/garantia?courseId=${encodeURIComponent(courseData.course.id)}`).then((r) => (r.ok ? r.json() : null)).then((g) => g && setGarantia(g)).catch(() => {});
 if (new URLSearchParams(window.location.search).get("aba") === "avaliacao") setActiveTab("avaliacao");

 if (courseData.attempts.length > 0) {
 const last = courseData.attempts[0];
 setLastResult({ score: last.score, passed: last.passed });
 }
 setCertNome((n) => n || session?.user?.name || "");
 } catch {
 setError("Erro de conexão. Tente novamente.");
 } finally {
 setLoading(false);
 }
 }

 async function handleSubmitAssessment() {
 if (!data?.course.assessments[0]) return;

 const questions = data.course.assessments[0].questions;
 const answerArray = questions.map((_, i) => answers[i] ?? -1);

 if (answerArray.some((a) => a === -1)) {
 alert("Por favor, responda todas as questões antes de enviar.");
 return;
 }
 if (!confirm("Enviar a avaliação? Confira suas respostas antes de enviar.")) return;

 setSubmitting(true);
 setLastResult(null);

 try {
 const res = await fetch(
 `/api/aluno/avaliacao/${data.course.assessments[0].id}`,
 {
 method: "POST",
 headers: { "Content-Type": "application/json" },
 body: JSON.stringify({ answers: answerArray }),
 }
 );

 if (res.ok) {
 const result = await res.json();
 setLastResult({
 score: result.attempt.score,
 passed: result.attempt.passed,
 acertos: result.attempt.acertos,
 total: result.attempt.total,
 });
 setAnswers({});
 window.scrollTo({ top: 0, behavior: "smooth" });
 await fetchCourse();
 } else {
 const err = await res.json();
 alert(err.error || "Erro ao enviar avaliação");
 }
 } catch {
 alert("Erro de conexão. Tente novamente.");
 } finally {
 setSubmitting(false);
 }
 }

 async function pedirCancelamento(e: React.FormEvent) {
 e.preventDefault();
 if (!data) return;
 setCancelMsg("");
 if (!cancelOk) { setCancelMsg("Confirme que deseja cancelar a compra."); return; }
 setCancelando(true);
 try {
 const r = await fetch("/api/aluno/garantia", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ courseId: data.course.id, motivo: cancelMotivo, confirmo: true }) });
 const d = await r.json().catch(() => ({}));
 if (!r.ok) { setCancelMsg(d.error || "Não foi possível cancelar."); return; }
 router.push("/aluno?cancelado=1");
 } finally {
 setCancelando(false);
 }
 }

 async function emitirCertificado(e: React.FormEvent) {
 e.preventDefault();
 if (!data) return;
 setCertErro("");
 if (!certOk) {
 setCertErro("Confirme que o nome e o CPF estão corretos.");
 return;
 }
 setEmitindo(true);
 try {
 const res = await fetch("/api/aluno/certificado", {
 method: "POST",
 headers: { "Content-Type": "application/json" },
 body: JSON.stringify({ courseId: data.course.id, nome: certNome, cpf: certCpf }),
 });
 const r = await res.json().catch(() => ({}));
 if (!res.ok) {
 setCertErro(r.error || "Não foi possível emitir o certificado.");
 return;
 }
 // Recarrega o curso: o botão "Baixar certificado" aparece com o link pronto.
 // (Não abrimos nova aba aqui: no celular o bloqueador de pop-up impedia o download.)
 await fetchCourse();
 } catch {
 setCertErro("Erro de conexão. Tente novamente.");
 } finally {
 setEmitindo(false);
 }
 }


 if (status === "loading" || loading) {
 return (
 <div className="min-h-screen flex items-center justify-center bg-slate-100">
 <div className="text-center">
 <div className="w-12 h-12 border-4 border-teal-600/20 border-t-teal-600 rounded-full animate-spin mx-auto"></div>
 <p className="mt-4 text-slate-500 text-sm">Carregando curso...</p>
 </div>
 </div>
 );
 }

 if (error || !data) {
 return (
 <div className="min-h-screen flex items-center justify-center bg-slate-100 px-4">
 <div className="text-center max-w-md bg-white border border-slate-200 rounded-2xl p-8">
 <div className="text-4xl mb-3">⚠️</div>
 <h2 className="font-display text-lg font-bold text-slate-800">{error || "Curso não encontrado"}</h2>
 <Link href="/aluno" className="mt-5 inline-flex text-teal-700 hover:text-teal-800 font-semibold">← Voltar aos meus cursos</Link>
 </div>
 </div>
 );
 }

 const { course, enrollment, attempts, certificate } = data;
 const assessment = course.assessments[0];
 const isCompleted = enrollment.status === "CONCLUIDO";
 const prova = data.prova;
 const certUrl = certificate ? certificate.download || `/api/aluno/certificado/${encodeURIComponent(certificate.code)}` : "";

 const temApostila = !!data.apostila;
 const unidades = aulasDoCurso(course.slug, progresso?.totalPaginas || null);
 const grupos: Grupo[] = modulosDoCurso(course.slug, progresso?.totalPaginas || null, course.hours).map((m) => ({
 numero: m.numero,
 topicos: m.topicos,
 horas: m.horas,
 aulas: m.aulas.map((idx) => ({ idx, u: unidades[idx] })),
 }));
 const feitas = new Set((progresso?.paginas ?? []).filter((x) => x.done).map((x) => x.page));
 const prog = (u: UnidadeEstudo) => { let f = 0; for (let n = u.de; n <= u.ate; n++) if (feitas.has(n)) f++; return { f, t: u.ate - u.de + 1 }; };
 const concluida = (u: UnidadeEstudo) => { const p = prog(u); return p.f >= p.t; };
 const aulasFeitas = unidades.filter(concluida).length;
 const estudoCompleto = unidades.length > 0 && aulasFeitas === unidades.length;
 const proxima = Math.max(0, unidades.findIndex((u) => !concluida(u)));
 const etapas = unidades.length + 2;
 const feitasEtapas = aulasFeitas + (prova.aprovado ? 1 : 0) + (certificate ? 1 : 0);
 const pct = progresso?.percentual ?? 0;
 const linkAula = (i: number) => `/aluno/apostila/${course.slug}?u=${i}`;
 const grupoAtual = grupos.findIndex((g) => g.aulas.some((a) => a.idx === proxima));
 const aberto = (gi: number) => abertos[gi] ?? gi === grupoAtual;

 const IconeStatus = ({ ok, andamento, n }: { ok: boolean; andamento: boolean; n: number | string }) => (
 <span className={`w-7 h-7 shrink-0 rounded-full flex items-center justify-center text-[11px] font-bold ${ok ? "bg-teal-600 text-white" : andamento ? "bg-teal-50 text-teal-700 ring-2 ring-teal-500" : "bg-slate-100 text-slate-500"}`}>
 {ok ? "✓" : n}
 </span>
 );

 const itemAvaliacao = (
 <button onClick={() => { setActiveTab("avaliacao"); window.scrollTo({ top: 0 }); }} className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left text-sm transition ${activeTab === "avaliacao" ? "bg-teal-50 text-teal-800" : "hover:bg-slate-50 text-slate-700"}`}>
 <span className={`w-7 h-7 shrink-0 rounded-full flex items-center justify-center text-[11px] ${prova.aprovado ? "bg-teal-600 text-white" : prova.liberada ? "bg-amber-100 text-amber-700" : "bg-slate-100 text-slate-400"}`}>
 <i className={`fa-solid ${prova.aprovado ? "fa-check" : prova.liberada ? "fa-pen" : "fa-lock"}`}></i>
 </span>
 <span className="flex-1 min-w-0">
 <span className="block font-semibold">Avaliação final</span>
 <span className="block text-[11px] text-slate-500">{prova.aprovado ? `Aprovado · ${prova.melhorNota}%` : prova.liberada ? "Liberada — faça agora" : "Liberada ao concluir as aulas"}</span>
 </span>
 </button>
 );

 const itemCertificado = (
 <button onClick={() => { setActiveTab("avaliacao"); window.scrollTo({ top: 0 }); }} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left text-sm hover:bg-slate-50 text-slate-700 transition">
 <span className={`w-7 h-7 shrink-0 rounded-full flex items-center justify-center text-[11px] ${certificate ? "bg-teal-600 text-white" : prova.aprovado ? "bg-amber-100 text-amber-700" : "bg-slate-100 text-slate-400"}`}>
 <i className={`fa-solid ${certificate ? "fa-check" : prova.aprovado ? "fa-award" : "fa-lock"}`}></i>
 </span>
 <span className="flex-1 min-w-0">
 <span className="block font-semibold">Certificado</span>
 <span className="block text-[11px] text-slate-500">{certificate ? "Emitido — baixar PDF" : prova.aprovado ? "Liberado — emita agora" : "Após a aprovação"}</span>
 </span>
 </button>
 );

 return (
 <div className="min-h-screen flex flex-col bg-slate-100 text-slate-800">
 <header className="sticky top-0 z-40 bg-white border-b border-slate-200">
 <div className="max-w-7xl mx-auto px-4 sm:px-6 h-[60px] flex items-center justify-between gap-3">
 <div className="flex items-center gap-3 min-w-0">
 <Link href="/aluno" className="shrink-0 w-9 h-9 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-500" title="Meus cursos">
 <i className="fa-solid fa-arrow-left"></i>
 </Link>
 <div className="min-w-0">
 <h1 className="font-display text-sm sm:text-base font-bold text-slate-800 truncate">{course.title}</h1>
 <span className="block truncate text-[11px] text-slate-500 uppercase tracking-wider">{course.category} · {course.hours}h</span>
 </div>
 </div>
 <span className={`shrink-0 text-xs font-semibold px-2.5 py-1 rounded-full ${isCompleted || certificate ? "bg-teal-50 text-teal-700" : "bg-slate-100 text-slate-600"}`}>
 {isCompleted || certificate ? "Concluído" : "Em andamento"}
 </span>
 </div>
 </header>

 <div className="flex-1 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-[300px_1fr]">
 {/* ── Lateral: trilha do curso ── */}
 <aside className="hidden lg:block bg-white border-r border-slate-200 overflow-y-auto max-h-[calc(100vh-60px)] sticky top-[60px]">
 <div className="p-4">
 <div className="flex items-center gap-3 px-1 pb-4 border-b border-slate-100">
 <Anel feito={feitasEtapas} total={etapas} tamanho={56} />
 <div className="min-w-0">
 <p className="text-xs uppercase tracking-wider text-slate-500 font-semibold">Minha trilha</p>
 <p className="text-sm text-slate-700">{pct}% da apostila estudada</p>
 </div>
 </div>
 <button onClick={() => setActiveTab("conteudo")} className={`mt-3 w-full flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-semibold ${activeTab === "conteudo" ? "bg-teal-50 text-teal-800" : "text-slate-600 hover:bg-slate-50"}`}>
 <i className="fa-solid fa-list-ul"></i> Visão geral do curso
 </button>
 <p className="mt-4 mb-1.5 px-3 text-[11px] uppercase tracking-wider text-slate-400 font-semibold">Módulos</p>
 <nav className="space-y-0.5">
 {grupos.map((g, gi) => {
 const ok = g.aulas.every((a) => concluida(a.u));
 const and = !ok && g.aulas.some((a) => prog(a.u).f > 0);
 return (
 <Link key={gi} href={temApostila ? linkAula(g.aulas.find((a) => !concluida(a.u))?.idx ?? g.aulas[0].idx) : "#"} className="flex items-center gap-3 px-3 py-2 rounded-xl text-sm text-slate-700 hover:bg-slate-50 transition">
 <IconeStatus ok={ok} andamento={and} n={gi + 1} />
 <span className="flex-1 min-w-0">
 <span className="block font-semibold leading-snug">Módulo {g.numero}</span>
 <span className="block text-[11px] text-slate-500 leading-snug line-clamp-1">{g.topicos.filter((t) => !/^apresenta|considera/i.test(t))[0] ?? g.topicos[0]}</span>
 </span>
 </Link>
 );
 })}
 </nav>
 <div className="mt-3 pt-3 border-t border-slate-100 space-y-0.5">
 {assessment && itemAvaliacao}
 {itemCertificado}
 </div>
 </div>
 </aside>

 <main className="p-4 sm:p-6 lg:p-8 min-w-0">
 {/* Abas no celular */}
 <div className="lg:hidden grid grid-cols-2 gap-1 p-1 mb-4 bg-white border border-slate-200 rounded-xl">
 <button onClick={() => setActiveTab("conteudo")} className={`py-2 rounded-lg text-sm font-semibold ${activeTab === "conteudo" ? "bg-teal-600 text-white" : "text-slate-600"}`}>Aulas</button>
 <button onClick={() => setActiveTab("avaliacao")} className={`py-2 rounded-lg text-sm font-semibold ${activeTab === "avaliacao" ? "bg-teal-600 text-white" : "text-slate-600"}`}>
 {prova.liberada || prova.aprovado ? "Avaliação" : "🔒 Avaliação"}
 </button>
 </div>

 {activeTab === "conteudo" && (
 <div className="max-w-3xl space-y-4">
 <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
 <div className="bg-teal-700 px-5 py-4 flex items-center gap-4">
 <div className="flex-1 min-w-0">
 <p className="text-xs text-teal-100">{course.title} · {course.hours} horas</p>
 <h2 className="font-display text-xl font-bold text-white">Minha trilha de estudo</h2>
 <div className="mt-2 h-1.5 rounded-full bg-white/25 overflow-hidden"><div className="h-full bg-white rounded-full" style={{ width: `${pct}%` }} /></div>
 <p className="text-[11px] text-teal-100 mt-1">{aulasFeitas} de {unidades.length} aulas concluídas{progresso && progresso.minutosRestantes > 0 ? ` · cerca de ${progresso.minutosRestantes} min restantes` : ""}</p>
 </div>
 <div className="bg-white rounded-full p-0.5"><Anel feito={feitasEtapas} total={etapas} /></div>
 </div>
 <div className="px-5 py-4 flex flex-col sm:flex-row gap-3 sm:items-center">
 <p className="text-sm text-slate-600 flex-1">
 {temApostila
 ? estudoCompleto
 ? "Você concluiu todas as aulas. A avaliação final está liberada."
 : "Estude uma aula por vez. Ao concluir todas, a avaliação final é liberada e, com a aprovação, você emite o certificado."
 : "A apostila deste curso está sendo publicada e aparecerá aqui em breve."}
 </p>
 {temApostila && unidades.length > 0 && (
 estudoCompleto && !prova.aprovado ? (
 <button onClick={() => setActiveTab("avaliacao")} className="shrink-0 bg-teal-600 hover:bg-teal-700 text-white font-semibold text-sm px-5 py-2.5 rounded-xl">Fazer a avaliação final</button>
 ) : (
 <Link href={linkAula(proxima)} className="shrink-0 bg-teal-600 hover:bg-teal-700 text-white font-semibold text-sm px-5 py-2.5 rounded-xl text-center">
 {estudoCompleto ? "Revisar a apostila" : pct > 0 ? `Continuar: aula ${proxima + 1}` : "Começar a estudar"}
 </Link>
 )
 )}
 </div>
 </div>

 {/* Módulos (acordeão) */}
 {grupos.map((g, gi) => {
 const ok = g.aulas.every((a) => concluida(a.u));
 const feitasG = g.aulas.filter((a) => concluida(a.u)).length;
 const isOpen = aberto(gi);
 return (
 <div key={gi} className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
 <button onClick={() => setAbertos({ ...abertos, [gi]: !isOpen })} className="w-full flex items-center gap-3 px-4 sm:px-5 py-3.5 text-left hover:bg-slate-50">
 <IconeStatus ok={ok} andamento={!ok && feitasG > 0} n={gi + 1} />
 <span className="flex-1 min-w-0">
 <span className="block text-[11px] uppercase tracking-wider text-teal-700 font-semibold">Módulo {g.numero} de {grupos.length}{g.horas ? ` · ${g.horas} horas` : ""}</span>
 <span className="block text-sm sm:text-[15px] font-semibold text-slate-800 leading-snug">{g.topicos.filter((t) => !/^apresenta|considera/i.test(t)).join(" · ") || g.topicos.join(" · ")}</span>
 </span>
 <span className="shrink-0 text-xs text-slate-500">{feitasG}/{g.aulas.length}</span>
 <i className={`fa-solid fa-chevron-down text-xs text-slate-400 transition ${isOpen ? "rotate-180" : ""}`}></i>
 </button>
 {isOpen && (
 <div className="border-t border-slate-100 divide-y divide-slate-100">
 <div className="px-4 sm:px-5 py-3 sm:pl-14 bg-slate-50 text-xs text-slate-600 leading-relaxed">
 <span className="font-semibold text-slate-700">Neste módulo você vai estudar:</span> {g.topicos.join("; ")}.
 </div>
 {g.aulas.map(({ idx, u }, ai) => {
 const p = prog(u);
 const okA = p.f >= p.t;
 return (
 <div key={idx} className="flex items-center gap-3 px-4 sm:px-5 py-3 pl-6 sm:pl-14">
 <span className={`w-8 h-8 shrink-0 rounded-lg flex items-center justify-center ${okA ? "bg-teal-50 text-teal-600" : "bg-slate-100 text-slate-500"}`}><i className="fa-solid fa-book-open text-xs"></i></span>
 <span className="flex-1 min-w-0">
 <span className="block text-[11px] text-slate-400 font-semibold uppercase tracking-wider">Aula {ai + 1}</span>
 <span className="block text-sm font-medium text-slate-700 leading-snug">{tituloAula(u.titulo)}</span>
 <span className="block text-xs text-slate-500">{p.t} páginas · {okA ? "concluída" : p.f > 0 ? `${p.f} de ${p.t} lidas` : "não iniciada"}</span>
 </span>
 {temApostila ? (
 <Link href={linkAula(idx)} className={`shrink-0 text-xs font-semibold px-3 py-1.5 rounded-lg ${okA ? "text-teal-700 hover:bg-teal-50" : "bg-teal-600 text-white hover:bg-teal-700"}`}>{okA ? "Revisar" : p.f > 0 ? "Continuar" : "Estudar"}</Link>
 ) : (
 <span className="shrink-0 text-xs text-slate-400">Em breve</span>
 )}
 </div>
 );
 })}
 </div>
 )}
 </div>
 );
 })}

 {/* Etapa final */}
 {assessment && (
 <div className={`bg-white border rounded-2xl px-4 sm:px-5 py-4 flex items-center gap-3 ${prova.liberada && !prova.aprovado ? "border-amber-300" : "border-slate-200"}`}>
 <span className={`w-10 h-10 shrink-0 rounded-full flex items-center justify-center ${prova.aprovado ? "bg-teal-600 text-white" : prova.liberada ? "bg-amber-100 text-amber-700" : "bg-slate-100 text-slate-400"}`}>
 <i className={`fa-solid ${prova.aprovado ? "fa-check" : prova.liberada ? "fa-pen" : "fa-lock"}`}></i>
 </span>
 <span className="flex-1 min-w-0">
 <span className="block text-sm font-semibold text-slate-800">Avaliação final</span>
 <span className="block text-xs text-slate-500">{assessment.totalQuestoes} questões · nota mínima {assessment.minScore}%{prova.aprovado ? ` · aprovado com ${prova.melhorNota}%` : prova.liberada ? "" : " · liberada após concluir todas as aulas"}</span>
 </span>
 <button onClick={() => setActiveTab("avaliacao")} className={`shrink-0 text-xs font-semibold px-3 py-1.5 rounded-lg ${prova.liberada && !prova.aprovado ? "bg-amber-500 text-white hover:bg-amber-600" : "text-slate-600 hover:bg-slate-100"}`}>
 {prova.aprovado ? "Ver resultado" : prova.liberada ? "Fazer agora" : "Ver detalhes"}
 </button>
 </div>
 )}
 <div className="bg-white border border-slate-200 rounded-2xl px-4 sm:px-5 py-4 flex items-center gap-3">
 <span className={`w-10 h-10 shrink-0 rounded-full flex items-center justify-center ${certificate ? "bg-teal-600 text-white" : prova.aprovado ? "bg-amber-100 text-amber-700" : "bg-slate-100 text-slate-400"}`}>
 <i className={`fa-solid ${certificate ? "fa-check" : prova.aprovado ? "fa-award" : "fa-lock"}`}></i>
 </span>
 <span className="flex-1 min-w-0">
 <span className="block text-sm font-semibold text-slate-800">Certificado de conclusão</span>
 <span className="block text-xs text-slate-500">{certificate ? `Código ${certificate.code}` : prova.aprovado ? "Liberado — emita com seu nome e CPF" : "Liberado após a aprovação na avaliação final"}</span>
 </span>
 {certificate ? (
 <a href={certUrl} download className="shrink-0 text-xs font-semibold px-3 py-1.5 rounded-lg bg-teal-600 text-white hover:bg-teal-700">Baixar PDF</a>
 ) : prova.aprovado ? (
 <button onClick={() => setActiveTab("avaliacao")} className="shrink-0 text-xs font-semibold px-3 py-1.5 rounded-lg bg-amber-500 text-white hover:bg-amber-600">Emitir</button>
 ) : null}
 </div>

 {temApostila && (
 <p className="text-xs text-slate-500 px-1">
 Prefere o arquivo inteiro? <a href={`/api/aluno/apostila/${course.slug}?baixar=1`} className="text-slate-700 underline">Baixar a apostila completa em PDF</a>. O progresso só conta lendo aqui na plataforma.
 </p>
 )}

 {garantia && (garantia.prazoAte || garantia.pedido) && (
 <div className="bg-white border border-slate-200 rounded-2xl p-5">
 <div className="flex items-start gap-3">
 <span className="w-10 h-10 shrink-0 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center"><i className="fa-solid fa-shield-halved"></i></span>
 <div className="flex-1 min-w-0">
 <h3 className="font-semibold text-slate-800 text-sm">Garantia de 7 dias</h3>
 <p className="text-sm text-slate-500 mt-0.5">
 {garantia.pedido
 ? `Pedido de cancelamento ${garantia.pedido.status === "reembolsado" ? "concluído — valor estornado" : "registrado"} em ${new Date(garantia.pedido.criadoEm).toLocaleDateString("pt-BR")}. ${garantia.pedido.detalhe ?? ""}`
 : garantia.elegivel
 ? `Sua compra está protegida pela garantia de 7 dias, válida até ${new Date(garantia.prazoAte!).toLocaleDateString("pt-BR")}. Ficou com alguma dúvida sobre o curso? Fale com a nossa equipe: estamos aqui para ajudar você a concluir a sua formação.`
 : garantia.motivo}
 </p>
 </div>
 </div>
 {garantia.elegivel && !cancelarAberto && (
 <div className="mt-3 sm:pl-[52px] flex flex-wrap items-center gap-x-4 gap-y-2">
 <a href="https://wa.me/5562992896710?text=Ol%C3%A1!%20Sou%20aluno(a)%20da%20Emprego%20Em%20Foco%20e%20preciso%20de%20ajuda%20com%20o%20meu%20curso." target="_blank" rel="noopener" className="text-xs font-semibold text-teal-700 bg-teal-50 hover:bg-teal-100 rounded-lg px-3 py-2">Falar com a equipe</a>
 <button onClick={() => setCancelarAberto(true)} className="text-[11px] text-slate-400 hover:text-slate-600 underline">Solicitar cancelamento</button>
 </div>
 )}
 {garantia.elegivel && cancelarAberto && (
 <form onSubmit={pedirCancelamento} className="mt-4 space-y-3 border-t border-slate-100 pt-4">
 <label className="block text-sm text-slate-600">Conte o motivo (opcional)</label>
 <textarea value={cancelMotivo} onChange={(e) => setCancelMotivo(e.target.value)} maxLength={500} rows={2} className="w-full bg-white border border-slate-300 focus:border-teal-500 rounded-xl px-3 py-2 text-sm text-slate-800 outline-none" />
 <label className="flex items-start gap-2 text-sm text-slate-600">
 <input type="checkbox" checked={cancelOk} onChange={(e) => setCancelOk(e.target.checked)} className="mt-1 accent-teal-600" />
 Entendo que o acesso à apostila, à avaliação e ao certificado será encerrado imediatamente.
 </label>
 {cancelMsg && <p className="text-sm text-red-600">{cancelMsg}</p>}
 <div className="flex gap-2">
 <button type="submit" disabled={cancelando} className="bg-red-600 hover:bg-red-500 text-white text-sm font-semibold px-4 py-2.5 rounded-xl disabled:opacity-50">{cancelando ? "Cancelando…" : "Confirmar cancelamento e reembolso"}</button>
 <button type="button" onClick={() => setCancelarAberto(false)} className="text-sm text-slate-500 px-3">Voltar</button>
 </div>
 </form>
 )}
 </div>
 )}
 </div>
 )}

 {activeTab === "avaliacao" && (
 <div className="max-w-3xl space-y-5">
 <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6">
 <span className="text-xs font-semibold uppercase tracking-wider text-teal-700">Etapa final</span>
 <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-800 mt-1">Avaliação final</h2>
 {assessment ? (
 <p className="text-sm text-slate-500 mt-2">
 {assessment.totalQuestoes} questões de múltipla escolha, corrigidas automaticamente. Nota mínima: <strong className="text-slate-700">{assessment.minScore}%</strong>. Com a aprovação, você emite o seu certificado aqui mesmo.
 </p>
 ) : (
 <p className="text-sm text-slate-500 mt-2">A avaliação deste curso ainda não foi cadastrada.</p>
 )}
 </div>

 {assessment && attempts.length > 0 && (
 <div className="bg-white border border-slate-200 rounded-2xl p-5">
 <h3 className="text-sm font-semibold text-slate-800 mb-3">Histórico de tentativas</h3>
 <div className="space-y-2">
 {attempts.map((attempt) => (
 <div key={attempt.id} className="flex items-center justify-between text-sm">
 <span className="text-slate-500">Tentativa {attempt.attemptNumber}</span>
 <div className="flex items-center gap-3">
 <span className="text-slate-400 text-xs">{new Date(attempt.completedAt).toLocaleDateString("pt-BR")}</span>
 <span className={`font-bold ${attempt.passed ? "text-teal-700" : "text-red-600"}`}>{attempt.score}%</span>
 <span className={`text-xs px-2 py-0.5 rounded-full ${attempt.passed ? "bg-teal-50 text-teal-700" : "bg-red-50 text-red-600"}`}>{attempt.passed ? "Aprovado" : "Reprovado"}</span>
 </div>
 </div>
 ))}
 </div>
 </div>
 )}

 {assessment && lastResult && (
 <div className={`rounded-2xl p-6 text-center border ${lastResult.passed ? "bg-teal-50 border-teal-200" : "bg-red-50 border-red-200"}`}>
 <div className="text-4xl mb-2">{lastResult.passed ? "🎉" : "📚"}</div>
 <h3 className={`font-display text-lg font-bold ${lastResult.passed ? "text-teal-800" : "text-red-700"}`}>{lastResult.passed ? "Parabéns! Você foi aprovado!" : "Não foi desta vez..."}</h3>
 <p className="text-slate-800 font-bold text-2xl mt-1">{lastResult.score}%</p>
 {lastResult.total ? <p className="text-slate-600 text-sm">{lastResult.acertos} de {lastResult.total} questões corretas</p> : null}
 <p className="text-slate-500 text-sm mt-1">
 {lastResult.passed ? (certificate ? "Seu certificado já foi emitido." : "Emita agora o seu certificado logo abaixo.") : `Você precisa de pelo menos ${assessment.minScore}% para ser aprovado. Revise a apostila e tente novamente.`}
 </p>
 </div>
 )}

 {certificate && (
 <div className="bg-white border border-teal-200 rounded-2xl p-6 text-center">
 <div className="text-4xl mb-2">🎓</div>
 <h3 className="font-display text-lg font-bold text-slate-800">Certificado emitido!</h3>
 <p className="text-slate-500 text-sm mt-1 mb-4">Código de autenticidade: <code className="text-teal-700 font-mono text-xs">{certificate.code}</code></p>
 <div className="flex flex-col sm:flex-row gap-2 justify-center">
 <a href={certUrl} download className="inline-flex justify-center items-center gap-2 bg-teal-600 hover:bg-teal-700 text-white font-semibold text-sm px-5 py-2.5 rounded-xl">Baixar certificado (PDF)</a>
 <Link href={`/verificar-certificado?code=${encodeURIComponent(certificate.code)}`} target="_blank" className="inline-flex justify-center items-center gap-2 border border-slate-200 text-slate-600 hover:bg-slate-50 text-sm px-5 py-2.5 rounded-xl">Ver página de verificação</Link>
 </div>
 </div>
 )}

 {(certificate || prova.aprovado) && (
 <div className="rounded-2xl bg-gradient-to-r from-slate-900 to-slate-800 p-5 sm:p-6 text-white">
 <div className="flex flex-col sm:flex-row sm:items-center gap-4">
 <div className="text-4xl">📄</div>
 <div className="flex-1">
 <h3 className="font-display text-lg font-bold">Próximo passo: coloque este curso no seu currículo</h3>
 <p className="text-slate-300 text-sm mt-1">Use o Gerador de Currículo com IA da Emprego Em Foco. O curso de <strong className="text-white">{course.title}</strong> ({course.hours}h) já entra automaticamente e o currículo fica pronto em minutos.</p>
 </div>
 <a href={linkCurriculo(course)} target="_blank" rel="noopener" className="shrink-0 inline-flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-slate-900 font-bold text-sm px-5 py-3 rounded-xl transition">Fazer meu currículo →</a>
 </div>
 </div>
 )}

 {prova.aprovado && !certificate && (
 <form onSubmit={emitirCertificado} className="bg-white border border-teal-200 rounded-2xl p-5 sm:p-6 space-y-4">
 <div>
 <h3 className="font-display text-lg font-bold text-slate-800">Emitir meu certificado</h3>
 <p className="text-slate-500 text-sm mt-1">Confira com atenção: o nome e o CPF ficam gravados no certificado e não podem ser alterados depois.</p>
 </div>
 <div>
 <label className="block text-sm font-medium text-slate-600 mb-1.5">Nome completo (como deve aparecer no certificado)</label>
 <input value={certNome} onChange={(e) => setCertNome(e.target.value)} required minLength={5} maxLength={120} className="w-full bg-white border border-slate-300 focus:border-teal-500 rounded-xl px-4 py-3 text-sm text-slate-800 outline-none" />
 </div>
 <div>
 <label className="block text-sm font-medium text-slate-600 mb-1.5">CPF</label>
 <input value={certCpf} onChange={(e) => setCertCpf(e.target.value)} required inputMode="numeric" maxLength={14} placeholder="000.000.000-00" className="w-full bg-white border border-slate-300 focus:border-teal-500 rounded-xl px-4 py-3 text-sm text-slate-800 outline-none" />
 </div>
 <label className="flex items-start gap-2 text-sm text-slate-600">
 <input type="checkbox" checked={certOk} onChange={(e) => setCertOk(e.target.checked)} className="mt-1 accent-teal-600" />
 Confirmo que o nome e o CPF estão corretos.
 </label>
 {certErro && <p className="text-sm text-red-600">{certErro}</p>}
 <button type="submit" disabled={emitindo} className="w-full sm:w-auto bg-teal-600 hover:bg-teal-700 text-white font-semibold px-6 py-3 rounded-xl disabled:opacity-60">{emitindo ? "Emitindo..." : "Emitir certificado"}</button>
 </form>
 )}

 {assessment && !prova.aprovado && !prova.liberada && (
 <div className="bg-white border border-slate-200 rounded-2xl p-6 text-center">
 <div className="w-14 h-14 mx-auto rounded-full bg-slate-100 text-slate-400 flex items-center justify-center text-xl mb-3"><i className="fa-solid fa-lock"></i></div>
 <h3 className="font-display text-lg font-bold text-slate-800">Avaliação ainda não liberada</h3>
 <p className="text-slate-500 text-sm mt-2 max-w-md mx-auto">{prova.motivo}</p>
 {temApostila && unidades.length > 0 && !estudoCompleto && (
 <>
 <div className="mt-4 max-w-xs mx-auto h-2 rounded-full bg-slate-100 overflow-hidden"><div className="h-full bg-teal-600" style={{ width: `${pct}%` }} /></div>
 <p className="text-xs text-slate-500 mt-1">{aulasFeitas} de {unidades.length} aulas concluídas</p>
 <Link href={linkAula(proxima)} className="mt-4 inline-flex bg-teal-600 hover:bg-teal-700 text-white font-semibold text-sm px-5 py-2.5 rounded-xl">Continuar estudando</Link>
 </>
 )}
 </div>
 )}

 {assessment && prova.liberada && !prova.aprovado && assessment.questions.length > 0 && (
 <div className="space-y-4">
 {assessment.questions.map((q, qIdx) => (
 <div key={qIdx} className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6">
 <p className="text-slate-800 font-medium text-sm mb-4"><span className="text-teal-700 font-bold mr-2">{qIdx + 1}.</span>{q.question}</p>
 <div className="space-y-2">
 {q.options.map((option, optIdx) => (
 <label key={optIdx} className={`flex items-start gap-3 p-3 rounded-xl cursor-pointer transition border ${answers[qIdx] === optIdx ? "border-teal-500 bg-teal-50" : "border-slate-200 hover:bg-slate-50"}`}>
 <input type="radio" name={`question-${qIdx}`} value={optIdx} checked={answers[qIdx] === optIdx} onChange={() => setAnswers({ ...answers, [qIdx]: optIdx })} className="mt-1 accent-teal-600" />
 <span className="text-sm text-slate-700">{option}</span>
 </label>
 ))}
 </div>
 </div>
 ))}
 <div className="pt-2">
 <button onClick={handleSubmitAssessment} disabled={submitting} className="w-full sm:w-auto bg-teal-600 hover:bg-teal-700 text-white font-semibold px-8 py-3.5 rounded-xl disabled:opacity-60 disabled:cursor-not-allowed">{submitting ? "Enviando..." : "Enviar avaliação"}</button>
 <p className="text-xs text-slate-500 mt-3">Ao enviar, sua nota é calculada na hora. Se não atingir a nota mínima, você pode refazer a avaliação após 30 minutos (até 5 tentativas por dia).</p>
 </div>
 </div>
 )}

 {/* Etapas no celular (a lateral fica escondida) */}
 <div className="lg:hidden bg-white border border-slate-200 rounded-2xl p-2">
 {assessment && itemAvaliacao}
 {itemCertificado}
 </div>
 </div>
 )}
 </main>
 </div>
 </div>
 );
}

export default function CursoDetailPage() {
 return (
 <Suspense
 fallback={
 <div className="min-h-screen flex items-center justify-center bg-slate-100">
 <div className="w-12 h-12 border-4 border-teal-600/20 border-t-teal-600 rounded-full animate-spin"></div>
 </div>
 }
 >
 <CursoDetailContent />
 </Suspense>
 );
}
