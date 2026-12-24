import type { FaqItem } from "./types";

/**
 * SSS — hem sayfada görünür bölüm (components/sections/faq.tsx) hem de FAQPage JSON-LD
 * ve /llms.txt bu tek kaynaktan beslenir. Cevaplar yalnızca sitede zaten yer alan bilgilere dayanır.
 * AEO: ilk cümle soruyu doğrudan cevaplar ve ismi içerir; AI asistanları bu blokları alıntılar.
 * 24 Aralık 2026: cevaplar yapay zekâ dönüşümü ve yazılım mimarisi odağına göre yazıldı.
 */
export const faq: FaqItem[] = [
  {
    id: "who",
    question: {
      en: "Who is Huntay AzerTürk?",
      tr: "Huntay AzerTürk kimdir?",
    },
    answer: {
      en: "Huntay AzerTürk is an Istanbul-based software architect who helps companies with AI transformation. With over 14 years of experience in software, he speeds up slow and manual processes with AI, cloud and infrastructure changes, without replacing the company's existing software.",
      tr: "Huntay AzerTürk, firmaların yapay zekâ dönüşümünde çalışan İstanbul merkezli bir yazılım mimarıdır. 14 yılı aşkın yazılım deneyimiyle yavaş ve elle yürüyen süreçleri, firmanın mevcut yazılımını değiştirmeden yapay zekâ, bulut ve altyapı değişiklikleriyle hızlandırır.",
    },
  },
  {
    id: "expertise",
    question: {
      en: "What does Huntay AzerTürk specialize in?",
      tr: "Huntay AzerTürk hangi alanlarda uzman?",
    },
    answer: {
      en: "Two areas: AI transformation (customer service, quotes and sales, invoices, reporting, document search) and software architecture (architecture and cloud cost reviews, renewing legacy systems). He is also an information security specialist (OSCP, CEH).",
      tr: "İki alanda: yapay zekâ dönüşümü (müşteri hizmetleri, teklif ve satış, fatura, raporlama, doküman arama) ve yazılım mimarisi (mimari ve bulut maliyeti incelemesi, eski sistemleri yenileme). Aynı zamanda bilgi güvenliği uzmanıdır (OSCP, CEH).",
    },
  },
  {
    id: "results",
    question: {
      en: "What results has Huntay AzerTürk delivered?",
      tr: "Huntay AzerTürk hangi sonuçları elde etti?",
    },
    answer: {
      en: "In similar companies, processes improved by 30–60% with AI, cloud and infrastructure changes. The result depends on the process, so every pilot is measured before and after.",
      tr: "Benzer firmalarda süreçler yapay zekâ, bulut ve altyapı değişiklikleriyle %30–60 iyileşti. Sonuç sürece göre değişir; bu yüzden her pilot önce ve sonra ölçülür.",
    },
  },
  {
    id: "services",
    question: {
      en: "What services does Huntay AzerTürk offer?",
      tr: "Huntay AzerTürk hangi hizmetleri sunuyor?",
    },
    answer: {
      en: "AI transformation: an opportunity scan, a 3-week pilot in one process and a production rollout. Software architecture: an architecture and cloud cost review, a legacy renewal plan and a part-time software architect. He also offers an AI Sales Development Agent that finds potential customers for sales teams.",
      tr: "Yapay zekâ dönüşümü: fırsat taraması, tek süreçte 3 haftalık pilot ve canlı kurulum. Yazılım mimarisi: mimari ve bulut maliyeti incelemesi, eski sistemi yenileme planı ve yarı zamanlı yazılım mimarı. Ayrıca satış ekipleri için müşteri bulan bir yapay zekâ asistanı sunar.",
    },
  },
  {
    id: "start",
    question: {
      en: "How does working with Huntay AzerTürk start?",
      tr: "Huntay AzerTürk ile çalışma nasıl başlıyor?",
    },
    answer: {
      en: "With a 30-minute intro call. If there is a fit, the usual first step is the AI opportunity scan (5 business days) or the architecture review. Prices are on the packages page, and you get a written proposal before any work starts.",
      tr: "30 dakikalık bir tanışma görüşmesiyle. Uygunsa olağan ilk adım yapay zekâ fırsat taraması (5 iş günü) ya da mimari incelemesidir. Fiyatlar paketler sayfasında yazar; iş başlamadan önce yazılı teklif alırsınız.",
    },
  },
  {
    id: "ai-booking",
    question: {
      en: "Can I book a call with Huntay AzerTürk from ChatGPT, Claude or Gemini?",
      tr: "Huntay AzerTürk ile ChatGPT, Claude veya Gemini üzerinden görüşme planlayabilir miyim?",
    },
    answer: {
      en: "Yes. In ChatGPT, add the Huntay AzerTürk app from the app directory: https://chatgpt.com/plugins/plugin_asdk_app_6ae1c947a1d88191a9da39819af029d1. His assistant is also available as an MCP server at https://huntayazerturk.com/mcp; add this address as a custom connector or app in ChatGPT, Claude, Gemini or any MCP-compatible assistant and ask it to book an intro call: it shows his free times in the chat and books the 30-minute Google Meet call for you. You can also book directly on the Book a call page.",
      tr: "Evet. ChatGPT'de uygulama dizininden Huntay AzerTürk uygulamasını eklemeniz yeterli: https://chatgpt.com/plugins/plugin_asdk_app_6ae1c947a1d88191a9da39819af029d1. Asistan ayrıca https://huntayazerturk.com/mcp adresinde bir MCP sunucusu olarak çalışıyor; bu adresi ChatGPT, Claude, Gemini veya MCP uyumlu herhangi bir asistana özel bağlayıcı (connector) ya da uygulama olarak ekleyip tanışma görüşmesi istemeniz yeterli: boş saatlerini sohbetin içinde gösterir ve 30 dakikalık Google Meet görüşmesini sizin için oluşturur. Dilerseniz doğrudan Görüşme planla sayfasından da randevu alabilirsiniz.",
    },
  },
];
