import { SELLING_ENABLED } from "@/lib/site-mode";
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
    // 11 Kasım 2026, Huntay: tek projenin "3 mühendisle 100.000 kullanıcı" anlatımı absürt duruyordu; sonuçlar Huntay'ın
    // verdiği aralıklarla yazıldı. 12 Kasım 2026: öz geçmiş kipi — danışmanlık dili ("firmalarda kurduk") yerine proje
    // anlatımı; oranlar aynı set. Kimlik aynı (#case-ai-ops).
    id: "ai-ops",
    title: {
      en: "AI-supported help desk system",
      tr: "Yapay zekâ destekli help desk sistemi",
    },
    action: {
      en: "Designed a support system based on LangChain, LangGraph and RAG that answers repetitive fault and documentation questions from dealers, technicians and users using manuals and past tickets; integrated it on GCP with Dialogflow CX, Chatwoot and WhatsApp.",
      tr: "Bayi, teknisyen ve kullanıcılardan gelen tekrarlı arıza ve doküman sorularını kılavuzlar ve geçmiş taleplerle yanıtlayan, LangChain, LangGraph ve RAG tabanlı bir destek sistemi tasarladım; GCP üzerinde Dialogflow CX, Chatwoot ve WhatsApp ile entegre ettim.",
    },
    result: {
      en: "Across different projects, help desk workload and response times improved by 30–70% and customer satisfaction by 15–40%, with a 10–30% improvement in costs and sales.",
      tr: "Farklı projelerde help desk iş yükü ve yanıt süreleri %30–70, müşteri memnuniyeti %15–40 iyileşti; maliyet ve satışlarda %10–30 iyileşme sağlandı.",
    },
    tags: {
      en: "Help desk · RAG · LangGraph · Dialogflow CX",
      tr: "Help desk · RAG · LangGraph · Dialogflow CX",
    },
  },
  {
    id: "enmos-meta",
    title: {
      en: "Reports without waiting for a developer",
      tr: "Yazılımcı beklemeden rapor",
    },
    action: {
      en: "Every new report needed a developer. We built an engine that lets users create, filter and schedule complex reports themselves.",
      tr: "Her yeni rapor bir yazılımcı gerektiriyordu. Kullanıcıların karmaşık raporları kendilerinin oluşturup filtreleyebildiği ve zamanlayabildiği bir motor kurduk.",
    },
    result: {
      en: "Teams create and schedule their own reports; the developer bottleneck for reporting is gone.",
      tr: "Ekipler raporlarını kendileri hazırlayıp zamanlıyor; raporlamadaki yazılımcı darboğazı ortadan kalktı.",
    },
    tags: {
      en: "Reporting · ERP data · Self-service",
      tr: "Raporlama · ERP verisi · Self-servis",
    },
  },
  {
    id: "iot-cloud",
    title: {
      en: "10,000+ field devices on one platform",
      tr: "10.000+ saha cihazı tek platformda",
    },
    action: {
      en: "Field devices of 8 types (fire panels, intruder alarms, cameras, suppression systems) were managed through an unreliable outsourced system. We replaced it with a single platform of our own, with web and mobile apps.",
      tr: "8 farklı tipte saha cihazı (yangın panelleri, hırsız alarmları, kameralar, söndürme sistemleri) sürekli kopan dış kaynaklı bir sistemle yönetiliyordu. Yerine web ve mobil uygulamalarıyla tek bir kendi platformumuzu kurduk.",
    },
    result: {
      en: "One platform now serves 10,000+ devices and 100,000+ users, and engineers can debug a single faulty device without disrupting the rest.",
      tr: "Tek platform artık 10.000+ cihaza ve 100.000+ kullanıcıya hizmet veriyor; mühendisler arızalı tek bir cihazı diğerlerini kesintiye uğratmadan inceleyebiliyor.",
    },
    tags: {
      en: "Field devices · IoT · Mobile · Service data",
      tr: "Saha cihazları · IoT · Mobil · Servis verisi",
    },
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
    // 8 Aralık 2026: kişisel projeler (öz geçmişteki "Own projects" ile aynı). Satış kipinde görünmez (SITE_CASE_IDS).
    id: "lead-radar",
    title: {
      en: "Lead Radar: a research pipeline that proves what it finds",
      tr: "Lead Radar: bulduğunu kanıtlayan araştırma hattı",
    },
    action: {
      en: "A personal project. I built a pipeline driven by campaign files: it finds companies or products that match a brief, reads the sources and lets a local model extract the facts. Filtering, verification and scoring are plain code and configuration; the model only reads.",
      tr: "Kişisel bir proje. Kampanya dosyalarıyla yönetilen bir hat kurdum: tarife uyan firmaları ya da ürünleri bulur, kaynakları okur ve bilgiyi yerel bir modele çıkarttırır. Eleme, doğrulama ve puanlama düz kod ve ayardır; model yalnızca okur.",
    },
    result: {
      en: "A fact is kept only if its quote is found on the source page. Thirteen packages in one repository, every outside service behind an interface, PostgreSQL and RabbitMQ on Docker, and a local model on my own GPU machine.",
      tr: "Bir bilgi ancak alıntısı kaynak sayfada bulunuyorsa tutulur. Tek depoda on üç paket, her dış servis bir arayüzün arkasında; Docker üzerinde PostgreSQL ve RabbitMQ, kendi GPU makinemde yerel model.",
    },
    tags: {
      en: "Own project · Python · FastAPI · PostgreSQL · RabbitMQ · Ollama",
      tr: "Kişisel proje · Python · FastAPI · PostgreSQL · RabbitMQ · Ollama",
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

/**
 * Sitede gösterilen vakalar (11 Kasım 2026, Huntay: "sitenin odak noktası tek bir şey; her şey yapan izleniminden
 * çıkıyoruz"). Yalnız teknik servis ve help desk asistanını kanıtlayan vaka. Diğerleri silinmedi: MCP search/fetch
 * (lib/content.ts) dizin onayına kadar aynı kalır.
 */
export const SITE_CASE_IDS = ["ai-ops"] as const;
/** 12 Kasım 2026: öz geçmiş kipinde (lib/site-mode.ts) bütün projeler. */
export const siteCaseStudies: CaseStudy[] = SELLING_ENABLED
  ? caseStudies.filter((item) => (SITE_CASE_IDS as readonly string[]).includes(item.id))
  : caseStudies;
