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
 metadataBase: new URL("https://www.empregoemfococursos.com.br"),
 // Imagem que aparece quando o link é compartilhado (WhatsApp, Instagram, Facebook)
 openGraph: {
 type: "website",
 siteName: "Emprego Em Foco Cursos",
 locale: "pt_BR",
 title: "Emprego Em Foco Cursos | Cursos 100% online com certificado",
 description: "Matrículas abertas! Cursos 100% online com certificado por apenas R$ 35,90.",
 images: [{ url: "/img/og-emprego-em-foco-cursos.jpg", width: 1200, height: 630, alt: "Logo da Emprego Em Foco Cursos" }],
 },
 twitter: { card: "summary_large_image", images: ["/img/og-emprego-em-foco-cursos.jpg"] },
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