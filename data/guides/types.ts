import type { FaqItem, Localized } from "../types";

/** Tek ölçülü yatay çubuklar: her çubuğun adı ve değeri yanında yazar, renk anlam taşımaz. */
export type GuideBars = {
  caption: Localized;
  /** Değerin arkasına yazılan birim; yüzde ise "%" */
  unit?: "%";
  /** `emphasis`: yazının konusu olan satır. Biri işaretliyse yalnız o vurgu renginde, ötekiler gri çizilir. */
  rows: { label: Localized; value: number; emphasis?: boolean }[];
};

export type GuideTable = {
  caption: Localized;
  columns: Localized[];
  /** İlk hücre satır başlığıdır */
  rows: Localized[][];
  /** Sayı değil metin taşıyan sütunların sırası (0 = ilk sütun); bunlar sola hizalanır. */
  textColumns?: number[];
  /** Hafifçe vurgulanacak satırın ilk hücresi (İngilizce metni), ör. yazının konusu olan model. */
  emphasisRow?: string;
  /** true: satır başlıkları (ör. model adları) tireden bölünmez, tek satırda kalır. */
  rowTitlesOnOneLine?: boolean;
};

export type GuideSection = {
  id: string;
  title: Localized;
  body: Localized[];
  /** Paragraflardan sonra gelen maddeler */
  list?: Localized[];
  /** true: maddeler sıralı adımlardır */
  ordered?: boolean;
  bars?: GuideBars;
  table?: GuideTable;
};

/** Araştırma sayfasının indirilebilir verisi (Google Dataset Search için schema.org/Dataset). */
export type GuideDataset = {
  name: Localized;
  description: Localized;
  /** public/ altındaki dosya, ör. /data/x.csv */
  csv: string;
  /** Verinin kapsadığı günler, ISO 8601 aralığı */
  temporalCoverage: string;
  /** Verinin kapsadığı ülke. Verilmezse Türkiye; `null` ise ülke yazılmaz (ör. dil modeli ölçümü). */
  country?: string | null;
};

export type GuideTopic = "research" | "manufacturing" | "basics";

/** `url` dış kaynak, `guideSlug` kendi araştırma sayfamız (o sayfanın kendisinde bağlantısız yazılır). */
export type GuideSource = { title: Localized; url?: string; guideSlug?: string };

/**
 * Müşterinin aramada sorduğu tek bir soruya cevap veren rehber (/guides/<slug>).
 * Metinlerde `{price:<paket id>}` yazılırsa yerine paketin güncel fiyatı gelir (lib/guides.ts).
 */
export type Guide = {
  slug: string;
  title: Localized;
  metaTitle: Localized;
  metaDescription: Localized;
  /** İlk paragraf: soruyu 2–3 cümlede doğrudan cevaplar; AI asistanları bu bölümü alıntılar. */
  answer: Localized;
  /** Cevap kutusunun altındaki büyük rakamlar */
  highlights?: { value: Localized; label: Localized }[];
  sections: GuideSection[];
  dataset?: GuideDataset;
  faq: FaqItem[];
  /** Metindeki sayıların ve kuralların dayanağı; sayfanın sonunda listelenir. */
  sources?: GuideSource[];
  /** Hangi başlığın altında listelenir: üreticinin tek bir derdi ya da genel bir soru. */
  topic: GuideTopic;
  /** İlgili hizmet sayfası */
  serviceSlug: string;
  /** YYYY-MM-DD */
  publishedAt: string;
  updatedAt: string;
};
