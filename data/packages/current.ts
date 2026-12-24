import type { PackageSeed } from "./types";

/**
 * Sitede gösterilen paketler (24 Aralık 2026, Huntay: "odak yazılım mimarisi ve yapay zekâ dönüşümü paketleri").
 * Bu liste değişip canlıdaki D1'e yazılması gerekiyorsa PACKAGE_RELEASE değerini değiştirin (lib/packages.ts bir kez uygular).
 * Tek bir fiyat ya da metin düzeltmesi için kod gerekmez: /admin.
 */
export const PACKAGE_RELEASE = "2026-12-24.3";

export const currentPackages: PackageSeed[] = [
  {
    id: "ai-opportunity-scan", service_slug: "ai-agents", sort: 10, active: 1, featured: 0,
    name_tr: "Yapay Zekâ Fırsat Taraması", name_en: "AI Opportunity Scan",
    summary_tr: "Yapay zekânın firmanızda en çok zamanı ve parayı nerede kazandıracağını bulan kısa bir inceleme ve yol haritası.",
    summary_en: "A short review that finds where AI will save your company the most time and money, with a roadmap.",
    includes_tr: "Yönetim ve 2–3 ekip üyesiyle görüşmeler\nSüreç, veri ve araç incelemesi (ERP, CRM, e-posta, WhatsApp)\nKazancına göre sıralanmış 3–5 fırsat\nTahmini süre ve maliyetle yol haritası\n1 saatlik sonuç sunumu",
    includes_en: "Interviews with management and 2–3 team members\nReview of processes, data and tools (ERP, CRM, email, WhatsApp)\n3–5 opportunities ranked by return\nRoadmap with estimated time and cost\n1-hour results walkthrough",
    duration_tr: "5 iş günü", duration_en: "5 business days",
    price_try: 34750, price_usd: 1450, price_from: 0, unit_tr: "", unit_en: "",
    perk_tr: "Devam ederseniz ücret, ilk süreç pilotundan düşülür.",
    perk_en: "If you continue, the fee is credited toward the first process pilot.",
  },
  {
    id: "ai-agent-pilot", service_slug: "ai-agents", sort: 20, active: 1, featured: 0,
    name_tr: "İlk Süreç Pilotu", name_en: "First Process Pilot",
    summary_tr: "Seçtiğimiz tek süreç yapay zekâ ile canlıya alınır, önceki haliyle karşılaştırılarak ölçülür. Mevcut yazılımınız değişmez.",
    summary_en: "One chosen process goes live with AI and is measured against how it worked before. Your existing software stays as it is.",
    includes_tr: "1 süreç: ör. müşteri soruları, teklif hazırlama, fatura girişi ya da raporlama\nKendi doküman ve verilerinize bağlantı\nGerektiğinde insan onayı ve ekibinize devir\nÖnce / sonra ölçümü\nCanlıya alma ve 2 hafta destek",
    includes_en: "1 process, e.g. customer questions, quotes, invoice entry or reporting\nConnection to your own documents and data\nHuman approval and handover to your team where needed\nBefore / after measurement\nGo-live and 2 weeks of support",
    duration_tr: "3 hafta", duration_en: "3 weeks",
    price_try: 109500, price_usd: 4450, price_from: 0, unit_tr: "", unit_en: "",
    perk_tr: "", perk_en: "",
  },
  {
    id: "ai-production-rollout", service_slug: "ai-agents", sort: 30, active: 1, featured: 0,
    name_tr: "Canlı Kurulum", name_en: "Production Rollout",
    summary_tr: "Pilotta işe yarayan çözüm sistemlerinize bağlanır, ekiplerinize yayılır ve düzenli ölçülür.",
    summary_en: "The solution that worked in the pilot is connected to your systems, rolled out to your teams and measured regularly.",
    includes_tr: "ERP, CRM ve diğer sistemlerinize bağlantı\nYetki, KVKK ve güvenlik sınırları\nYönetim ekranı: kullanım, süre ve sonuç ölçümü\nEkip eğitimi\n1 ay destek",
    includes_en: "Connection to your ERP, CRM and other systems\nPermissions, GDPR/KVKK and security limits\nManagement view: usage, time and results\nTeam training\n1 month of support",
    duration_tr: "4–8 hafta", duration_en: "4–8 weeks",
    price_try: 254900, price_usd: 10450, price_from: 1, unit_tr: "", unit_en: "",
    perk_tr: "Kesin fiyat, pilottan sonra yazılı teklifle verilir.",
    perk_en: "The exact price comes in a written proposal after the pilot.",
  },
  {
    id: "architecture-cloud-review", service_slug: "software-architecture", sort: 40, active: 1, featured: 0,
    name_tr: "Mimari ve Bulut Maliyeti İncelemesi", name_en: "Architecture & Cloud Cost Review",
    summary_tr: "Yazılımınızın ve bulut harcamanızın bağımsız bir gözle incelenmesi: risk nerede, para nereye gidiyor, önce ne yapılmalı.",
    summary_en: "An independent look at your software and cloud spend: where the risk is, where the money goes and what to do first.",
    includes_tr: "Mimari ve altyapı incelemesi\nBulut maliyeti analizi ve tasarruf fırsatları\nRiskler ve darboğazlar\nÖnceliklendirilmiş yol haritası\n1 saatlik sonuç sunumu",
    includes_en: "Architecture and infrastructure review\nCloud cost analysis and savings opportunities\nRisks and bottlenecks\nPrioritized roadmap\n1-hour results walkthrough",
    duration_tr: "5 iş günü", duration_en: "5 business days",
    price_try: 47750, price_usd: 1950, price_from: 0, unit_tr: "", unit_en: "",
    perk_tr: "", perk_en: "",
  },
  {
    id: "legacy-renewal-plan", service_slug: "software-architecture", sort: 50, active: 1, featured: 0,
    name_tr: "Eski Sistemi Yenileme Planı", name_en: "Legacy System Renewal Plan",
    summary_tr: "İşinizi durdurmadan eski yazılımınızı adım adım yenilemek için plan. Her şeyi baştan yazmak gerekmez.",
    summary_en: "A plan to renew your old software step by step without stopping the business. No need to rewrite everything.",
    includes_tr: "Mevcut sistemin ve bağımlılıkların çıkarılması\nNeyin kalacağı, neyin yenileneceği\nVeri taşıma ve geri dönüş planı\nSıralı adımlar, süre ve maliyet tahmini\nEkibinizle çalışma oturumu",
    includes_en: "Map of the current system and its dependencies\nWhat stays and what gets renewed\nData migration and rollback plan\nOrdered steps with time and cost estimates\nWorking session with your team",
    duration_tr: "Kapsama göre", duration_en: "Depends on scope",
    price_try: 0, price_usd: 0, price_from: 0, unit_tr: "", unit_en: "",
    perk_tr: "", perk_en: "",
  },
  {
    id: "fractional-architect-monthly", service_slug: "software-architecture", sort: 60, active: 1, featured: 0,
    name_tr: "Yarı Zamanlı Yazılım Mimarı", name_en: "Part-Time Software Architect",
    summary_tr: "Tam zamanlı yönetici işe almadan yanınızda kıdemli bir yazılım ve yapay zekâ mimarı (yarı zamanlı CTO).",
    summary_en: "A senior software and AI architect (part-time CTO) by your side, without a full-time executive hire.",
    includes_tr: "Ayda 15 saate kadar: haftalık 1 saatlik toplantı, yazılı destek ve inceleme\nMimari ve teknoloji kararları\nYapay zekâ yol haritası ve takibi\nTedarikçi ve teklif değerlendirme\nEkip koçluğu ve işe alım desteği",
    includes_en: "Up to 15 hours a month: a weekly 1-hour meeting, written support and reviews\nArchitecture and technology decisions\nAI roadmap and follow-up\nVendor and proposal reviews\nTeam coaching and hiring support",
    duration_tr: "En az 3 ay", duration_en: "3-month minimum",
    price_try: 69500, price_usd: 2850, price_from: 0, unit_tr: "/ay", unit_en: "/month",
    perk_tr: "Daha fazla zaman gerekirse haftada 1 gün seçeneği için teklif isteyin.",
    perk_en: "Need more time? Ask for a quote for the 1-day-a-week option.",
  },
  {
    id: "sales-development-agent", service_slug: "ai-agents", sort: 70, active: 1, featured: 0,
    name_tr: "Yapay Zekâ Müşteri Bulma Asistanı", name_en: "AI Sales Development Agent",
    summary_tr: "Satış ekibiniz müşteri aramakla değil, görüşmekle vakit geçirsin. Sektördeki adı: AI SDR.",
    summary_en: "Your sales team spends its time talking to customers, not searching for them. Also known as an AI SDR.",
    includes_tr: "Hedefinize uyan firmaları her gün bulur ve eler\nKarar vericiyi ve iletişim bilgisini araştırır\nFirmaya özel ilk mesajı hazırlar, siz onaylarsınız\nTakipleri ve yanıtları tek ekranda toplar",
    includes_en: "Finds and filters companies that match your target every day\nResearches the decision maker and contact details\nDrafts a first message for each company, you approve it\nKeeps follow-ups and replies on one screen",
    duration_tr: "Kapsama göre", duration_en: "Depends on scope",
    price_try: 0, price_usd: 0, price_from: 0, unit_tr: "", unit_en: "",
    perk_tr: "", perk_en: "",
  },
];

export type PackageGroupId = "transformation" | "architecture" | "solutions";

export type PackageGroup = {
  id: PackageGroupId;
  /** Paketler sırayla mı alınır? Kartta "1. adım" etiketi çıkar. */
  sequential: boolean;
  image: string;
  packageIds: readonly string[];
};

/** Ana sayfa ve /packages aynı grupları, aynı sırada gösterir. */
export const packageGroups: readonly PackageGroup[] = [
  {
    id: "transformation",
    sequential: true,
    image: "/images/ai-transformation.webp",
    packageIds: ["ai-opportunity-scan", "ai-agent-pilot", "ai-production-rollout"],
  },
  {
    id: "architecture",
    sequential: false,
    image: "/images/software-architecture.webp",
    packageIds: ["architecture-cloud-review", "legacy-renewal-plan", "fractional-architect-monthly"],
  },
  {
    id: "solutions",
    sequential: false,
    image: "/images/sales-development-agent.webp",
    packageIds: ["sales-development-agent"],
  },
];
