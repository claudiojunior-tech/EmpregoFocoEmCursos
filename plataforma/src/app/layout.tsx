// Layout raiz "transparente": o <html>/<body> da plataforma fica em
// src/app/(plataforma)/layout.tsx. A rota "/" é servida pelo site estático
// (public/index.html) através do rewrite em next.config.ts.
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return children;
}
