import type { FaqItem, Localized } from "../types";

export type GuideSection = {
  id: string;
  title: Localized;
  body: Localized[];
  /** Paragraflardan sonra gelen maddeler */
  list?: Localized[];
  /** true: maddeler sıralı adımlardır */
  ordered?: boolean;
};

export type GuideTopic = "manufacturing" | "basics";

/** Kendi ölçümümüzün adresi yoktur. */
export type GuideSource = { title: Localized; url?: string };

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
  sections: GuideSection[];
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
