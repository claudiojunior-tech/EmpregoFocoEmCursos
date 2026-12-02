import Link from "next/link";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-brand-dark/90 backdrop-blur-md border-b border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-3 shrink-0" aria-label="Emprego Em Foco Cursos - início">
            <div className="w-11 h-11 rounded-xl bg-gradient-brand flex items-center justify-center shadow-lg shadow-brand-orange/25">
              <span className="text-white text-lg font-bold">🎓</span>
            </div>
            <div className="leading-none">
              <span className="block font-display text-lg sm:text-xl font-black tracking-tight text-white">
                EMPREGO <span className="font-script text-brand-amber font-normal text-xl sm:text-2xl">Em Foco</span>
              </span>
              <span className="block text-[10px] font-semibold tracking-[0.35em] text-gray-400 uppercase mt-0.5">Cursos</span>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-8 text-sm font-medium text-gray-300">
            <a href="#cursos" className="hover:text-white transition">Cursos</a>
            <a href="#como-funciona" className="hover:text-white transition">Como funciona</a>
            <a href="#certificado" className="hover:text-white transition">Certificado</a>
          </nav>

          <div className="flex items-center gap-3">
            <Link href="/login" className="text-sm font-medium text-gray-300 hover:text-white transition px-3 py-2">
              Entrar
            </Link>
            <a
              href="https://wa.me/5562992896710?text=Olá! Vim pelo site da Emprego Em Foco e gostaria de informações sobre os cursos."
              target="_blank"
              rel="noopener"
              className="bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm px-4 py-2.5 rounded-lg flex items-center gap-2 transition"
            >
              <span className="text-lg">💬</span>
              <span className="hidden sm:inline">Fale com a gente</span>
              <span className="sm:hidden">WhatsApp</span>
            </a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative border-b border-brand-border overflow-hidden py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center lg:text-left">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-gray-200 text-xs font-medium mb-6">
                🏆 Cursos profissionalizantes com certificado de conclusão
              </span>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.4rem] font-extrabold text-white tracking-tight leading-[1.08]">
                Qualificação profissional para conquistar o seu <span className="text-gradient">próximo emprego</span>
              </h1>
              <p className="mt-6 text-base sm:text-lg text-gray-400 leading-relaxed max-w-xl">
                Formações práticas nas áreas que mais contratam — administração, finanças, RH, saúde, informática e operações. Estude 100% online, no seu ritmo, com apostila completa e certificado de conclusão.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3">
                <a href="#cursos" className="w-full sm:w-auto bg-gradient-brand text-white font-semibold px-7 py-3.5 rounded-xl shadow-lg shadow-brand-orange/25 flex items-center justify-center gap-2.5 transition">
                  Ver catálogo de cursos →
                </a>
                <a
                  href="https://wa.me/5562992896710?text=Olá! Vim pelo site da Emprego Em Foco e gostaria de ajuda para escolher um curso."
                  target="_blank"
                  rel="noopener"
                  className="w-full sm:w-auto bg-white/5 hover:bg-white/10 border border-white/15 text-white font-semibold px-7 py-3.5 rounded-xl flex items-center justify-center gap-2.5 transition"
                >
                  💬 Falar com um consultor
                </a>
              </div>
            </div>
            <div className="hidden lg:flex items-center justify-center">
              <div className="relative w-full max-w-md aspect-square rounded-3xl bg-brand-card border border-brand-border flex items-center justify-center">
                <div className="text-center">
                  <div className="w-24 h-24 mx-auto rounded-3xl bg-gradient-brand flex items-center justify-center text-white text-5xl shadow-2xl shadow-brand-orange/30">
                    🎓
                  </div>
                  <p className="mt-6 font-display font-extrabold text-white text-2xl">+16 cursos</p>
                  <p className="text-gray-400 mt-2">com certificado incluso</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-b border-brand-border bg-brand-deep py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 sm:grid-cols-4 gap-6">
          {[
            { label: "Cursos disponíveis", value: "16" },
            { label: "Carga horária", value: "100h" },
            { label: "Investimento", value: "R$ 35,90" },
            { label: "Ao concluir", value: "Certificado" },
          ].map((stat) => (
            <div key={stat.label} className="border-l-2 border-brand-orange pl-3">
              <dt className="text-xs text-gray-400">{stat.label}</dt>
              <dd className="font-display text-2xl font-extrabold text-white">{stat.value}</dd>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-16 lg:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-brand p-8 sm:p-12 text-center shadow-2xl shadow-brand-orange/20">
            <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-white">Pronto para dar o próximo passo na sua carreira?</h2>
            <p className="mt-3 text-white/90 max-w-xl mx-auto">Fale com nossa equipe e descubra o curso ideal para o seu objetivo.</p>
            <a
              href="https://wa.me/5562992896710?text=Olá! Vim pelo site da Emprego Em Foco e quero fazer minha matrícula."
              target="_blank"
              rel="noopener"
              className="mt-7 inline-flex items-center gap-2.5 bg-white text-gray-900 hover:bg-gray-100 font-semibold px-7 py-3.5 rounded-xl shadow-lg transition"
            >
              💬 Matricule-se pelo WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-brand-deep border-t border-brand-border text-sm text-gray-400 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-brand flex items-center justify-center text-white">🎓</div>
              <div className="leading-none">
                <span className="block font-display font-black text-white">EMPREGO <span className="font-script text-brand-amber font-normal text-lg">Em Foco</span></span>
                <span className="block text-[10px] tracking-[0.35em] text-gray-500 mt-0.5">CURSOS</span>
              </div>
            </div>
            <p className="mt-4 leading-relaxed max-w-xs">Mais conhecimento, mais oportunidades. Qualificação profissional 100% online.</p>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-3">Plataforma</h3>
            <ul className="space-y-2">
              <li><Link href="/login" className="hover:text-white transition">Área do aluno</Link></li>
              <li><Link href="/cadastro" className="hover:text-white transition">Criar conta</Link></li>
              <li><Link href="/verificar-certificado" className="hover:text-white transition">Verificar certificado</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-3">Central de matrículas</h3>
            <a href="https://wa.me/5562992896710" target="_blank" rel="noopener" className="inline-flex items-center gap-2 text-white hover:text-emerald-400 transition">
              💬 (62) 99289-6710
            </a>
            <p className="mt-2">Atendimento pelo WhatsApp.</p>
          </div>
        </div>
        <div className="border-t border-brand-border">
          <p className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 text-xs text-gray-500">
            © 2026 Emprego Em Foco Cursos. CNPJ: 70.376.613/0001-03. Todos os direitos reservados.
          </p>
        </div>
      </footer>
    </div>
  );
}