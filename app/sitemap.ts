import { assessments } from "@/data/assessments";
import { isHiddenService, visibleServices } from "@/data/catalog";
import { guides } from "@/data/guides";
import { hreflangAlternates, localeUrl } from "@/lib/seo";
import { siteConfig } from "@/lib/site";
import { isHiddenSalesPath } from "@/lib/site-mode";
import type { MetadataRoute } from "next";

/** Her sayfa iki dilde; hreflang alternatifleri sitemap’te de bildirilir. */
const pages: { path: string; priority: number; changeFrequency: "monthly" | "yearly" }[] = [
  { path: "", priority: 1, changeFrequency: "monthly" },
  { path: "/services", priority: 0.9, changeFrequency: "monthly" },
  { path: "/packages", priority: 0.9, changeFrequency: "monthly" },
  ...visibleServices.map((service) => ({
    path: `/services/${service.slug}`,
    priority: 0.8,
    changeFrequency: "monthly" as const,
  })),
  { path: "/guides", priority: 0.7, changeFrequency: "monthly" },
  ...guides.map((guide) => ({ path: `/guides/${guide.slug}`, priority: 0.8, changeFrequency: "monthly" as const })),
  { path: "/about", priority: 0.6, changeFrequency: "monthly" },
  { path: "/assessment", priority: 0.8, changeFrequency: "monthly" },
  ...assessments.filter((item) => !isHiddenService(item.serviceSlug)).map((item) => ({
    path: `/assessment/${item.slug}`,
    priority: 0.8,
    changeFrequency: "monthly" as const,
  })),
  { path: "/book", priority: 0.7, changeFrequency: "yearly" },
  { path: "/assistant", priority: 0.6, changeFrequency: "monthly" },
  { path: "/privacy", priority: 0.3, changeFrequency: "yearly" },
  { path: "/terms", priority: 0.3, changeFrequency: "yearly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  // Sabit tarih: her build’de değişen `lastmod`, arama motorlarının bu sinyali yok saymasına yol açar.
  const lastModified = new Date(siteConfig.contentUpdatedAt);

  // 12 Kasım 2026: öz geçmiş kipinde satış sayfaları haritada yok (noindex; adresleri MCP için çalışır).
  return pages.filter(({ path }) => !isHiddenSalesPath(path)).flatMap(({ path, priority, changeFrequency }) =>
    (["en", "tr"] as const).map((locale) => ({
      url: localeUrl(locale, path),
      lastModified,
      changeFrequency,
      priority: locale === "en" ? priority : Math.round(priority * 90) / 100,
      alternates: { languages: hreflangAlternates(path) },
    })),
  );
}
