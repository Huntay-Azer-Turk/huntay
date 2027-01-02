import type { GuideSource } from "./types";

/**
 * Rehberlerin kaynakları. Yalnız açılıp okunan kaynak yazılır; sayı kaynağında yoksa rehbere girmez.
 *
 * `manufacturerSites` kendi ölçümümüzdür (12 Kasım – 30 Aralık 2026); sayıların hepsi `data/research/manufacturer-websites-2026.json`'dadır.
 * Ölçüm yenilenirse rehberlerin cümlelerindeki sayılar da birlikte değişir.
 */
export const sources = {
  manufacturerSites: {
    title: {
      en: "Huntay Soft, review of 10,643 Turkish manufacturers' websites, 12 November – 30 December 2026. The pages were read automatically; a feature we did not see may still exist in the company.",
      tr: "Huntay Soft, 10.643 Türk üreticinin internet sitesinin incelenmesi, 12 Kasım – 30 Aralık 2026. Sayfalar otomatik okundu; sitede görmediğimiz bir özellik firmada yine de olabilir.",
    },
    guideSlug: "turkish-manufacturer-websites-2026",
  },
  turkstatAi: {
    title: {
      en: "TurkStat, Artificial Intelligence Statistics 2026, as reported by Bloomberg HT (in Turkish)",
      tr: "TÜİK, Yapay Zekâ İstatistikleri 2026 (Bloomberg HT haberi)",
    },
    url: "https://bloomberght.com/turkiye-de-yapay-zeka-kullanimi-yaklasik-iki-kat-artti-3790100",
  },
  tradeMinistryNovember: {
    title: {
      en: "Turkish Ministry of Trade, foreign trade data for November 2026 (in Turkish)",
      tr: "Ticaret Bakanlığı, 2026 yılı Kasım ayı dış ticaret verileri",
    },
    url: "https://ticaret.gov.tr/haberler/2026-yili-kasim-ayi-dis-ticaret-verileri",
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
  ownLanguage: {
    title: {
      en: "CSA Research, “Can't Read, Won't Buy”, 2020 (8,709 consumers in 29 countries, including Türkiye)",
      tr: "CSA Research, “Can't Read, Won't Buy”, 2020 (Türkiye dahil 29 ülkede 8.709 tüketici)",
    },
    url: "https://csa-research.com/l/media/Consumers-Prefer-their-Own-Language",
  },
  bilgeBenchmarkRepo: {
    title: {
      en: "Huntay AzerTürk, bilge-llm-benchmark: code, model answers, judge verdicts and scores (GitHub), 30–31 December 2026",
      tr: "Huntay AzerTürk, bilge-llm-benchmark: kod, model cevapları, hakem kararları ve puanlar (GitHub), 30–31 Aralık 2026",
    },
    url: "https://github.com/Huntay-Azer-Turk/bilge-llm-benchmark",
  },
  bilgeBenchmarkZenodo: {
    title: {
      en: "Huntay AzerTürk, Bilge-9B-base against comparable 8–9B base models: a Turkish–English evaluation, v1.0.0 (Zenodo), 31 December 2026",
      tr: "Huntay AzerTürk, Bilge-9B-base against comparable 8–9B base models: a Turkish–English evaluation, v1.0.0 (Zenodo), 31 Aralık 2026",
    },
    url: "https://doi.org/10.5281/zenodo.25836110",
  },
  bilgeBenchmarkKodaReplication: {
    title: {
      en: "Huntay AzerTürk, External replication: the KODA R01 evidence-labelling set (GitHub), 31 December 2026",
      tr: "Huntay AzerTürk, Dış tekrar: KODA R01 kanıt etiketleme seti (GitHub), 31 Aralık 2026",
    },
    url: "https://github.com/Huntay-Azer-Turk/bilge-llm-benchmark/tree/main/external/koda-r01",
  },
  kodaBilgeReport: {
    title: {
      en: "Murat Güney Larranaga, KODA AI CORE: Semantic Reliability in the Bilge-9B Ecosystem, A Comparative Technical Evaluation (R02) (Zenodo), December 2026",
      tr: "Murat Güney Larranaga, KODA AI CORE: Semantic Reliability in the Bilge-9B Ecosystem, A Comparative Technical Evaluation (R02) (Zenodo), Aralık 2026",
    },
    url: "https://doi.org/10.5281/zenodo.25818711",
  },
  bilgeModelCard: {
    title: {
      en: "TÜBİTAK BİLGEM, Bilge-9B-base model card (Hugging Face)",
      tr: "TÜBİTAK BİLGEM, Bilge-9B-base model kartı (Hugging Face)",
    },
    url: "https://huggingface.co/BILGEM-AI/Bilge-9B-base",
  },
  lmEvaluationHarness: {
    title: {
      en: "EleutherAI, lm-evaluation-harness 0.4.13, used for the standard benchmarks",
      tr: "EleutherAI, lm-evaluation-harness 0.4.13; standart testler bu araçla koşturuldu",
    },
    url: "https://github.com/EleutherAI/lm-evaluation-harness",
  },
  vllm: {
    title: {
      en: "vLLM 0.36.0, the inference server all six models ran on",
      tr: "vLLM 0.36.0; altı modelin de çalıştırıldığı çıkarım sunucusu",
    },
    url: "https://github.com/vllm-project/vllm",
  },
  groundingVerifierRepo: {
    title: {
      en: "Huntay AzerTürk, tr-grounding-verifier: code, every model's answers on the blind sets, report and work log (GitHub), January 2027",
      tr: "Huntay AzerTürk, tr-grounding-verifier: kod, her modelin kör setlerdeki cevapları, rapor ve süreç belgesi (GitHub), Ocak 2027",
    },
    url: "https://github.com/Huntay-Azer-Turk/tr-grounding-verifier",
  },
  groundingVerifierModel: {
    title: {
      en: "tr-grounding-verifier-4b, the model and its model card (Hugging Face)",
      tr: "tr-grounding-verifier-4b, model ve model kartı (Hugging Face)",
    },
    url: "https://huggingface.co/huntay/tr-grounding-verifier-4b",
  },
  groundingVerifierGguf: {
    title: {
      en: "tr-grounding-verifier-4b-gguf, 4-bit and 8-bit files for llama.cpp (Hugging Face)",
      tr: "tr-grounding-verifier-4b-gguf, llama.cpp için 4-bit ve 8-bit dosyalar (Hugging Face)",
    },
    url: "https://huggingface.co/huntay/tr-grounding-verifier-4b-gguf",
  },
  groundingVerifierData: {
    title: {
      en: "tr-grounding-data, the Wikipedia-based training, development and blind-test data (Hugging Face)",
      tr: "tr-grounding-data, Vikipedi tabanlı eğitim, geliştirme ve kör test verisi (Hugging Face)",
    },
    url: "https://huggingface.co/datasets/huntay/tr-grounding-data",
  },
  groundingVerifierZenodo: {
    title: {
      en: "Huntay AzerTürk, tr-grounding-verifier v1.0, archived copy (Zenodo), 2 January 2027",
      tr: "Huntay AzerTürk, tr-grounding-verifier v1.0, arşiv kopyası (Zenodo), 2 Ocak 2027",
    },
    url: "https://doi.org/10.5281/zenodo.25897648",
  },
} satisfies Record<string, GuideSource>;
