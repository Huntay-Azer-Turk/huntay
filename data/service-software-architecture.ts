import type { ServiceItem } from "./types";

/** Alan 2 — Yazılım mimarisi (24 Aralık 2026). Gizli bulut, mikroservis, IoT ve fractional CTO sayfalarının yerini alır. */
export const softwareArchitecture: ServiceItem = {
  slug: "software-architecture",
  role: "pillar",
  icon: "building",
  title: { en: "Software Architecture", tr: "Yazılım Mimarisi" },
  metaTitle: { en: "Software Architecture Consulting", tr: "Yazılım Mimarisi Danışmanlığı" },
  tagline: {
    en: "Software that grows with your business, stays up and keeps its costs under control.",
    tr: "İşinizle birlikte büyüyen, kesilmeyen ve maliyeti kontrol altında olan yazılım.",
  },
  summary: {
    en: "A system that slows down as you grow, a cloud bill that keeps rising, old software nobody wants to touch: we review what you have, show where the risk and the cost are, and plan the renewal step by step without stopping the business. If you need it regularly, a part-time software architect works with your team.",
    tr: "Büyüdükçe yavaşlayan bir sistem, sürekli artan bir bulut faturası, kimsenin dokunmak istemediği eski bir yazılım: elinizdekini inceliyor, riskin ve maliyetin nerede olduğunu gösteriyor, işinizi durdurmadan adım adım yenileme planını çıkarıyoruz. Düzenli ihtiyacınız varsa ekibinizle yarı zamanlı bir yazılım mimarı çalışıyor.",
  },
  metaDescription: {
    en: "Software architecture consulting: architecture and cloud cost review, step-by-step legacy renewal and a part-time software architect for your team. 14+ years.",
    tr: "Yazılım mimarisi danışmanlığı: mimari ve bulut maliyeti incelemesi, eski sistemleri adım adım yenileme ve yarı zamanlı yazılım mimarı. 14 yılı aşkın deneyim.",
  },
  offerings: [
    {
      id: "arch-review",
      title: { en: "Architecture & cloud cost review", tr: "Mimari ve bulut maliyeti incelemesi" },
      body: {
        en: "Where the risk is, where the money goes and what to do first.",
        tr: "Risk nerede, para nereye gidiyor ve önce ne yapılmalı.",
      },
      packageId: "architecture-cloud-review",
    },
    {
      id: "arch-renewal",
      title: { en: "Legacy system renewal", tr: "Eski sistemi yenileme" },
      body: {
        en: "Renewing old software piece by piece, without rewriting everything and without downtime.",
        tr: "Eski yazılımı baştan yazmadan ve işi durdurmadan parça parça yenileme.",
      },
      packageId: "legacy-renewal-plan",
    },
    {
      id: "arch-part-time",
      title: { en: "Part-time software architect", tr: "Yarı zamanlı yazılım mimarı" },
      body: {
        en: "Senior technical decisions, vendor reviews and team coaching every week.",
        tr: "Her hafta kıdemli teknik kararlar, tedarikçi değerlendirmesi ve ekip koçluğu.",
      },
      packageId: "fractional-architect-monthly",
    },
    {
      id: "arch-cloud",
      title: { en: "Cloud and infrastructure", tr: "Bulut ve altyapı" },
      body: {
        en: "Automated releases, monitoring and tested backups on Docker and Kubernetes.",
        tr: "Docker ve Kubernetes üzerinde otomatik yayın, izleme ve denenmiş yedekleme.",
      },
    },
    {
      id: "arch-iot",
      title: { en: "Connected device platforms", tr: "Bağlı cihaz platformları" },
      body: {
        en: "Monitoring and managing devices in the field from a single platform.",
        tr: "Sahadaki cihazların tek platformdan izlenmesi ve yönetilmesi.",
      },
    },
    {
      id: "arch-onprem",
      title: { en: "On-premises and closed networks", tr: "Şirket içi ve kapalı ağ kurulumları" },
      body: {
        en: "The same product running in the cloud or at sites with no internet access.",
        tr: "Aynı ürünün bulutta ya da internete kapalı tesislerde çalışması.",
      },
    },
  ],
  forWhom: [
    {
      en: "Companies whose software slows down or fails as they grow",
      tr: "Büyüdükçe yazılımı yavaşlayan ya da aksayan firmalar",
    },
    {
      en: "Companies whose cloud bill grows faster than their business",
      tr: "Bulut faturası işinden hızlı büyüyen firmalar",
    },
    {
      en: "Businesses that depend on an old system or a single vendor",
      tr: "Eski bir sisteme ya da tek bir tedarikçiye bağlı kalan işletmeler",
    },
    {
      en: "Teams that need a senior architect but not full time",
      tr: "Kıdemli bir mimara ihtiyacı olan ama tam zamanlı istemeyen ekipler",
    },
  ],
  deliverables: [
    { en: "A clear report on risks and costs", tr: "Riskleri ve maliyeti net gösteren rapor" },
    { en: "A step-by-step renewal roadmap", tr: "Adım adım yenileme yol haritası" },
    { en: "Architecture decisions with written reasons", tr: "Gerekçesi yazılı mimari kararlar" },
    { en: "Security-first design (OSCP, CEH certified)", tr: "Güvenlik öncelikli tasarım (OSCP, CEH sertifikalı)" },
    { en: "Knowledge transfer to your team", tr: "Ekibinize bilgi aktarımı" },
  ],
  useCases: [
    {
      en: "Bringing down a growing cloud bill without hurting performance",
      tr: "Büyüyen bir bulut faturasını performanstan ödün vermeden düşürme",
    },
    {
      en: "Replacing an unreliable outsourced system with one you own",
      tr: "Sürekli sorun çıkaran dış kaynaklı bir sistemi kendi sisteminizle değiştirme",
    },
    {
      en: "A second opinion before a large software investment",
      tr: "Büyük bir yazılım yatırımından önce ikinci bir görüş",
    },
    {
      en: "Preparing your systems so AI can work with your data",
      tr: "Yapay zekânın verinizle çalışabilmesi için sistemlerinizi hazırlama",
    },
  ],
  tech: [".NET", "Python", "Google Cloud", "Kubernetes", "Docker", "Microservices", "RabbitMQ", "MQTT / IoT", "PostgreSQL", "CI/CD"],
  relatedCases: ["iot-cloud", "hexagonal", "bare-metal"],
  faq: [
    {
      id: "arch-rewrite",
      question: { en: "Do we have to rewrite everything?", tr: "Her şeyi baştan mı yazmamız gerekir?" },
      answer: {
        en: "Usually not. The parts that cause the most trouble are renewed first, while the rest keeps running. You can stop after any step and still keep the benefit.",
        tr: "Çoğunlukla hayır. Önce en çok sorun çıkaran kısımlar yenilenir, kalanı çalışmaya devam eder. Her adımdan sonra durabilir, o adımın kazancını elinizde tutarsınız.",
      },
    },
    {
      id: "arch-part-time-how",
      question: { en: "How does a part-time architect work with our team?", tr: "Yarı zamanlı mimar ekibimizle nasıl çalışır?" },
      answer: {
        en: "With a weekly meeting, written support in between and regular reviews of important decisions. Your team keeps building; the direction and the risks are followed by a senior architect.",
        tr: "Haftalık toplantı, aradaki yazılı destek ve önemli kararların düzenli incelemesiyle. Geliştirmeyi ekibiniz sürdürür; yönü ve riskleri kıdemli bir mimar takip eder.",
      },
    },
    {
      id: "arch-ai",
      question: { en: "How is this related to AI?", tr: "Bunun yapay zekâ ile ilgisi ne?" },
      answer: {
        en: "AI needs access to your data and systems. If they are scattered or old, the architecture work comes first or runs alongside the first AI process.",
        tr: "Yapay zekânın verinize ve sistemlerinize erişmesi gerekir. Bunlar dağınık ya da eskiyse mimari iş önce gelir ya da ilk yapay zekâ süreciyle birlikte yürür.",
      },
    },
    {
      id: "architecture-pricing",
      question: { en: "How does pricing work?", tr: "Fiyatlandırma nasıl işliyor?" },
      answer: {
        en: "The architecture and cloud cost review has a fixed price, the part-time software architect has a monthly price, and the renewal plan is quoted by scope. Current prices are on the packages page, and you get a written proposal before any work starts.",
        tr: "Mimari ve bulut maliyeti incelemesi sabit fiyatlı, yarı zamanlı yazılım mimarı aylık ücretlidir; yenileme planı kapsama göre teklifle fiyatlanır. Güncel fiyatlar paketler sayfasında yazar; iş başlamadan önce yazılı teklif alırsınız.",
      },
    },
  ],
};
