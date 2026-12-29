import { getGuide, guides } from "@/data/guides";
import { getService, services } from "@/data/services";
import type { OgCard } from "@/lib/og";
import { siteConfig } from "@/lib/site";
import { SELLING_ENABLED } from "@/lib/site-mode";

/**
 * Paylaşım görsellerinin içerikleri. Görseller statik PNG olarak public/og/<dil>/<anahtar>.png
 * altında durur (LinkedIn gibi tarayıcılar akışla gelen görselleri okuyamıyor).
 * İçerik değişince: `npm run og:export` (yerel sunucu açıkken) görselleri yeniden üretir.
 */
export type OgLang = "en" | "tr";

/** Sayfa yolu → görsel anahtarı. Kendi görseli olmayan sayfalar ana sayfa görselini kullanır. */
export function ogKeyForPath(path: string): string {
  const clean = path.replace(/\/+$/, "");
  if (clean === "/services") return "services";
  if (clean === "/packages") return "packages";
  if (clean === "/book") return "book";
  const m = clean.match(/^\/services\/([^/]+)$/);
  if (m && getService(m[1])) return `service-${m[1]}`;
  const g = clean.match(/^\/guides\/([^/]+)$/);
  if (g && getGuide(g[1])) return `guide-${g[1]}`;
  return "home";
}

export function ogImagePath(lang: OgLang, path: string): string {
  return `/og/${lang}/${ogKeyForPath(path)}.png`;
}

export const ogKeys = ["home", "services", "packages", "book", ...services.map((s) => `service-${s.slug}`), ...guides.map((g) => `guide-${g.slug}`)];

/** 12 Kasım 2026: öz geçmiş kipi (lib/site-mode.ts) — unvan, uzmanlık alanları; satış ve oran yok. */
const cvHome = {
  en: {
    subtitle: "Software Architect",
    tagline: "14+ years · Backend platforms, distributed systems & applied AI · Istanbul",
    chips: ["Architecture & microservices", "Cloud & IoT platforms", "RAG & agent-based AI"],
  },
  tr: {
    subtitle: "Yazılım Mimarı",
    tagline: "14+ yıl · Backend platformları, dağıtık sistemler ve uygulamalı yapay zekâ · İstanbul",
    chips: ["Mimari ve mikroservisler", "Bulut ve IoT platformları", "RAG ve ajan tabanlı yapay zekâ"],
  },
} as const;

const salesHome = {
  en: {
    subtitle: "Finding and fixing business bottlenecks",
    tagline: "Diagnosis first, then a small trial and a measured result",
    chips: ["AI transformation", "Software architecture", "14+ years"],
  },
  tr: {
    subtitle: "İş süreçlerinde darboğaz teşhisi ve çözümü",
    tagline: "Önce teşhis, sonra küçük bir deneme, ölçülen sonuç",
    chips: ["Yapay zekâ dönüşümü", "Yazılım mimarisi", "14+ yıl"],
  },
} as const;

export function ogCardFor(key: string, lang: OgLang): OgCard {
  const tr = lang === "tr";
  const bookChip = tr ? "Görüşme planla → huntayazerturk.com/tr/book" : "Book a call → huntayazerturk.com/book";
  if (key === "services") {
    return {
      kicker: tr ? "HUNTAYAZERTURK.COM · HİZMETLER" : "HUNTAYAZERTURK.COM · SERVICES",
      title: tr ? "Yapay zekâ dönüşümü ve yazılım mimarisi" : "AI transformation & software architecture",
      subtitle: "Huntay AzerTürk",
      tagline: tr ? "Yazılım Mimarı" : "Software Architect",
      chips: [bookChip],
    };
  }
  if (key === "packages") {
    return {
      kicker: tr ? "HUNTAYAZERTURK.COM · PAKETLER" : "HUNTAYAZERTURK.COM · PACKAGES",
      title: tr ? "Paketler ve fiyatlar" : "Packages & pricing",
      subtitle: tr ? "Net kapsam, net fiyat" : "Clear scope, clear price",
      tagline: tr ? "Yapay zekâ dönüşümü ve yazılım mimarisi" : "AI transformation & software architecture",
    };
  }
  if (key === "book") {
    return {
      kicker: tr ? "HUNTAYAZERTURK.COM · GÖRÜŞME" : "HUNTAYAZERTURK.COM · BOOK A CALL",
      title: tr ? "30 dakikalık tanışma görüşmesi" : "30-minute intro call",
      subtitle: "Huntay AzerTürk",
      tagline: tr ? "Yazılım Mimarı · Yapay Zekâ Dönüşümü" : "Software Architect · AI Transformation",
    };
  }
  if (key.startsWith("guide-")) {
    const guide = getGuide(key.slice("guide-".length));
    return {
      kicker: tr ? "HUNTAYAZERTURK.COM · REHBER" : "HUNTAYAZERTURK.COM · GUIDE",
      title: guide ? guide.title[lang] : siteConfig.name,
      subtitle: "Huntay AzerTürk",
      tagline: tr ? "Yazılım Mimarı · Yapay Zekâ Dönüşümü" : "Software Architect · AI Transformation",
    };
  }
  if (key.startsWith("service-")) {
    const service = getService(key.slice("service-".length));
    return {
      kicker: tr ? "HUNTAYAZERTURK.COM · HİZMETLER" : "HUNTAYAZERTURK.COM · SERVICES",
      title: service ? (service.metaTitle ?? service.title)[lang] : siteConfig.name,
      subtitle: "Huntay AzerTürk",
      tagline: tr ? "Yazılım Mimarı · Yapay Zekâ Dönüşümü" : "Software Architect · AI Transformation",
      chips: [bookChip],
    };
  }
  const text = (SELLING_ENABLED ? salesHome : cvHome)[lang];
  return { kicker: "HUNTAYAZERTURK.COM", title: siteConfig.name, ...text };
}
