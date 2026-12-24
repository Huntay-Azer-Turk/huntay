import type { CaseStudy } from "./types";

export const caseStudies: CaseStudy[] = [
  {
    id: "bare-metal",
    title: {
      en: "Bare Metal: 4x throughput on a single-core Celeron",
      tr: "Bare Metal: Tek çekirdekli Celeron'da 4x throughput",
    },
    action: {
      en: "Inherited a centrifuge/spectrometer control system that crashed on i7 + 8GB RAM. Stripped out the bloat, made the mechanical and optical pipelines fully async, and pulled analysis to the core.",
      tr: "i7 + 8GB RAM'de bile çöken bir santrifüj/spektrometre kontrol sistemini devraldım. Şişirilmiş kodu temizledim, mekanik ve optik akışları tamamen asenkron yaptım, veri analizini merkeze taşıdım.",
    },
    result: {
      en: "4x throughput while dropping the hardware requirement to a single-core Celeron with 1GB RAM. Real Bare Metal performance.",
      tr: "Sistem hızı 4 katına çıktı, donanım gereksinimi tek çekirdekli Celeron + 1GB RAM seviyesine düştü. Gerçek Bare Metal performans.",
    },
    tags: {
      en: ".NET · Multi-threading · Async · Hardware",
      tr: ".NET · Multi-threading · Async · Donanım",
    },
  },
  {
    id: "hexagonal",
    title: {
      en: "Hexagonal: 60+ service cloud → 3 Windows services",
      tr: "Hexagonal: 60+ servislik bulut → 3 Windows servisi",
    },
    action: {
      en: "Closed/military sites couldn't touch the internet. Because the system was built around Hexagonal Architecture and clean interfaces, I bypassed the API Gateway and merged just the Application Layer into a monolith.",
      tr: "İnternete çıkamayan kapalı/askeri tesisler için baştan Hexagonal mimari ve temiz interface'ler üzerine kurduğum sistemi değerlendirdim. API Gateway'i bypass edip sadece Application Layer'ı monolite indirdim.",
    },
    result: {
      en: "Kubernetes and RabbitMQ swapped for SQLite, MQTT, and in-memory. The full 60+ service cloud platform now runs as 3 lightweight Windows services—without changing a single line of business logic.",
      tr: "Kubernetes ve RabbitMQ; SQLite, MQTT ve In-Memory teknolojilerine düşürüldü. 60+ servislik bulut yapısı, tek satır iş mantığı değişmeden 3 hafif Windows servisi olarak çalışmaya başladı.",
    },
    tags: {
      en: "Hexagonal · Ports & Adapters · Monolith · On-premises",
      tr: "Hexagonal · Ports & Adapters · Monolit · On-premises",
    },
  },
  {
    id: "ai-ops",
    title: { en: "Help desk supported by AI", tr: "Yapay zekâ destekli yardım masası" },
    before: {
      en: "Repeated fault and documentation questions from dealers, technicians and users waited in line at the head office.",
      tr: "Bayi, teknisyen ve kullanıcıların tekrar eden arıza ve doküman soruları merkezde sıra bekliyordu.",
    },
    action: {
      en: "An assistant now answers them from the manuals and past tickets, on WhatsApp and the web, and hands the rest over to the team.",
      tr: "Soruları kılavuzlardan ve geçmiş taleplerden yanıtlayan, WhatsApp ve web üzerinde çalışan, kalanını ekibe devreden bir asistan kurduk.",
    },
    result: {
      en: "Help desk processes improved by 30–60%.",
      tr: "Yardım masası süreçleri %30–60 iyileşti.",
    },
    tags: { en: "Customer and technical support", tr: "Müşteri ve teknik destek" },
  },
  {
    id: "enmos-meta",
    title: { en: "Reports without waiting for a developer", tr: "Yazılımcı beklemeden rapor" },
    before: {
      en: "Every new report had to wait for a developer.",
      tr: "Her yeni rapor için bir yazılımcının işini bitirmesi bekleniyordu.",
    },
    action: {
      en: "We built a tool that lets users create, filter and schedule complex reports themselves.",
      tr: "Kullanıcıların karmaşık raporları kendilerinin hazırlayıp filtreleyebildiği ve zamanlayabildiği bir araç kurduk.",
    },
    result: {
      en: "Teams prepare their own reports; the bottleneck is gone.",
      tr: "Ekipler raporlarını kendileri hazırlıyor; darboğaz ortadan kalktı.",
    },
    tags: { en: "Reporting", tr: "Raporlama" },
  },
  {
    id: "iot-cloud",
    title: { en: "All field devices on one platform", tr: "Bütün saha cihazları tek platformda" },
    before: {
      en: "Eight types of field devices were managed through an outsourced system that kept losing its connection.",
      tr: "Sekiz farklı tipte saha cihazı, bağlantısı sürekli kopan dış kaynaklı bir sistemle yönetiliyordu.",
    },
    action: {
      en: "We replaced it with the company's own platform, with web and mobile apps.",
      tr: "Yerine web ve mobil uygulamalarıyla firmanın kendi platformunu kurduk.",
    },
    result: {
      en: "Every device is on one platform, and a single faulty device can be examined without stopping the others.",
      tr: "Bütün cihazlar tek platformda; arızalı tek bir cihaz, diğerleri durmadan incelenebiliyor.",
    },
    tags: { en: "Field service", tr: "Saha ve servis" },
  },
  {
    id: "sandbox",
    title: {
      en: "Production sandbox without disrupting 10,000 devices",
      tr: "10.000 cihazı bozmadan production sandbox",
    },
    action: {
      en: "Designed an A/B-test-style routing layer that lets engineers redirect a single faulty device or user into a sandbox/debug environment—live, on production traffic.",
      tr: "Mühendislerin, üretim trafiği üzerinde tek bir arızalı cihazı veya kullanıcıyı sandbox/debug ortamına yönlendirmesine izin veren A/B test tarzı bir yönlendirme katmanı tasarladım.",
    },
    result: {
      en: "Faster root-cause analysis with zero downtime for the other 10,000+ devices in production.",
      tr: "Production'daki diğer 10.000+ cihaz için sıfır kesintiyle çok daha hızlı kök neden analizi.",
    },
    tags: {
      en: "Production debugging · A/B routing · Zero downtime",
      tr: "Production debug · A/B yönlendirme · Sıfır kesinti",
    },
  },
  {
    // Kendi ürünü. Bu proje sitede ürün adıyla geçer (Huntay, 24 Aralık 2026: "o isimle değil").
    id: "sales-development-agent",
    title: {
      en: "AI Sales Development Agent: finds the right companies every day",
      tr: "Yapay Zekâ Müşteri Bulma Asistanı: her gün doğru firmaları bulur",
    },
    action: {
      en: "We built a system that finds companies matching a target, reads their own sources, checks each fact and drafts a first message for approval. Targets and rules change from settings, without code.",
      tr: "Hedefe uyan firmaları bulan, kaynaklarını okuyan, her bilgiyi doğrulayan ve ilk mesajı onaya hazırlayan bir sistem kurduk. Hedef ve kurallar kod yazmadan ayardan değişir.",
    },
    result: {
      en: "A fact is kept only if it is found on the source page. Follow-ups and replies are collected on one screen.",
      tr: "Bir bilgi ancak kaynak sayfada bulunuyorsa tutulur. Takipler ve yanıtlar tek ekranda toplanır.",
    },
    tags: {
      en: "Our own product · B2B sales",
      tr: "Kendi ürünümüz · B2B satış",
    },
  },
  {
    id: "linkedin-agent",
    title: {
      en: "LinkedIn Agent: a browser agent that looks at the screen",
      tr: "LinkedIn Agent: ekrana bakarak çalışan tarayıcı ajanı",
    },
    action: {
      en: "A personal project. Instead of scripting the page, a vision model drives a real browser through browser-use and a second model writes the text. Tasks run from a queue behind a FastAPI service with a small React admin panel.",
      tr: "Kişisel bir proje. Sayfayı betiklemek yerine, görsel bir model browser-use üzerinden gerçek bir tarayıcıyı yönetir; metni ikinci bir model yazar. Görevler FastAPI servisinin arkasındaki bir kuyruktan çalışır; küçük bir React yönetim paneli vardır.",
    },
    result: {
      en: "A hexagonal design with eight ports (browser, database, two model roles, network, notifications, worker, scheduler). Each provider is a plugin that can be swapped from configuration without touching the business code.",
      tr: "Sekiz portlu Hexagonal bir tasarım (tarayıcı, veritabanı, iki model rolü, ağ, bildirim, işçi, zamanlayıcı). Her sağlayıcı, iş koduna dokunmadan ayardan değiştirilebilen bir eklentidir.",
    },
    tags: {
      en: "Own project · Python · FastAPI · browser-use · Qwen-VL · Gemini",
      tr: "Kişisel proje · Python · FastAPI · browser-use · Qwen-VL · Gemini",
    },
  },
];

/** Sitede gösterilen projeler; teknik yan projeler gizli (24 Aralık 2026), tam liste öz geçmiş kipinde. */
const HIDDEN_CASE_IDS = new Set(["sandbox", "linkedin-agent"]);
export const siteCaseStudies: CaseStudy[] = caseStudies.filter((item) => !HIDDEN_CASE_IDS.has(item.id));

/** Ana sayfadaki üç örnek: önce / sonra anlatımıyla, teknik terim ve CV rakamı olmadan. */
const HOME_CASE_IDS = new Set(["ai-ops", "enmos-meta", "iot-cloud"]);
export const homeCaseStudies: CaseStudy[] = caseStudies.filter((item) => HOME_CASE_IDS.has(item.id));
