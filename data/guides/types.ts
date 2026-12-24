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
  /** İlgili hizmet sayfası */
  serviceSlug: string;
  /** YYYY-MM-DD */
  publishedAt: string;
  updatedAt: string;
};
