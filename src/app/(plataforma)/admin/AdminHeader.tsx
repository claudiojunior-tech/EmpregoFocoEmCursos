"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut, useSession } from "next-auth/react";

export function AdminHeader() {
  const pathname = usePathname();
  const { data: session } = useSession();
  const links = [
    { href: "/admin", label: "Liberar acesso e matrículas" },
    { href: "/admin/apostilas", label: "Apostilas (PDF)" },
    { href: "/admin/provas", label: "Provas e certificados" },
    { href: "/admin/reembolsos", label: "Garantia 7 dias" },
  ];
  return (
    <header className="sticky top-0 z-40 bg-brand-dark/95 backdrop-blur-md border-b border-brand-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-[64px] py-2 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-brand flex items-center justify-center text-white">🎓</div>
          <div className="leading-tight">
            <p className="font-display font-black text-white text-sm">EMPREGO EM FOCO CURSOS</p>
            <p className="text-[10px] tracking-[0.25em] uppercase text-brand-amber font-semibold">Painel administrativo</p>
          </div>
        </div>
        <nav className="flex flex-wrap items-center gap-1">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`text-sm px-3 py-2 rounded-lg transition ${
                pathname === l.href ? "bg-brand-orange/15 text-brand-orange font-semibold" : "text-gray-300 hover:text-white hover:bg-white/5"
              }`}
            >
              {l.label}
            </Link>
          ))}
          <Link href="/aluno" className="text-sm px-3 py-2 rounded-lg text-gray-400 hover:text-white">Área do aluno</Link>
          <Link href="/aluno/senha" className="text-sm px-3 py-2 rounded-lg text-gray-400 hover:text-white">Minha senha</Link>
          <button onClick={() => signOut({ callbackUrl: "/login" })} className="text-sm px-3 py-2 text-gray-400 hover:text-white">
            Sair{session?.user?.name ? ` (${session.user.name.split(" ")[0]})` : ""}
          </button>
        </nav>
      </div>
      {session?.user?.senhaFraca && (
        <div className="bg-red-600 text-white text-sm text-center px-4 py-2">
          ⚠️ Sua senha de administradora é a senha padrão e não é segura. <Link href="/aluno/senha" className="underline font-semibold">Troque agora</Link>.
        </div>
      )}
    </header>
  );
}
