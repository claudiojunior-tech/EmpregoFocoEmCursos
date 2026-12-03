"use client";

import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Link from "next/link";

interface Enrollment {
 id: string;
 status: string;
 course: {
 id: string;
 title: string;
 hours: number;
 category: string;
 icon: string;
 image: string | null;
 slug: string;
 };
 completedAt: string | null;
 progresso: number | null;
}

export default function AlunoPage() {
 const { data: session, status } = useSession();
 const router = useRouter();
 const [enrollments, setEnrollments] = useState<Enrollment[]>([]);
 const [loading, setLoading] = useState(true);

 useEffect(() => {
 if (status === "unauthenticated") {
 router.push("/login");
 return;
 }

 if (status === "authenticated") {
 fetchEnrollments();
 }
 }, [status, router]);

 async function fetchEnrollments() {
 try {
 // Confere no gateway se algum pagamento pendente já foi confirmado (caso o aviso automático atrase)
 await fetch("/api/pagamentos/sincronizar", { method: "POST" }).catch(() => {});
 const res = await fetch("/api/aluno/enrollments");
 if (res.ok) {
 const data = await res.json();
 setEnrollments(data);
 }
 } catch (error) {
 console.error("Erro ao carregar matrículas:", error);
 } finally {
 setLoading(false);
 }
 }

 if (status === "loading" || loading) {
 return (
 <div className="min-h-screen flex items-center justify-center">
 <div className="text-center">
 <div className="w-12 h-12 border-4 border-brand-orange/30 border-t-brand-orange rounded-full animate-spin mx-auto"></div>
 <p className="mt-4 text-gray-400 text-sm">Carregando...</p>
 </div>
 </div>
 );
 }

 return (
 <div className="min-h-screen flex flex-col">
 {/* Header da Área do Aluno */}
 <header className="sticky top-0 z-40 bg-brand-dark/90 backdrop-blur-md border-b border-brand-border">
 <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-[64px] py-2 flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
 <Link href="/aluno" className="flex items-center gap-3 shrink-0">
 <div className="w-11 h-11 rounded-xl bg-gradient-brand flex items-center justify-center shadow-lg shadow-brand-orange/25">
 <span className="text-white text-lg font-bold">🎓</span>
 </div>
 <div className="leading-none">
 <span className="block font-display text-lg font-black tracking-tight text-white">
 EMPREGO <span className="font-script text-brand-amber font-normal text-xl">Em Foco</span>
 </span>
 <span className="block text-[10px] font-semibold tracking-[0.35em] text-gray-400 uppercase mt-0.5">Área do Aluno</span>
 </div>
 </Link>

 <div className="flex flex-wrap items-center gap-1 sm:gap-4">
 <div className="hidden sm:block text-right">
 <p className="text-sm font-medium text-white">{session?.user?.name}</p>
 <p className="text-xs text-gray-400">{session?.user?.email}</p>
 </div>
 <Link href="/#cursos" className="text-xs sm:text-sm text-gray-300 hover:text-white transition px-2 sm:px-3 py-2">Cursos</Link>
 <Link href="/aluno/senha" className="text-xs sm:text-sm text-gray-400 hover:text-white transition px-2 sm:px-3 py-2">Minha senha</Link>
 {session?.user?.role === "ADMIN" && (
 <Link href="/admin" className="text-xs sm:text-sm font-semibold text-brand-orange hover:text-brand-amber transition px-2 sm:px-3 py-2">
 Painel admin
 </Link>
 )}
 <button
 onClick={() => signOut({ callbackUrl: "/" })}
 className="text-xs sm:text-sm font-medium text-gray-400 hover:text-white transition px-2 sm:px-3 py-2"
 >
 Sair
 </button>
 </div>
 </div>
 </header>

 {/* Conteúdo Principal */}
 <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full">
 <div className="mb-8">
 <h1 className="font-display text-3xl font-extrabold text-white">Meus Cursos</h1>
 <p className="text-gray-400 mt-2">Acesse suas apostilas, atividades e acompanhe seu progresso.</p>
 </div>

 {enrollments.length === 0 ? (
 <div className="bg-brand-card border border-brand-border rounded-2xl p-12 text-center">
 <div className="w-20 h-20 mx-auto rounded-3xl bg-brand-soft flex items-center justify-center text-4xl mb-6">
 📚
 </div>
 <h2 className="font-display text-xl font-bold text-white">Nenhum curso matriculado</h2>
 <p className="text-gray-400 mt-2 max-w-md mx-auto">
 Você ainda não está matriculado em nenhum curso. Escolha um curso no catálogo e faça a compra direto pelo site (Pix, cartão ou boleto). O acesso é liberado automaticamente.
 </p>
 <a
 href="/#cursos"
 target="_blank"
 rel="noopener"
 className="mt-6 inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold px-6 py-3 rounded-xl transition"
 >
 Ver catálogo de cursos
 </a>
 </div>
 ) : (
 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
 {enrollments.map((enrollment) => (
 <Link
 key={enrollment.id}
 href={enrollment.status === "PENDENTE" || enrollment.status === "CANCELADO" ? `/comprar/${enrollment.course.slug}` : `/aluno/curso/${enrollment.course.id}`}
 className="group bg-brand-card border border-brand-border rounded-2xl overflow-hidden hover:border-brand-orange/50 transition-all duration-300 hover:shadow-lg hover:shadow-brand-orange/10"
 >
 <div className="aspect-video bg-brand-soft relative overflow-hidden">
 {enrollment.course.image ? (
 <img
 src={enrollment.course.image}
 alt={enrollment.course.title}
 className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
 />
 ) : (
 <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-brand-card to-brand-deep">
 <span className="text-5xl">📖</span>
 </div>
 )}
 {enrollment.status === "CONCLUIDO" && (
 <div className="absolute inset-0 bg-emerald-500/20 flex items-center justify-center">
 <span className="bg-emerald-500 text-white text-xs font-bold px-3 py-1.5 rounded-full">
 ✓ Concluído
 </span>
 </div>
 )}
 </div>
 <div className="p-5">
 <span className="text-[11px] font-semibold uppercase tracking-wider text-brand-amber">
 {enrollment.course.category}
 </span>
 <h3 className="font-display text-lg font-bold text-white mt-1.5 leading-snug">
 {enrollment.course.title}
 </h3>
 <div className="flex items-center gap-4 mt-4 text-xs text-gray-400">
 <span>⏱ {enrollment.course.hours} horas</span>
 <span>📜 Certificado</span>
 </div>
 {enrollment.progresso !== null && enrollment.status !== "PENDENTE" && (
 <div className="mt-4">
 <div className="flex justify-between text-[11px] text-gray-400 mb-1"><span>Progresso de estudo</span><b className="text-brand-amber">{enrollment.progresso}%</b></div>
 <div className="h-1.5 rounded-full bg-white/10 overflow-hidden"><div className="h-full bg-gradient-brand" style={{ width: `${enrollment.progresso}%` }} /></div>
 </div>
 )}
 <div className="mt-4 pt-4 border-t border-brand-border flex items-center justify-between">
 <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
 enrollment.status === "ATIVO"
 ? "bg-brand-orange/15 text-brand-orange"
 : enrollment.status === "CONCLUIDO"
 ? "bg-emerald-500/15 text-emerald-400"
 : "bg-gray-500/15 text-gray-400"
 }`}>
 {enrollment.status === "ATIVO" ? "Em andamento" : enrollment.status === "CONCLUIDO" ? "Concluído" : enrollment.status === "CANCELADO" ? "Acesso encerrado" : "Aguardando pagamento"}
 </span>
 <span className="text-brand-orange text-sm font-semibold group-hover:translate-x-1 transition-transform">
 {enrollment.status === "PENDENTE" ? "Concluir pagamento →" : "Acessar →"}
 </span>
 </div>
 </div>
 </Link>
 ))}
 </div>
 )}
 </main>

 {/* Footer */}
 <footer className="bg-brand-deep border-t border-brand-border text-sm text-gray-400 mt-auto">
 <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center">
 <p>© 2026 Emprego Em Foco Cursos · CNPJ 70.376.613/0001-03. Todos os direitos reservados.</p>
 </div>
 </footer>
 </div>
 );
}