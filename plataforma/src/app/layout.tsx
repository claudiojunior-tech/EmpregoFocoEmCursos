import fs from "fs";
import path from "path";

export default function RootLayout({ children }: { children: React.ReactNode }) {
 // Se há children (rotas da plataforma), renderiza normalmente
 // Se não há children (rota /), o page.tsx da raiz serve o HTML estático
 return <>{children}</>;
}