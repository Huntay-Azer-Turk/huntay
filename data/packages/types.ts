/** D1 `packages` tablosunun satırı; /admin formu ve sayfalar aynı alanları kullanır. */
export type PackageRow = {
  id: string;
  service_slug: string;
  sort: number;
  active: number;
  featured: number;
  name_tr: string;
  name_en: string;
  summary_tr: string;
  summary_en: string;
  /** Her satır bir madde. */
  includes_tr: string;
  includes_en: string;
  duration_tr: string;
  duration_en: string;
  /** 0: fiyat gösterilmez, "teklifle" yazar. */
  price_try: number;
  price_usd: number;
  /** 1: "…'den başlayan" fiyat. */
  price_from: number;
  /** Ör. "/ay" — boşsa tek seferlik. */
  unit_tr: string;
  unit_en: string;
  /** Küçük avantaj/indirim notu (ör. ücret mahsubu). */
  perk_tr: string;
  perk_en: string;
  updated_at: string;
};

export type PackageSeed = Omit<PackageRow, "updated_at">;
