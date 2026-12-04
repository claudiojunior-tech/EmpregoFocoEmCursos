"use client";

import { Suspense } from "react";
import { useSession } from "next-auth/react";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Link from "next/link";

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

function CursoDetailContent() {
 const { data: session, status } = useSession();
 const params = useParams();
 const router = useRouter();
 const courseId = params.id as string;

 const [data, setData] = useState<CourseData | null>(null);
 const [loading, setLoading] = useState(true);
 const [error, setError] = useState("");
 const [progresso, setProgresso] = useState<{ percentual: number; totalPaginas: number; paginasConcluidas: number; minutosRestantes: number } | null>(null);

 const [activeModule, setActiveModule] = useState<number>(0);
 const [activeTab, setActiveTab] = useState<"conteudo" | "avaliacao">("conteudo");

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
 await fetchCourse();
 window.open(`/api/aluno/certificado/${encodeURIComponent(r.code)}`, "_blank");
 } catch {
 setCertErro("Erro de conexão. Tente novamente.");
 } finally {
 setEmitindo(false);
 }
 }

 if (status === "loading" || loading) {
 return (
 <div className="min-h-screen flex items-center justify-center bg-brand-dark">
 <div className="text-center">
 <div className="w-12 h-12 border-4 border-brand-orange/30 border-t-brand-orange rounded-full animate-spin mx-auto"></div>
 <p className="mt-4 text-gray-400 text-sm">Carregando curso...</p>
 </div>
 </div>
 );
 }

 if (error || !data) {
 return (
 <div className="min-h-screen flex items-center justify-center bg-brand-dark px-4">
 <div className="text-center max-w-md">
 <div className="w-16 h-16 mx-auto rounded-2xl bg-red-500/10 text-red-400 flex items-center justify-center text-3xl mb-4">
 ⚠️
 </div>
 <h2 className="font-display text-xl font-bold text-white">{error || "Curso não encontrado"}</h2>
 <Link href="/aluno" className="mt-6 inline-flex text-brand-orange hover:text-brand-amber font-semibold transition">
 ← Voltar aos meus cursos
 </Link>
 </div>
 </div>
 );
 }

 const { course, enrollment, attempts, certificate } = data;
 const currentModule = course.modules[activeModule];
 const assessment = course.assessments[0];
 const isCompleted = enrollment.status === "CONCLUIDO";
 const prova = data.prova;
 const certUrl = certificate ? `/api/aluno/certificado/${encodeURIComponent(certificate.code)}` : "";

 return (
 <div className="min-h-screen flex flex-col bg-brand-dark">
 <header className="sticky top-0 z-40 bg-brand-dark/95 backdrop-blur-md border-b border-brand-border">
 <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[64px] flex items-center justify-between gap-4">
 <div className="flex items-center gap-3 min-w-0">
 <Link href="/aluno" className="shrink-0 text-gray-400 hover:text-white transition" title="Voltar">
 <i className="fa-solid fa-arrow-left text-lg"></i>
 </Link>
 <div className="min-w-0">
 <h1 className="font-display text-sm sm:text-base font-bold text-white truncate">{course.title}</h1>
 <span className="text-[11px] text-gray-400 uppercase tracking-wider">{course.category} · {course.hours}h</span>
 </div>
 </div>
 <div className="flex items-center gap-3 shrink-0">
 {certificate && (
 <a
 href={certUrl}
 target="_blank"
 className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400 bg-emerald-500/10 px-3 py-1.5 rounded-full border border-emerald-500/20"
 >
 🎓 Baixar certificado
 </a>
 )}
 <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
 isCompleted
 ? "bg-emerald-500/15 text-emerald-400"
 : "bg-brand-orange/15 text-brand-orange"
 }`}>
 {isCompleted ? "Concluído" : "Em andamento"}
 </span>
 </div>
 </div>
 </header>

 <div className={`flex-1 max-w-7xl mx-auto w-full grid grid-cols-1 gap-0 ${course.modules.length > 0 || assessment ? "lg:grid-cols-[280px_1fr]" : ""}`}>
 <aside className={`border-r border-brand-border bg-brand-deep hidden ${course.modules.length > 0 || assessment ? "lg:block" : ""} overflow-y-auto max-h-[calc(100vh-64px)] sticky top-[64px]`}>
 <div className="p-4">
 {course.modules.length > 0 && <h2 className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-3">Módulos</h2>}
 <nav className="space-y-1">
 {course.modules.map((mod, idx) => (
 <button
 key={mod.id}
 onClick={() => { setActiveModule(idx); setActiveTab("conteudo"); }}
 className={`w-full text-left px-3 py-2.5 rounded-lg text-sm transition ${
 activeModule === idx && activeTab === "conteudo"
 ? "bg-brand-orange/10 text-brand-orange font-medium"
 : "text-gray-300 hover:bg-white/5 hover:text-white"
 }`}
 >
 <span className="text-xs text-gray-500 mr-2">{String(mod.order).padStart(2, "0")}.</span>
 {mod.title}
 </button>
 ))}
 </nav>

 {assessment && (
 <div className="mt-6 pt-4 border-t border-brand-border">
 <button
 onClick={() => setActiveTab("avaliacao")}
 className={`w-full text-left px-3 py-2.5 rounded-lg text-sm transition flex items-center gap-2 ${
 activeTab === "avaliacao"
 ? "bg-brand-orange/10 text-brand-orange font-medium"
 : "text-gray-300 hover:bg-white/5 hover:text-white"
 }`}
 >
 <i className="fa-solid fa-clipboard-check"></i>
 Avaliação Final
 {attempts.length > 0 && (
 <span className={`ml-auto text-[10px] px-1.5 py-0.5 rounded-full ${
 attempts[0].passed ? "bg-emerald-500/20 text-emerald-400" : "bg-red-500/20 text-red-400"
 }`}>
 {attempts[0].score}%
 </span>
 )}
 </button>
 </div>
 )}
 </div>
 </aside>

 <div className={`lg:hidden border-b border-brand-border bg-brand-deep p-3 overflow-x-auto ${course.modules.length > 0 || assessment ? "" : "hidden"}`}>
 <div className="flex gap-2 min-w-max">
 {course.modules.map((mod, idx) => (
 <button
 key={mod.id}
 onClick={() => { setActiveModule(idx); setActiveTab("conteudo"); }}
 className={`px-3 py-2 rounded-lg text-xs font-medium whitespace-nowrap transition ${
 activeModule === idx && activeTab === "conteudo"
 ? "bg-brand-orange text-white"
 : "bg-brand-card border border-brand-border text-gray-300"
 }`}
 >
 {String(mod.order).padStart(2, "0")}. {mod.title}
 </button>
 ))}
 {assessment && (
 <button
 onClick={() => setActiveTab("avaliacao")}
 className={`px-3 py-2 rounded-lg text-xs font-medium whitespace-nowrap transition ${
 activeTab === "avaliacao"
 ? "bg-brand-orange text-white"
 : "bg-brand-card border border-brand-border text-gray-300"
 }`}
 >
 📝 Avaliação
 </button>
 )}
 </div>
 </div>

 <main className="p-6 sm:p-8 lg:p-10 overflow-y-auto max-h-[calc(100vh-64px)]">
 {activeTab === "conteudo" && (
 <div className="max-w-3xl mb-8 bg-gradient-to-br from-brand-card to-brand-deep border border-brand-orange/40 rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center gap-5">
 <div className="w-14 h-14 rounded-xl bg-red-500/10 text-red-400 flex items-center justify-center text-2xl shrink-0">
 📕
 </div>
 <div className="flex-1 min-w-0">
 <p className="text-xs font-semibold uppercase tracking-wider text-brand-orange">Material do curso</p>
 <h2 className="font-display text-lg font-extrabold text-white mt-1">Apostila completa em PDF</h2>
 <p className="text-sm text-gray-400 mt-1">
 {data.apostila
 ? `Todo o conteúdo do curso de ${course.title}, com módulos, atividades de fixação e orientações para a avaliação final.`
 : "A apostila deste curso está sendo preparada e aparecerá aqui em breve."}
 </p>
 {data.apostila && progresso && progresso.totalPaginas > 0 && (
 <div className="mt-3">
 <div className="flex justify-between text-xs text-gray-300 mb-1">
 <span>Progresso de estudo · {progresso.paginasConcluidas} de {progresso.totalPaginas} páginas</span>
 <b className="text-brand-amber">{progresso.percentual}%</b>
 </div>
 <div className="h-2 rounded-full bg-white/10 overflow-hidden"><div className="h-full bg-gradient-brand" style={{ width: `${progresso.percentual}%` }} /></div>
 <p className="text-[11px] text-gray-500 mt-1">
 {progresso.percentual >= 100 ? "Leitura concluída! Você já pode fazer a avaliação final." : `Faltam cerca de ${progresso.minutosRestantes} min de leitura. O progresso conta apenas a leitura feita na plataforma.`}
 </p>
 </div>
 )}
 </div>
 {data.apostila && (
 <div className="flex sm:flex-col gap-2 shrink-0">
 <Link
 href={`/aluno/apostila/${course.slug}`}
 className="bg-gradient-brand text-white font-semibold text-sm px-5 py-2.5 rounded-xl text-center shadow-lg shadow-brand-orange/25"
 >
 {progresso && progresso.percentual > 0 ? "Continuar estudando" : "Começar a estudar"}
 </Link>
 <a
 href={`/api/aluno/apostila/${course.slug}?baixar=1`}
 className="border border-brand-border text-gray-200 hover:text-white text-sm px-5 py-2.5 rounded-xl text-center"
 >
 Baixar PDF
 </a>
 </div>
 )}
 </div>
 )}

 {activeTab === "conteudo" && (
 <div className="max-w-3xl mb-8 bg-brand-card border border-brand-border rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center gap-5">
 <div className="w-14 h-14 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center text-2xl shrink-0">{certificate ? "🎓" : prova.aprovado ? "🏅" : prova.liberada ? "📝" : "🔒"}</div>
 <div className="flex-1 min-w-0">
 <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">Etapa final</p>
 <h2 className="font-display text-lg font-extrabold text-white mt-1">
 {certificate ? "Certificado emitido" : prova.aprovado ? "Aprovado! Emita seu certificado" : "Avaliação final"}
 </h2>
 <p className="text-sm text-gray-400 mt-1">
 {certificate
 ? `Código ${certificate.code}. Qualquer pessoa pode conferir a autenticidade pelo QR Code impresso no certificado.`
 : prova.aprovado
 ? `Você foi aprovado com ${prova.melhorNota}% de aproveitamento. Agora é só emitir o seu certificado.`
 : assessment
 ? `${assessment.totalQuestoes} questões de múltipla escolha, corrigidas na hora. Nota mínima: ${assessment.minScore}%. ${prova.liberada ? "A avaliação já está liberada para você." : prova.motivo ?? ""}`
 : "A avaliação deste curso estará disponível em breve."}
 </p>
 </div>
 {certificate ? (
 <a href={certUrl} target="_blank" className="shrink-0 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm px-5 py-2.5 rounded-xl text-center">
 Baixar certificado (PDF)
 </a>
 ) : assessment && (prova.aprovado || prova.liberada) ? (
 <button onClick={() => setActiveTab("avaliacao")} className="shrink-0 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm px-5 py-2.5 rounded-xl text-center">
 {prova.aprovado ? "Emitir certificado" : "Fazer avaliação"}
 </button>
 ) : null}
 </div>
 )}

 {activeTab === "conteudo" && currentModule && (
 <div className="max-w-3xl">
 <div className="mb-6">
 <span className="text-xs font-semibold uppercase tracking-wider text-brand-orange">
 Módulo {String(currentModule.order).padStart(2, "0")}
 </span>
 <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white mt-2">
 {currentModule.title}
 </h2>
 </div>

 {currentModule.content && (
 <div className="prose prose-invert prose-lg max-w-none mb-8">
 <div className="text-gray-300 leading-relaxed whitespace-pre-line">
 {currentModule.content}
 </div>
 </div>
 )}

 {currentModule.pdfUrl && (
 <div className="bg-brand-card border border-brand-border rounded-xl p-5 flex items-center gap-4 mb-8">
 <div className="w-12 h-12 rounded-lg bg-red-500/10 text-red-400 flex items-center justify-center text-xl shrink-0">
 <i className="fa-solid fa-file-pdf"></i>
 </div>
 <div className="flex-1 min-w-0">
 <p className="text-white font-medium text-sm">Apostila do Módulo</p>
 <p className="text-gray-400 text-xs mt-0.5 truncate">Material complementar em PDF</p>
 </div>
 <a
 href={currentModule.pdfUrl}
 target="_blank"
 rel="noopener"
 className="shrink-0 bg-brand-orange/10 hover:bg-brand-orange/20 text-brand-orange font-semibold text-xs px-4 py-2 rounded-lg transition"
 >
 Baixar PDF
 </a>
 </div>
 )}

 {currentModule.lessons.length > 0 && (
 <div className="space-y-4">
 <h3 className="font-display text-lg font-bold text-white">Aulas deste módulo</h3>
 {currentModule.lessons.map((lesson) => (
 <div key={lesson.id} className="bg-brand-card border border-brand-border rounded-xl p-5">
 <div className="flex items-start gap-3">
 <div className="w-8 h-8 rounded-lg bg-brand-soft text-gray-400 flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
 {lesson.order}
 </div>
 <div className="flex-1">
 <h4 className="text-white font-semibold text-sm">{lesson.title}</h4>
 {lesson.content && (
 <p className="text-gray-400 text-sm mt-2 leading-relaxed whitespace-pre-line">
 {lesson.content}
 </p>
 )}
 </div>
 </div>
 </div>
 ))}
 </div>
 )}

 <div className="flex items-center justify-between mt-10 pt-6 border-t border-brand-border">
 <button
 onClick={() => setActiveModule(Math.max(0, activeModule - 1))}
 disabled={activeModule === 0}
 className="text-sm font-medium text-gray-400 hover:text-white transition disabled:opacity-30 disabled:cursor-not-allowed"
 >
 ← Módulo anterior
 </button>
 {activeModule < course.modules.length - 1 ? (
 <button
 onClick={() => setActiveModule(activeModule + 1)}
 className="text-sm font-medium text-brand-orange hover:text-brand-amber transition"
 >
 Próximo módulo →
 </button>
 ) : assessment ? (
 <button
 onClick={() => setActiveTab("avaliacao")}
 className="bg-gradient-brand text-white font-semibold text-sm px-5 py-2.5 rounded-xl shadow-lg shadow-brand-orange/25 transition"
 >
 Ir para Avaliação Final →
 </button>
 ) : null}
 </div>
 </div>
 )}

 {activeTab === "avaliacao" && assessment && (
 <div className="max-w-3xl">
 <div className="mb-8">
 <span className="text-xs font-semibold uppercase tracking-wider text-brand-orange">
 Avaliação Final
 </span>
 <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white mt-2">
 Prova de Conhecimentos
 </h2>
 <p className="text-gray-400 mt-2">
 {assessment.totalQuestoes} questões de múltipla escolha, corrigidas automaticamente.
 Aproveitamento mínimo: <strong className="text-white">{assessment.minScore}%</strong>. Ao ser aprovado, você mesmo emite o seu certificado.
 </p>
 </div>

 {attempts.length > 0 && (
 <div className="mb-8 bg-brand-card border border-brand-border rounded-xl p-5">
 <h3 className="text-sm font-semibold text-white mb-3">Histórico de tentativas</h3>
 <div className="space-y-2">
 {attempts.map((attempt) => (
 <div key={attempt.id} className="flex items-center justify-between text-sm">
 <span className="text-gray-400">Tentativa {attempt.attemptNumber}</span>
 <div className="flex items-center gap-3">
 <span className="text-gray-400 text-xs">
 {new Date(attempt.completedAt).toLocaleDateString("pt-BR")}
 </span>
 <span className={`font-bold ${attempt.passed ? "text-emerald-400" : "text-red-400"}`}>
 {attempt.score}%
 </span>
 <span className={`text-xs px-2 py-0.5 rounded-full ${
 attempt.passed ? "bg-emerald-500/15 text-emerald-400" : "bg-red-500/15 text-red-400"
 }`}>
 {attempt.passed ? "Aprovado" : "Reprovado"}
 </span>
 </div>
 </div>
 ))}
 </div>
 </div>
 )}

 {lastResult && (
 <div className={`mb-8 rounded-xl p-6 text-center border ${
 lastResult.passed
 ? "bg-emerald-500/10 border-emerald-500/30"
 : "bg-red-500/10 border-red-500/30"
 }`}>
 <div className="text-4xl mb-3">{lastResult.passed ? "🎉" : "📚"}</div>
 <h3 className={`font-display text-xl font-bold ${lastResult.passed ? "text-emerald-400" : "text-red-400"}`}>
 {lastResult.passed ? "Parabéns! Você foi aprovado!" : "Não foi desta vez..."}
 </h3>
 <p className="text-white font-bold text-2xl mt-2">{lastResult.score}%</p>
 {lastResult.total ? <p className="text-gray-300 text-sm">{lastResult.acertos} de {lastResult.total} questões corretas</p> : null}
 <p className="text-gray-400 text-sm mt-1">
 {lastResult.passed
 ? certificate ? "Seu certificado já foi emitido." : "Emita agora o seu certificado logo abaixo."
 : `Você precisa de pelo menos ${assessment.minScore}% para ser aprovado. Revise a apostila e tente novamente.`}
 </p>
 </div>
 )}

 {certificate && (
 <div className="mb-8 bg-gradient-to-br from-emerald-500/10 to-emerald-500/5 border border-emerald-500/25 rounded-xl p-6 text-center">
 <div className="text-4xl mb-3">🎓</div>
 <h3 className="font-display text-lg font-bold text-white">Certificado emitido!</h3>
 <p className="text-gray-400 text-sm mt-1 mb-4">
 Código de autenticidade: <code className="text-emerald-400 font-mono text-xs">{certificate.code}</code>
 </p>
 <div className="flex flex-col sm:flex-row gap-2 justify-center">
 <a href={certUrl} target="_blank" className="inline-flex justify-center items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm px-5 py-2.5 rounded-xl transition">
 Baixar certificado (PDF)
 </a>
 <Link href={`/verificar-certificado?code=${encodeURIComponent(certificate.code)}`} target="_blank" className="inline-flex justify-center items-center gap-2 border border-brand-border text-gray-200 hover:text-white text-sm px-5 py-2.5 rounded-xl">
 Ver página de verificação
 </Link>
 </div>
 </div>
 )}

 {prova.aprovado && !certificate && (
 <form onSubmit={emitirCertificado} className="mb-8 bg-brand-card border border-emerald-500/30 rounded-xl p-5 sm:p-6 space-y-4">
 <div>
 <h3 className="font-display text-lg font-bold text-white">Emitir meu certificado</h3>
 <p className="text-gray-400 text-sm mt-1">Confira com atenção: o nome e o CPF ficam gravados no certificado e não podem ser alterados depois.</p>
 </div>
 <div>
 <label className="block text-sm font-medium text-gray-300 mb-1.5">Nome completo (como deve aparecer no certificado)</label>
 <input value={certNome} onChange={(e) => setCertNome(e.target.value)} required minLength={5} maxLength={120} className="w-full bg-brand-dark border border-brand-border focus:border-brand-orange rounded-xl px-4 py-3 text-sm text-white outline-none" />
 </div>
 <div>
 <label className="block text-sm font-medium text-gray-300 mb-1.5">CPF</label>
 <input value={certCpf} onChange={(e) => setCertCpf(e.target.value)} required inputMode="numeric" maxLength={14} placeholder="000.000.000-00" className="w-full bg-brand-dark border border-brand-border focus:border-brand-orange rounded-xl px-4 py-3 text-sm text-white outline-none" />
 </div>
 <label className="flex items-start gap-2 text-sm text-gray-300">
 <input type="checkbox" checked={certOk} onChange={(e) => setCertOk(e.target.checked)} className="mt-1 accent-brand-orange" />
 Confirmo que o nome e o CPF estão corretos.
 </label>
 {certErro && <p className="text-sm text-red-400">{certErro}</p>}
 <button type="submit" disabled={emitindo} className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-500 text-white font-semibold px-6 py-3 rounded-xl disabled:opacity-60">
 {emitindo ? "Emitindo..." : "Emitir certificado"}
 </button>
 </form>
 )}

 {!prova.aprovado && !prova.liberada && (
 <div className="mb-8 bg-brand-card border border-brand-border rounded-xl p-6 text-center">
 <div className="text-4xl mb-3">🔒</div>
 <h3 className="font-display text-lg font-bold text-white">Avaliação ainda não liberada</h3>
 <p className="text-gray-400 text-sm mt-2">{prova.motivo}</p>
 {data.apostila && (prova.percentualEstudo ?? 100) < 100 && (
 <Link href={`/aluno/apostila/${course.slug}`} className="mt-4 inline-flex bg-gradient-brand text-white font-semibold text-sm px-5 py-2.5 rounded-xl">
 Continuar estudando
 </Link>
 )}
 </div>
 )}

 {prova.liberada && !prova.aprovado && assessment.questions.length > 0 && (
 <div className="space-y-6">
 {assessment.questions.map((q, qIdx) => (
 <div key={qIdx} className="bg-brand-card border border-brand-border rounded-xl p-5 sm:p-6">
 <p className="text-white font-medium text-sm mb-4">
 <span className="text-brand-orange font-bold mr-2">{qIdx + 1}.</span>
 {q.question}
 </p>
 <div className="space-y-2">
 {q.options.map((option, optIdx) => (
 <label
 key={optIdx}
 className={`flex items-start gap-3 p-3 rounded-lg cursor-pointer transition border ${
 answers[qIdx] === optIdx
 ? "border-brand-orange bg-brand-orange/10"
 : "border-transparent hover:bg-white/5"
 }`}
 >
 <input
 type="radio"
 name={`question-${qIdx}`}
 value={optIdx}
 checked={answers[qIdx] === optIdx}
 onChange={() => setAnswers({ ...answers, [qIdx]: optIdx })}
 className="mt-1 accent-brand-orange"
 />
 <span className="text-sm text-gray-300">{option}</span>
 </label>
 ))}
 </div>
 </div>
 ))}

 <div className="pt-4">
 <button
 onClick={handleSubmitAssessment}
 disabled={submitting}
 className="w-full sm:w-auto bg-gradient-brand text-white font-semibold px-8 py-3.5 rounded-xl shadow-lg shadow-brand-orange/25 transition disabled:opacity-60 disabled:cursor-not-allowed"
 >
 {submitting ? "Enviando..." : "Enviar Avaliação"}
 </button>
 <p className="text-xs text-gray-500 mt-3">
 Ao enviar, sua nota é calculada na hora. Se não atingir a nota mínima, você pode refazer a avaliação após 30 minutos (até 5 tentativas por dia).
 </p>
 </div>
 </div>
 )}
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
 <div className="min-h-screen flex items-center justify-center bg-brand-dark">
 <div className="text-center">
 <div className="w-12 h-12 border-4 border-brand-orange/30 border-t-brand-orange rounded-full animate-spin mx-auto"></div>
 <p className="mt-4 text-gray-400 text-sm">Carregando curso...</p>
 </div>
 </div>
 }
 >
 <CursoDetailContent />
 </Suspense>
 );
}