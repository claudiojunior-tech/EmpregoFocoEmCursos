"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

interface CertificateData {
 studentName: string;
 courseTitle: string;
 hours: number;
 issuedAt: string;
 code: string;
 cpf: string | null;
 nota: number | null;
 inicio: string | null;
 conclusao: string | null;
}

export default function VerificarCertificadoPage() {
 const [code, setCode] = useState("");
 const [loading, setLoading] = useState(false);
 const [result, setResult] = useState<CertificateData | null>(null);
 const [error, setError] = useState("");

 // Link do QR Code: /verificar-certificado?code=...
 useEffect(() => {
 const c = new URLSearchParams(window.location.search).get("code");
 if (c) {
 setCode(c);
 verificar(c);
 }
 }, []);

 async function handleVerify(e: React.FormEvent) {
 e.preventDefault();
 verificar(code);
 }

 async function verificar(valor: string) {
 setError("");
 setResult(null);
 setLoading(true);

 try {
 const res = await fetch(`/api/certificados/verificar?code=${encodeURIComponent(valor.trim())}`);
 if (!res.ok) {
 setError("Certificado não encontrado ou código inválido.");
 setLoading(false);
 return;
 }
 const data = await res.json();
 setResult(data);
 } catch {
 setError("Erro de conexão. Tente novamente.");
 } finally {
 setLoading(false);
 }
 }

 return (
 <div className="min-h-screen flex flex-col">
 {/* Header */}
 <header className="sticky top-0 z-40 bg-brand-dark/90 backdrop-blur-md border-b border-brand-border">
 <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-4">
 <Link href="/" className="flex items-center gap-3 shrink-0">
 {/* eslint-disable-next-line @next/next/no-img-element */}
 <img src="/img/logo-emprego-em-foco-cursos.jpg" alt="" width={44} height={44} className="w-11 h-11 rounded-xl object-cover shadow-lg shadow-brand-orange/25" />
 <div className="leading-none">
 <span className="block font-display text-lg font-black tracking-tight text-white">
 EMPREGO <span className="font-script text-brand-amber font-normal text-xl">Em Foco</span>
 </span>
 <span className="block text-[10px] font-semibold tracking-[0.35em] text-gray-400 uppercase mt-0.5">Cursos</span>
 </div>
 </Link>
 <Link href="/" className="text-sm font-medium text-gray-300 hover:text-white transition">
 ← Voltar ao site
 </Link>
 </div>
 </header>

 {/* Conteúdo */}
 <main className="flex-1 max-w-2xl mx-auto px-4 sm:px-6 py-16 w-full">
 <div className="text-center mb-10">
 <div className="w-16 h-16 mx-auto rounded-2xl bg-brand-orange/10 border border-brand-orange/25 text-brand-amber flex items-center justify-center text-3xl mb-6">
 🔍
 </div>
 <h1 className="font-display text-3xl font-extrabold text-white">Verificar Certificado</h1>
 <p className="text-gray-400 mt-3">
 Insira o código de autenticação impresso no certificado para validar sua autenticidade.
 </p>
 </div>

 <form onSubmit={handleVerify} className="bg-brand-card border border-brand-border rounded-2xl p-6 sm:p-8 space-y-5">
 <div>
 <label htmlFor="code" className="block text-sm font-medium text-gray-300 mb-1.5">
 Código de autenticação
 </label>
 <input
 id="code"
 type="text"
 required
 value={code}
 onChange={(e) => setCode(e.target.value)}
 placeholder="Ex: EFC-2026-ABCD-EFGH"
 className="w-full bg-brand-dark border border-brand-border focus:border-brand-orange rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 outline-none transition font-mono"
 />
 </div>

 <button
 type="submit"
 disabled={loading || !code.trim()}
 className="w-full bg-gradient-brand text-white font-semibold py-3.5 rounded-xl shadow-lg shadow-brand-orange/25 transition disabled:opacity-60 disabled:cursor-not-allowed"
 >
 {loading ? "Verificando..." : "Verificar autenticidade"}
 </button>
 </form>

 {error && (
 <div className="mt-6 bg-red-500/10 border border-red-500/30 text-red-400 text-sm rounded-xl px-6 py-4 text-center">
 ❌ {error}
 </div>
 )}

 {result && (
 <div className="mt-6 bg-emerald-500/10 border border-emerald-500/30 rounded-2xl p-6 sm:p-8">
 <div className="text-center mb-6">
 <div className="w-14 h-14 mx-auto rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-2xl mb-3">
 ✅
 </div>
 <h2 className="font-display text-xl font-bold text-white">Certificado Autêntico</h2>
 <p className="text-sm text-emerald-400 mt-1">Este certificado foi verificado e é válido.</p>
 </div>

 <div className="space-y-4 border-t border-emerald-500/20 pt-6">
 <div>
 <p className="text-xs text-gray-400 uppercase tracking-wider">Aluno</p>
 <p className="text-white font-semibold mt-0.5">{result.studentName}</p>
 </div>
 {result.cpf && (
 <div>
 <p className="text-xs text-gray-400 uppercase tracking-wider">CPF</p>
 <p className="text-white font-semibold mt-0.5">{result.cpf}</p>
 </div>
 )}
 <div>
 <p className="text-xs text-gray-400 uppercase tracking-wider">Curso</p>
 <p className="text-white font-semibold mt-0.5">{result.courseTitle}</p>
 </div>
 <div className="grid grid-cols-2 gap-4">
 <div>
 <p className="text-xs text-gray-400 uppercase tracking-wider">Carga Horária</p>
 <p className="text-white font-semibold mt-0.5">{result.hours} horas</p>
 </div>
 <div>
 <p className="text-xs text-gray-400 uppercase tracking-wider">Data de Emissão</p>
 <p className="text-white font-semibold mt-0.5">
 {new Date(result.issuedAt).toLocaleDateString("pt-BR")}
 </p>
 </div>
 </div>
 {(result.nota != null || result.conclusao) && (
 <div className="grid grid-cols-2 gap-4">
 {result.conclusao && (
 <div>
 <p className="text-xs text-gray-400 uppercase tracking-wider">Período</p>
 <p className="text-white font-semibold mt-0.5">
 {result.inicio ? `${new Date(result.inicio).toLocaleDateString("pt-BR")} a ` : ""}
 {new Date(result.conclusao).toLocaleDateString("pt-BR")}
 </p>
 </div>
 )}
 {result.nota != null && (
 <div>
 <p className="text-xs text-gray-400 uppercase tracking-wider">Avaliação final</p>
 <p className="text-white font-semibold mt-0.5">{result.nota}% de aproveitamento</p>
 </div>
 )}
 </div>
 )}
 <div>
 <p className="text-xs text-gray-400 uppercase tracking-wider">Código de Autenticação</p>
 <p className="text-white font-mono text-sm mt-0.5 break-all">{result.code}</p>
 </div>
 </div>
 </div>
 )}
 </main>

 {/* Footer */}
 <footer className="bg-brand-deep border-t border-brand-border text-sm text-gray-400 mt-auto">
 <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center">
 <p>© 2026 Emprego Em Foco Cursos. CNPJ: 70.376.613/0001-03</p>
 </div>
 </footer>
 </div>
 );
}