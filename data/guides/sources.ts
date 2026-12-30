import type { GuideSource } from "./types";

/**
 * Rehberlerin kaynakları. Yalnız açılıp okunan kaynak yazılır; sayı kaynağında yoksa rehbere girmez.
 *
 * `manufacturerSites` kendi ölçümümüzdür (12 Kasım – 30 Aralık 2026). Rehberlerdeki "12.628 üretici", "392 üretici" gibi sayılar oradan gelir;
 * ölçüm yenilenirse sayılar rehberlerde birlikte değişir.
 */
export const sources = {
  manufacturerSites: {
    title: {
      en: "Huntay Soft, reading of 12,628 Turkish manufacturers' websites, 12 November – 30 December 2026. Several pages of each site were read automatically; a feature we did not see may still exist in the company.",
      tr: "Huntay Soft, 12.628 Türk üreticinin sitesinin okunması, 12 Kasım – 30 Aralık 2026. Her siteden birkaç sayfa otomatik okundu; sitede görmediğimiz bir özellik firmada yine de olabilir.",
    },
  },
  generativeAiAtWork: {
    title: {
      en: "Brynjolfsson, Li, Raymond, “Generative AI at Work”, The Quarterly Journal of Economics, 2025",
      tr: "Brynjolfsson, Li, Raymond, “Generative AI at Work”, The Quarterly Journal of Economics, 2025",
    },
    url: "https://doi.org/10.1093/qje/qjae044",
  },
  afterSalesRegulation: {
    title: {
      en: "Turkish regulation on after-sales services (Satış Sonrası Hizmetler Yönetmeliği), articles 10 and 14",
      tr: "Satış Sonrası Hizmetler Yönetmeliği, madde 10 ve 14",
    },
    url: "https://www.lexpera.com.tr/mevzuat/yonetmelikler/satis-sonrasi-hizmetler-yonetmeligi-2",
  },
  b2bPulse: {
    title: {
      en: "McKinsey, Global B2B Pulse Survey, May 2026 (nearly 4,000 decision-makers, 13 countries)",
      tr: "McKinsey, Global B2B Pulse araştırması, Mayıs 2026 (yaklaşık 4.000 karar verici, 13 ülke)",
    },
    url: "https://www.mckinsey.com/capabilities/growth-marketing-and-sales/our-insights/the-surprising-economics-of-b2B-growth-the-new-survival-threshold-and-what-it-takes-to-thrive",
  },
  salesLeads: {
    title: {
      en: "Oldroyd, McElheran, Elkington, “The Short Life of Online Sales Leads”, Harvard Business Review, March 2011",
      tr: "Oldroyd, McElheran, Elkington, “The Short Life of Online Sales Leads”, Harvard Business Review, Mart 2011",
    },
    url: "https://scholarsarchive.byu.edu/facpub/9711",
  },
  ownLanguage: {
    title: {
      en: "CSA Research, “Can't Read, Won't Buy”, 2020 (8,709 consumers in 29 countries, including Türkiye)",
      tr: "CSA Research, “Can't Read, Won't Buy”, 2020 (Türkiye dahil 29 ülkede 8.709 tüketici)",
    },
    url: "https://csa-research.com/l/media/Consumers-Prefer-their-Own-Language",
  },
} satisfies Record<string, GuideSource>;
