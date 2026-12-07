"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { signIn } from "next-auth/react";
import { rastrear } from "@/lib/rastreio-cliente";
import Link from "next/link";

function CadastroForm() {
 const router = useRouter();
 const searchParams = useSearchParams();
 const nextParam = searchParams.get("next");
 const destino = nextParam && nextParam.startsWith("/") && !nextParam.startsWith("//") ? nextParam : "/aluno";
 const [name, setName] = useState("");
 const [email, setEmail] = useState("");
 const [phone, setPhone] = useState("");
 const [password, setPassword] = useState("");
 const [error, setError] = useState("");
 const [loading, setLoading] = useState(false);

 async function handleSubmit(e: React.FormEvent) {
 e.preventDefault();
 setError("");
 setLoading(true);

 try {
 const res = await fetch("/api/auth/register", {
 method: "POST",
 headers: { "Content-Type": "application/json" },
 body: JSON.stringify({ name, email, phone, password }),
 });

 if (!res.ok) {
 const data = await res.json();
 setError(data.error || "Erro ao criar conta");
 setLoading(false);
 return;
 }

 rastrear("CompleteRegistration");
 // Conta criada: entra automaticamente e segue para o destino (ex.: compra do curso)
 const login = await signIn("credentials", { email, password, redirect: false });
 if (login?.error) {
 router.push(`/login?registered=true&callbackUrl=${encodeURIComponent(destino)}`);
 return;
 }
 window.location.href = destino;
 } catch {
 setError("Erro de conexão. Tente novamente.");
 setLoading(false);
 }
 }

 return (
 <div className="min-h-screen flex items-center justify-center px-4 py-12">
 <div className="w-full max-w-md">
 <div className="text-center mb-8">
 <Link href="/" className="inline-flex items-center gap-3">
 <div className="w-11 h-11 rounded-xl bg-gradient-brand flex items-center justify-center shadow-lg shadow-brand-orange/25">
 <i className="fa-solid fa-graduation-cap text-white text-lg" />
 </div>
 <div className="leading-none text-left">
 <span className="block font-display text-lg font-black tracking-tight text-white">
 EMPREGO <span className="font-script text-brand-amber font-normal text-xl">Em Foco</span>
 </span>
 <span className="block text-[10px] font-semibold tracking-[0.35em] text-gray-400 uppercase mt-0.5">Cursos</span>
 </div>
 </Link>
 <h1 className="font-display text-2xl font-extrabold text-white mt-6">Criar sua conta</h1>
 <p className="text-sm text-gray-400 mt-2">Cadastre-se para acessar seus cursos e certificado.</p>
 </div>

 <form onSubmit={handleSubmit} className="bg-brand-card border border-brand-border rounded-2xl p-6 sm:p-8 space-y-5">
 {error && (
 <div className="bg-red-500/10 border border-red-500/30 text-red-400 text-sm rounded-lg px-4 py-3">
 {error}
 </div>
 )}

 <div>
 <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-1.5">Nome completo</label>
 <input
 id="name"
 name="name"
 autoComplete="name"
 type="text"
 required
 minLength={3}
 value={name}
 onChange={(e) => setName(e.target.value)}
 className="w-full bg-brand-dark border border-brand-border focus:border-brand-orange rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 outline-none transition"
 placeholder="Seu nome completo"
 />
 </div>

 <div>
 <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-1.5">Email</label>
 <input
 id="email"
 name="email"
 autoComplete="username"
 type="email"
 required
 value={email}
 onChange={(e) => setEmail(e.target.value)}
 className="w-full bg-brand-dark border border-brand-border focus:border-brand-orange rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 outline-none transition"
 placeholder="seu@email.com"
 />
 </div>

 <div>
 <label htmlFor="phone" className="block text-sm font-medium text-gray-300 mb-1.5">Telefone / WhatsApp <span className="text-gray-500">(opcional)</span></label>
 <input
 id="phone"
 name="phone"
 autoComplete="tel"
 type="tel"
 value={phone}
 onChange={(e) => setPhone(e.target.value)}
 className="w-full bg-brand-dark border border-brand-border focus:border-brand-orange rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 outline-none transition"
 placeholder="(62) 99999-9999"
 />
 </div>

 <div>
 <label htmlFor="password" className="block text-sm font-medium text-gray-300 mb-1.5">Senha</label>
 <input
 id="password"
 name="password"
 autoComplete="new-password"
 type="password"
 required
 minLength={8}
 value={password}
 onChange={(e) => setPassword(e.target.value)}
 className="w-full bg-brand-dark border border-brand-border focus:border-brand-orange rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 outline-none transition"
 placeholder="Mínimo 8 caracteres, com letras e números"
 />
 </div>

 <button
 type="submit"
 disabled={loading}
 className="w-full bg-gradient-brand text-white font-semibold py-3.5 rounded-xl shadow-lg shadow-brand-orange/25 transition disabled:opacity-60 disabled:cursor-not-allowed"
 >
 {loading ? "Criando conta..." : "Criar conta"}
 </button>
 </form>

 <p className="text-center text-sm text-gray-400 mt-6">
 Já tem conta?{" "}
 <Link href={`/login${nextParam ? `?callbackUrl=${encodeURIComponent(destino)}` : ""}`} className="text-brand-orange hover:text-brand-amber font-semibold transition">
 Entrar
 </Link>
 </p>

 <p className="text-center text-xs text-gray-500 mt-4">
 <Link href="/" className="hover:text-gray-300 transition">&larr; Voltar ao site</Link>
 </p>
 </div>
 </div>
 );
}

export default function CadastroPage() {
 return (
 <Suspense fallback={<div className="min-h-screen" />}>
 <CadastroForm />
 </Suspense>
 );
}
