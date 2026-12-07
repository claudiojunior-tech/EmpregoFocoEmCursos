"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { GOOGLE_ADS_IDS, garantirTags } from "@/lib/rastreio-cliente";

// Meta Pixel + Google Ads em todas as páginas da plataforma (menos o painel admin).
export function Rastreamento() {
  const pathname = usePathname();
  const admin = pathname?.startsWith("/admin");

  useEffect(() => {
    if (admin) return;
    garantirTags();
    try { window.fbq?.("track", "PageView"); } catch {}
    try { window.gtag?.("event", "page_view", { page_path: pathname }); } catch {}
  }, [pathname, admin]);

  if (admin) return null;
  return (
    <>
      <Script src="https://connect.facebook.net/en_US/fbevents.js" strategy="afterInteractive" />
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GOOGLE_ADS_IDS[0]}`} strategy="afterInteractive" />
    </>
  );
}
