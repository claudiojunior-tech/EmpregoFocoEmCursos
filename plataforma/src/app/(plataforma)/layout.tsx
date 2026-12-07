import type { Metadata } from "next";
import { Inter, Montserrat, Kaushan_Script } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";
import { Suspense } from "react";
import { Rastreamento } from "./Rastreamento";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const montserrat = Montserrat({ subsets: ["latin"], variable: "--font-display" });
const kaushan = Kaushan_Script({ weight: "400", subsets: ["latin"], variable: "--font-script" });

export const metadata: Metadata = {
 title: "Emprego Em Foco Cursos | Plataforma de Ensino",
 description: "Plataforma de cursos profissionalizantes 100% online com certificado de conclusão.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
 return (
 <html lang="pt-BR" className={`${inter.variable} ${montserrat.variable} ${kaushan.variable}`}>
 <head>
 <meta name="theme-color" content="#0B0D12" />
 <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css" />
 </head>
 <body className="antialiased font-sans selection:bg-brand-orange selection:text-white">
 <Providers>{children}</Providers>
 <Suspense fallback={null}><Rastreamento /></Suspense>
 </body>
 </html>
 );
}