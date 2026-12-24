import { resolveServiceSlug } from "@/data/catalog";
import type { PackageRow, PackageSeed } from "@/data/packages/types";

/**
 * Paketlerin sayfada ve metinlerde gösterilen hali. Veritabanına bağlı değildir (lib/packages.ts okur ve yazar);
 * bu yüzden middleware ve düz metin üreten dosyalar da güvenle kullanabilir.
 */
export type PackageView = {
  id: string;
  serviceSlug: string;
  featured: boolean;
  name: string;
  summary: string;
  includes: string[];
  duration: string;
  price: number;
  currency: "TRY" | "USD";
  priceFrom: boolean;
  /** Fiyat girilmemiş (0): sitede "teklifle" yazar. */
  onRequest: boolean;
  unit: string;
  perk: string;
};

export function toView(row: PackageRow | PackageSeed, lang: "en" | "tr"): PackageView {
  const tr = lang === "tr";
  const price = tr ? row.price_try : row.price_usd;
  return {
    id: row.id,
    // Eski hizmet slug'ları (ör. "startup-product-development") katalog katmanında güncel hizmete çevrilir.
    serviceSlug: resolveServiceSlug(row.service_slug) ?? "",
    featured: Boolean(row.featured),
    name: tr ? row.name_tr : row.name_en,
    summary: tr ? row.summary_tr : row.summary_en,
    includes: (tr ? row.includes_tr : row.includes_en).split("\n").map((s) => s.trim()).filter(Boolean),
    duration: tr ? row.duration_tr : row.duration_en,
    price,
    currency: tr ? "TRY" : "USD",
    priceFrom: Boolean(row.price_from),
    onRequest: price <= 0,
    unit: tr ? row.unit_tr : row.unit_en,
    perk: tr ? row.perk_tr : row.perk_en,
  };
}

export function formatPrice(pkg: PackageView, lang: "en" | "tr"): string {
  return new Intl.NumberFormat(lang === "tr" ? "tr-TR" : "en-US", {
    style: "currency",
    currency: pkg.currency,
    maximumFractionDigits: 0,
  }).format(pkg.price);
}

/** "₺69.500/ay" gibi kısa fiyat; "başlangıç" ya da "teklifle" ifadesini çağıran yer ekler. */
export function priceText(pkg: PackageView, lang: "en" | "tr"): string {
  return `${formatPrice(pkg, lang)}${pkg.unit}`;
}
