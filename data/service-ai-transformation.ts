import type { ServiceItem } from "./types";

/**
 * Alan 1 — Yapay zekâ dönüşümü (24 Aralık 2026). Okur firma sahibi ve yönetici: sade dil, süreç üzerinden anlatım.
 * Slug "ai-agents" olarak kalır: paylaşılmış bağlantılar ve MCP şeması bunu kullanıyor.
 */
export const aiTransformation: ServiceItem = {
  slug: "ai-agents",
  role: "pillar",
  icon: "bot",
  title: { en: "AI Transformation", tr: "Yapay Zekâ Dönüşümü" },
  metaTitle: {
    en: "AI Transformation Consulting",
    tr: "Yapay Zekâ Dönüşümü Danışmanlığı",
  },
  tagline: {
    en: "We speed up the work that slows your company down with AI, one process at a time.",
    tr: "Firmanızı yavaşlatan işleri yapay zekâ ile, süreç süreç hızlandırıyoruz.",
  },
  summary: {
    en: "Data typed in by hand, customers answered late, quotes and reports that take days: we start with the one process that costs you the most. We measure where it stands today, put a small AI solution live, and measure again. If it works, we extend it to your other teams. Your existing software stays; AI works alongside it.",
    tr: "Elle girilen veriler, geç yanıtlanan müşteriler, günlerce süren teklifler ve raporlar: size en çok kaybettiren tek bir süreçle başlıyoruz. Bugünkü durumu ölçüyor, küçük bir yapay zekâ çözümünü canlıya alıyor, sonucu yeniden ölçüyoruz. İşe yararsa diğer ekiplere yayıyoruz. Mevcut yazılımınız kalır, yapay zekâ onun yanında çalışır.",
  },
  metaDescription: {
    en: "AI transformation consulting for companies: find the process that costs the most, run a 3-week pilot, measure and roll out. Customer service, quotes, invoices, reporting.",
    tr: "Firmalar için yapay zekâ dönüşümü danışmanlığı: en çok kaybettiren süreci bulma, 3 haftalık pilot, ölçüm ve canlı kurulum. Müşteri hizmetleri, teklif, fatura, raporlama.",
  },
  offerings: [
    {
      id: "ai-scan",
      title: { en: "AI opportunity scan", tr: "Yapay zekâ fırsat taraması" },
      body: {
        en: "Where AI will save you the most time and money, and how ready your data is.",
        tr: "Yapay zekânın en çok zamanı ve parayı nerede kazandıracağı ve verinizin ne kadar hazır olduğu.",
      },
      packageId: "ai-opportunity-scan",
    },
    {
      id: "ai-pilot",
      title: { en: "First process pilot", tr: "İlk süreç pilotu" },
      body: {
        en: "One process goes live in 3 weeks and is measured before and after.",
        tr: "Tek süreç 3 haftada canlıya alınır, önce ve sonra ölçülür.",
      },
      packageId: "ai-agent-pilot",
    },
    {
      id: "ai-rollout",
      title: { en: "Production rollout", tr: "Canlı kurulum" },
      body: {
        en: "The solution that worked is connected to your systems and rolled out to your teams.",
        tr: "İşe yarayan çözüm sistemlerinize bağlanır ve ekiplerinize yayılır.",
      },
      packageId: "ai-production-rollout",
    },
    {
      id: "ai-support",
      title: { en: "Customer and technical support assistant", tr: "Müşteri ve teknik destek asistanı" },
      body: {
        en: "Answers repeated questions from your own documents and hands over to your team when needed.",
        tr: "Tekrarlanan soruları kendi dokümanlarınızla yanıtlar, gerekince ekibinize devreder.",
      },
    },
    {
      id: "ai-sales-development",
      title: { en: "AI Sales Development Agent (AI SDR)", tr: "Yapay Zekâ Müşteri Bulma Asistanı (AI SDR)" },
      body: {
        en: "Finds companies that match your target, researches the decision maker and drafts the first message for your approval.",
        tr: "Hedefinize uyan firmaları bulur, karar vericiyi araştırır ve ilk mesajı onayınıza hazırlar.",
      },
      packageId: "sales-development-agent",
    },
    {
      id: "ai-training",
      title: { en: "Team training", tr: "Ekip eğitimi" },
      body: {
        en: "Your team learns to use the new tools safely in its own daily work.",
        tr: "Ekibiniz yeni araçları kendi günlük işinde, güvenli biçimde kullanmayı öğrenir.",
      },
    },
  ],
  forWhom: [
    {
      en: "Company owners who want to grow without the workload growing at the same pace",
      tr: "İş yükü aynı hızda artmadan büyümek isteyen firma sahipleri",
    },
    {
      en: "Teams that answer the same customer questions every day",
      tr: "Her gün aynı müşteri sorularını yanıtlayan ekipler",
    },
    {
      en: "Companies where quotes, invoices or reports are still prepared by hand",
      tr: "Teklif, fatura ya da raporların hâlâ elle hazırlandığı firmalar",
    },
    {
      en: "Managers who want AI but do not know where to start",
      tr: "Yapay zekâya geçmek isteyen ama nereden başlayacağını bilemeyen yöneticiler",
    },
  ],
  deliverables: [
    {
      en: "A written list of opportunities ranked by return",
      tr: "Kazancına göre sıralanmış yazılı fırsat listesi",
    },
    { en: "A working solution in one process", tr: "Tek bir süreçte çalışan çözüm" },
    { en: "A before / after comparison in numbers", tr: "Rakamlarla önce / sonra karşılaştırması" },
    {
      en: "Human approval, permissions and data protection rules",
      tr: "İnsan onayı, yetki ve KVKK kuralları",
    },
    { en: "Training and support for your team", tr: "Ekibiniz için eğitim ve destek" },
  ],
  useCases: [
    {
      en: "A customer asks about a product at night; the assistant answers from your documents and passes the rest to your team in the morning",
      tr: "Müşteri gece bir ürünü sorar; asistan dokümanlarınızdan yanıtlar, kalanını sabah ekibinize aktarır",
    },
    {
      en: "A long request list arrives by email; the matching products and a draft quote are ready for your sales team to check",
      tr: "E-postayla uzun bir talep listesi gelir; eşleşen ürünler ve teklif taslağı satış ekibinizin kontrolüne hazır olur",
    },
    {
      en: "Invoice details are read and prepared for entry; your team only checks and approves",
      tr: "Fatura bilgileri okunup girişe hazırlanır; ekibiniz yalnızca kontrol edip onaylar",
    },
    {
      en: "The weekly report is ready on Monday morning without anyone collecting files",
      tr: "Haftalık rapor, kimse dosya toplamadan pazartesi sabahı hazır olur",
    },
  ],
  tech: ["ChatGPT", "Claude", "Gemini", "n8n", "WhatsApp Business API", "RAG", "LangGraph", "Python", "REST APIs", "Google Cloud"],
  relatedCases: ["ai-ops", "enmos-meta", "sales-development-agent"],
  faq: [
    {
      id: "ai-what",
      question: { en: "What is AI transformation?", tr: "Yapay zekâ dönüşümü nedir?" },
      answer: {
        en: "It means redesigning the repetitive, manual work in a company with artificial intelligence so that it finishes faster and with fewer mistakes. It starts with one process and is extended when the result is measured.",
        tr: "Firmadaki elle yürüyen ve tekrarlanan işlerin yapay zekâ ile yeniden düzenlenmesi, böylece daha hızlı ve daha az hatayla bitmesidir. Tek bir süreçle başlar, sonuç ölçüldükçe yayılır.",
      },
    },
    {
      id: "ai-start",
      question: { en: "Which process should we start with?", tr: "Hangi süreçle başlamalıyız?" },
      answer: {
        en: "With the one that repeats most often, takes the most time and can be measured. For many companies this is customer questions, quotes or reporting. The opportunity scan answers this for your company.",
        tr: "En sık tekrarlanan, en çok zaman alan ve ölçülebilen süreçle. Birçok firmada bu müşteri soruları, teklif hazırlama ya da raporlamadır. Fırsat taraması bunun sizdeki cevabını verir.",
      },
    },
    {
      id: "ai-replace-software",
      question: { en: "Do we need to replace our existing software?", tr: "Mevcut yazılımlarımızı değiştirmemiz gerekir mi?" },
      answer: {
        en: "No. AI works alongside your ERP, CRM and email. Your team keeps using the tools it knows.",
        tr: "Hayır. Yapay zekâ ERP'nizin, CRM'inizin ve e-postanızın yanında çalışır. Ekibiniz bildiği araçları kullanmaya devam eder.",
      },
    },
    {
      id: "ai-team",
      question: { en: "Will AI replace our team?", tr: "Yapay zekâ ekibimizin yerini mi alır?" },
      answer: {
        en: "The aim is to take repetitive work off your team. Decisions, exceptions and customer relationships stay with people.",
        tr: "Amaç tekrarlanan işi ekibinizin üzerinden almak. Kararlar, istisnalar ve müşteri ilişkisi insanlarda kalır.",
      },
    },
    {
      id: "ai-data",
      question: { en: "Is our data safe?", tr: "Verilerimiz güvende mi?" },
      answer: {
        en: "Which data is used, where it is processed and who can see it is written down before the work starts. Permissions and KVKK/GDPR rules are part of the design. Huntay AzerTürk is also an information security specialist (OSCP, CEH).",
        tr: "Hangi verinin kullanılacağı, nerede işleneceği ve kimin göreceği iş başlamadan yazılı olarak belirlenir. Yetkiler ve KVKK kuralları tasarımın parçasıdır. Huntay AzerTürk aynı zamanda bilgi güvenliği uzmanıdır (OSCP, CEH).",
      },
    },
    {
      id: "ai-pricing",
      question: { en: "How does pricing work?", tr: "Fiyatlandırma nasıl işliyor?" },
      answer: {
        en: "The opportunity scan and the first process pilot have fixed prices, and the scan fee is credited toward the pilot. The production rollout has a starting price; the exact price is set after the pilot. Current prices are on the packages page, and you get a written proposal before any work starts.",
        tr: "Fırsat taraması ve ilk süreç pilotu sabit fiyatlıdır; tarama ücreti pilottan düşülür. Canlı kurulumun başlangıç fiyatı vardır, kesin fiyat pilottan sonra belli olur. Güncel fiyatlar paketler sayfasında yazar; iş başlamadan önce yazılı teklif alırsınız.",
      },
    },
  ],
};
