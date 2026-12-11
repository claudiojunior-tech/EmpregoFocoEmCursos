"use client";

import { Suspense, useEffect, useState } from "react";
import { signIn, useSession } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";

function LoginForm() {
 const router = useRouter();
 const searchParams = useSearchParams();
 const [email, setEmail] = useState("");
 const [password, setPassword] = useState("");
 const errorParam = searchParams.get("error");
 const [error, setError] = useState(
 errorParam === "CredentialsSignin"
 ? "Email ou senha incorretos"
 : errorParam
 ? "Não foi possível acessar sua conta agora. Tente novamente em instantes."
 : ""
 );
 const registered = searchParams.get("registered") === "true";
 // Já está logado (login salvo): segue direto, sem pedir a senha de novo
 const { status } = useSession();
 useEffect(() => {
 if (status !== "authenticated") return;
 const cb = searchParams.get("callbackUrl");
 router.replace(cb && cb.startsWith("/") && !cb.startsWith("//") ? cb : "/aluno");
 }, [status, searchParams, router]);
 const [loading, setLoading] = useState(false);

 async function handleSubmit(e: React.FormEvent) {
 e.preventDefault();
 setError("");
 setLoading(true);

 const result = await signIn("credentials", {
 email,
 password,
 redirect: false,
 });

 if (result?.error) {
 setError(result.error === "BLOQUEADO" ? "Muitas tentativas de acesso. Por segurança, aguarde 15 minutos e tente novamente." : "Email ou senha incorretos");
 setLoading(false);
 return;
 }

 // Pede ao navegador para salvar o login (Chrome/Edge/Android mostram "Salvar senha?").
 try {
 const PC = (window as unknown as { PasswordCredential?: new (d: { id: string; password: string; name?: string }) => Credential }).PasswordCredential;
 if (PC && navigator.credentials?.store) await navigator.credentials.store(new PC({ id: email, password, name: email }));
 } catch {}

 // Navegação completa para o proxy já receber o cookie de sessão
 const callbackUrl = searchParams.get("callbackUrl");
 const destino = callbackUrl && callbackUrl.startsWith("/") ? callbackUrl : "/aluno";
 window.location.href = destino;
 }

 return (
 <div className="min-h-screen flex items-center justify-center px-4 py-12">
 <div className="w-full max-w-md">
 <div className="text-center mb-8">
 <Link href="/" className="inline-flex items-center gap-3">
 {/* eslint-disable-next-line @next/next/no-img-element */}
 <img src="/img/logo-emprego-em-foco-cursos.jpg" alt="" width={44} height={44} className="w-11 h-11 rounded-xl object-cover shadow-lg shadow-brand-orange/25" />
 <div className="leading-none text-left">
 <span className="block font-display text-lg font-black tracking-tight text-white">
 EMPREGO <span className="font-script text-brand-amber font-normal text-xl">Em Foco</span>
 </span>
 <span className="block text-[10px] font-semibold tracking-[0.35em] text-gray-400 uppercase mt-0.5">Cursos</span>
 </div>
 </Link>
 <h1 className="font-display text-2xl font-extrabold text-white mt-6">Entrar na plataforma</h1>
 <p className="text-sm text-gray-400 mt-2">Acesse seus cursos, apostilas e certificado.</p>
 </div>

 <form autoComplete="on" onSubmit={handleSubmit} className="bg-brand-card border border-brand-border rounded-2xl p-6 sm:p-8 space-y-5">
 {registered && !error && (
 <div className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-sm rounded-lg px-4 py-3">
 Conta criada com sucesso! Entre com seu email e senha.
 </div>
 )}
 {error && (
 <div className="bg-red-500/10 border border-red-500/30 text-red-400 text-sm rounded-lg px-4 py-3">
 {error}
 </div>
 )}

 <div>
 <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-1.5">Email</label>
 <input
 id="email"
 name="email"
 type="email"
 autoComplete="username"
 inputMode="email"
 required
 value={email}
 onChange={(e) => setEmail(e.target.value)}
 className="w-full bg-brand-dark border border-brand-border focus:border-brand-orange rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 outline-none transition"
 placeholder="seu@email.com"
 />
 </div>

 <div>
 <label htmlFor="password" className="block text-sm font-medium text-gray-300 mb-1.5">Senha</label>
 <input
 id="password"
 name="password"
 type="password"
 autoComplete="current-password"
 required
 value={password}
 onChange={(e) => setPassword(e.target.value)}
 className="w-full bg-brand-dark border border-brand-border focus:border-brand-orange rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 outline-none transition"
 placeholder="Sua senha"
 />
 </div>

 <p className="text-xs text-gray-500 -mt-1">Seu acesso fica salvo neste aparelho por 30 dias. Use "Sair" em computadores compartilhados.</p>

 <button
 type="submit"
 disabled={loading}
 className="w-full bg-gradient-brand text-white font-semibold py-3.5 rounded-xl shadow-lg shadow-brand-orange/25 transition disabled:opacity-60 disabled:cursor-not-allowed"
 >
 {loading ? "Entrando..." : "Entrar"}
 </button>
 </form>

 <p className="text-center text-sm text-gray-400 mt-6">
 Ainda não tem conta?{" "}
 <Link href={`/cadastro${searchParams.get("callbackUrl") ? `?next=${encodeURIComponent(searchParams.get("callbackUrl") || "")}` : ""}`} className="text-brand-orange hover:text-brand-amber font-semibold transition">
 Crie sua conta
 </Link>
 </p>

 <p className="text-center text-xs text-gray-500 mt-4">
 <Link href="/" className="hover:text-gray-300 transition">&larr; Voltar ao site</Link>
 </p>
 </div>
 </div>
 );
}

export default function LoginPage() {
 return (
 <Suspense
 fallback={
 <div className="min-h-screen flex items-center justify-center">
 <div className="w-12 h-12 border-4 border-brand-orange/30 border-t-brand-orange rounded-full animate-spin"></div>
 </div>
 }
 >
 <LoginForm />
 </Suspense>
 );
}