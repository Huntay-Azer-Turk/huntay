import { SELLING_ENABLED } from "@/lib/site-mode";
import type { TimelineEntry } from "./types";

/**
 * Tam kariyer haritası: 2009'da algoritmik temellerden günümüzde Cloud-Native + Cognitive AI'ye.
 * Kronoloji: güncel → geçmiş.
 */
export const experience: TimelineEntry[] = [
  {
    id: "teknim-sdsm",
    org: {
      en: "Teknim Elektronik San. Tic. A.Ş.",
      tr: "Teknim Elektronik San. Tic. A.Ş.",
    },
    role: {
      en: "Software & Digital Solutions Manager",
      tr: "Yazılım ve Dijital Çözümler Müdürü",
    },
    period: { en: "Dec 2025 – Present", tr: "Ara 2025 – Günümüz" },
    location: { en: "Istanbul, Turkey · Hybrid", tr: "İstanbul, Türkiye · Hibrit" },
    highlights: [
      {
        en: "Leading the entire IoT and backend infrastructure for fire safety operations—focused on scalability, reliability, and opening up new markets.",
        tr: "Yangın güvenliği operasyonlarındaki tüm IoT ve backend altyapısının liderliğini yapıyorum—ölçeklenebilirlik, güvenilirlik ve yeni pazarlara açılım odaklı.",
      },
      {
        en: "I lead a team of five engineers and own the software roadmap.",
        tr: "Beş kişilik mühendis ekibini yönetiyor, yazılım yol haritasının sorumluluğunu taşıyorum.",
      },
      {
        en: "Architected an 'Agentic' support system using LangChain and LangGraph for complex chain-of-thought reasoning, looping, and branching, powered by Python vector databases (RAG).",
        tr: "Karmaşık karar verme süreçleri (chain of thought, looping, branching) için LangChain ve LangGraph kullanarak 'Agentic' bir destek sistemi tasarladım; Python tabanlı vektör veritabanlarıyla (RAG) güçlendirdim."
      },
      {
        en: "Later integrated this autonomous architecture into GCP with Dialogflow CX, Chatwoot, and Meta WhatsApp, improving help desk workload and response times by 30–70% across different projects.",
        tr: "Bu otonom mimariyi daha sonra GCP üzerinde Dialogflow CX, Chatwoot ve Meta WhatsApp ile entegre ederek farklı projelerde help desk iş yükünü ve yanıt sürelerini %30–70 iyileştirdim."
      },
      {
        en: "Future projection: migrating ERP data to BigQuery for AI agent swarms.",
        tr: "Gelecek vizyonu: ERP verilerini BigQuery'ye taşıyarak AI ajan sürüleri (swarm) kurmak."
      }
    ],
  },
  {
    id: "independent-bci",
    org: { en: "Independent", tr: "Bağımsız" },
    role: {
      en: "Brain-Computer Interfaces (BCI)",
      tr: "Brain-Computer Interfaces (BCI)",
    },
    period: { en: "Ongoing · spare time", tr: "Devam ediyor · boş zaman" },
    highlights: [
      {
        en: "I work on this on my own, in my spare time: Brain-Computer Interfaces (BCI) using EEG signals and LLMs for neurodivergent individuals.",
        tr: "Bunu bağımsız olarak, boş zamanlarımda yürütüyorum: nöroçeşitli bireyler için EEG sinyalleri ve LLM'ler kullanan Brain-Computer Interfaces (BCI).",
      },
    ],
  },
  {
    id: "startup-advisory",
    org: { en: "Startups", tr: "Startup'lar" },
    role: {
      en: "Advisor & Technical Support",
      tr: "Danışman ve Teknik Destek",
    },
    period: { en: "For years · ongoing", tr: "Yıllardır · devam ediyor" },
    highlights: [
      {
        en: "For years I have advised startups and supported them technically—architecture, shipping, and the decisions that keep a product moving.",
        tr: "Yıllardır startup'lara danışmanlık yapıyor ve teknik olarak destek veriyorum—mimari, ürünün hayata geçmesi ve onu ileride tutan kararlar.",
      },
    ],
  },
  {
    id: "teknim-arch",
    org: {
      en: "Teknim Elektronik San. Tic. A.Ş.",
      tr: "Teknim Elektronik San. Tic. A.Ş.",
    },
    role: {
      en: "Software Architect & Team Lead",
      tr: "Yazılım Mimarı ve Takım Lideri",
    },
    period: { en: "Nov 2020 – Nov 2025", tr: "Kas 2020 – Kas 2025" },
    location: { en: "Istanbul, Turkey", tr: "İstanbul, Türkiye" },
    highlights: [
      {
        en: "Replaced an outsourced and unreliable infrastructure by building a 60-70 microservice ecosystem from scratch on Linux—Docker, Kubernetes, RabbitMQ, MQTT.",
        tr: "Dışarıdan alınan ve sürekli kopan altyapıyı tamamen kapatıp, Linux üzerinde sıfırdan 60-70 mikroservislik bir ekosistem inşa ettim—Docker, Kubernetes, RabbitMQ, MQTT.",
      },
      {
        en: "Single platform serving 8 different device types (fire panels, intruder alarms, cameras, suppression systems) for 10,000+ devices and 100,000+ end users.",
        tr: "Yangın panelleri, hırsız alarmları, kameralar ve söndürme sistemleri dahil 8 farklı cihaz tipini, 10.000+ cihaz ve 100.000+ son kullanıcıya tek platformdan hizmet verecek şekilde birleştirdim.",
      },
      {
        en: "Migrated legacy monoliths to event-driven microservices on GCP—roughly 75% infrastructure cost reduction.",
        tr: "Eski monolit yapıları GCP üzerinde olay güdümlü mikroservislere taşıdım—altyapı maliyetlerinde yaklaşık %75 düşüş.",
      },
      {
        en: "Designed a Hexagonal Architecture that lets the same business logic run as either a 60+ service cloud platform OR as 3 lightweight Windows services for closed/military networks—zero business code change.",
        tr: "Aynı iş mantığının hem 60+ servisli bir bulut platformu hem de kapalı/askeri ağlar için 3 hafif Windows servisi olarak çalışmasını sağlayan Hexagonal mimari tasarladım—iş kodunda tek satır değişiklik yok.",
      },
      {
        en: "Built a one-click sandbox/debug architecture so any faulty device or user could be redirected to a safe environment without disrupting the 10,000+ devices in production.",
        tr: "Production'daki 10.000+ cihazı kesintiye uğratmadan, arıza yapan tek bir cihazı veya kullanıcıyı tek tıkla sandbox/debug ortamına yönlendiren bir mimari kurdum.",
      },
    ],
  },
  {
    // 8 Aralık 2026: öz geçmişle (2 sayfalık CV) aynı giriş; yan girişim, Teknim'deki görevle aynı dönemde.
    id: "kassara",
    org: { en: "Kassara", tr: "Kassara" },
    role: { en: "Founder & Lead Architect", tr: "Kurucu ve Baş Mimar" },
    period: { en: "2023 – 2025", tr: "2023 – 2025" },
    location: { en: "Istanbul, Turkey", tr: "İstanbul, Türkiye" },
    highlights: [
      {
        en: "Launched a consumer product built on computer vision and behavioral profiling, leading six developers from MVP to live release.",
        tr: "Bilgisayarlı görü ve davranış profillemesine dayanan bir tüketici ürününü, altı kişilik geliştirme ekibiyle MVP'den canlı sürüme taşıdım.",
      },
    ],
  },
  {
    id: "enmos",
    org: { en: "Enmos", tr: "Enmos" },
    role: { en: "Software Architect — Dynamic Systems", tr: "Yazılım Mimarı — Dinamik Sistemler" },
    period: { en: "2022", tr: "2022" },
    location: { en: "Istanbul, Turkey", tr: "İstanbul, Türkiye" },
    highlights: [
      {
        en: "Designed a meta-programming layer: a runtime SQL query and reporting engine using .NET, Blazor, React, DevExpress, and NoSQL.",
        tr: ".NET, Blazor, React, DevExpress ve NoSQL kullanarak çalışma zamanında (runtime) SQL sorgusu ve rapor üreten bir meta-programlama katmanı tasarladım."
      },
      {
        en: "Eliminated developer dependency for new reports by implementing dynamic filtering and scheduled cron-jobs for enterprise data analysis.",
        tr: "Dinamik filtreleme ve zamanlanmış görevler (cron-jobs) ekleyerek, kurumsal veri analizi ve yeni rapor ihtiyaçlarında yazılımcı bağımlılığını %100 ortadan kaldırdım."
      }
    ]
  },
  {
    id: "teknim-sse",
    org: {
      en: "Teknim Elektronik San. Tic. A.Ş.",
      tr: "Teknim Elektronik San. Tic. A.Ş.",
    },
    role: { en: "Senior Software Engineer", tr: "Kıdemli Yazılım Mühendisi" },
    period: { en: "Oct 2018 – Oct 2020", tr: "Eki 2018 – Eki 2020" },
    location: { en: "Istanbul, Turkey", tr: "İstanbul, Türkiye" },
    highlights: [
      {
        en: "Replaced an unmaintainable legacy C/C++ fire alarm configuration tool with a clean .NET core in just 45 days using Agile and TDD.",
        tr: "Sürekli çöken ve bakımı imkansız hale gelmiş eski C/C++ yangın alarm konfigürasyon aracını, Agile ve TDD ile sadece 45 günde .NET üzerinde sıfırdan yazdım.",
      },
      {
        en: "Industry-first: removed physical license dongles and shipped an ERP-integrated autonomous licensing service—then launched the first web-based fire monitoring system using React + MQTT.",
        tr: "Sektörde bir ilk: fiziksel donanım anahtarlarını (lisans dongle'ları) kaldırıp ERP entegreli otonom bir lisanslama servisi yazdım. Aynı altyapıyla React + MQTT kullanan ilk web tabanlı yangın izleme sistemini piyasaya sürdük.",
      },
      {
        en: "Built a mini-MES system that automatically reads device serial numbers on the production line and flashes the correct firmware—running for 6 years with zero production errors.",
        tr: "Üretim hattında cihazların seri numarasını okuyup doğru yazılımı (hex) otomatik gömen bir mini-MES sistemi geliştirdim—6 yıldır sıfır üretim hatası ile çalışıyor.",
      },
      {
        en: "Refactored critical C++ components into maintainable .NET Core microservices with Redis and RabbitMQ for high-throughput hardware messaging.",
        tr: "Kritik C++ bileşenlerini sürdürülebilir .NET Core mikroservislerine dönüştürdüm; Redis ve RabbitMQ ile yüksek hacimli donanım mesajlaşması.",
      },
    ],
  },
  {
    id: "nanomabna",
    org: {
      en: "Nano Mabna Iranian",
      tr: "Nano Mabna Iranian",
    },
    role: {
      en: "Senior Backend Developer & Team Lead",
      tr: "Kıdemli Backend Geliştirici ve Takım Lideri",
    },
    period: { en: "2016 – 2018", tr: "2016 – 2018" },
    location: { en: "Iran", tr: "İran" },
    highlights: [
      {
        en: "Inherited a centrifuge and spectrometer control system that crashed even on i7 + 8GB RAM. Refactored it from the ground up with async pipelines.",
        tr: "i7 işlemci ve 8GB RAM'de bile çöken bir santrifüj ve spektrometre kontrol sistemini devraldım. Asenkron iş hatlarıyla baştan yazdım.",
      },
      {
        en: "True Bare Metal win: 4x throughput increase while dropping the hardware requirement to a single-core Celeron with 1GB RAM.",
        tr: "Gerçek bir Bare Metal başarısı: Sistem hızını 4 katına çıkarırken donanım gereksinimini tek çekirdekli Celeron işlemci ve 1GB RAM seviyesine düşürdüm.",
      },
      {
        en: "Wrote custom algorithms turning raw optical signals into clinical lab results.",
        tr: "Ham optik sinyalleri klinik laboratuvar sonuçlarına dönüştüren özel algoritmalar yazdım.",
      },
    ],
  },
  {
    id: "pooyandegan",
    org: {
      en: "Pooyandegan Rah Saadat",
      tr: "Pooyandegan Rah Saadat",
    },
    role: {
      en: "Software Engineer — Real-Time Critical Care",
      tr: "Yazılım Mühendisi — Gerçek Zamanlı Kritik Bakım",
    },
    period: { en: "2013 – 2016", tr: "2013 – 2016" },
    location: { en: "Iran", tr: "İran" },
    highlights: [
      {
        en: "Built a zero-latency monitoring system for life-critical hardware: 14-channel ECG, SpO2, ventilators—using pure multi-threading and ConcurrentQueue to fully decouple I/O from UI.",
        tr: "Yaşamsal donanımlar (14 kanal EKG, SpO2, ventilatör) için sıfır gecikmeli bir izleme sistemi kurdum—saf multi-threading ve ConcurrentQueue ile I/O ve UI katmanlarını tamamen ayırdım.",
      },
      {
        en: "Synchronized data streams over both TCP/IP and Serial Port for bedside and central multi-patient monitoring.",
        tr: "TCP/IP ve Serial Port üzerinden eş zamanlı veri akışı sağlayarak hem hasta başı hem de merkezi çoklu hasta izleme yapılabilen bir sistem kurdum.",
      },
      {
        en: "Early IoT vision: streamed ambulance data directly into doctors' screens as an early warning system.",
        tr: "Erken dönem IoT vizyonu: Ambulans verisini doğrudan doktorların ekranına düşüren bir erken uyarı sistemi geliştirdim.",
      },
    ],
  },
  {
    id: "early-clinical",
    org: { en: "Independent Project", tr: "Bağımsız Proje" },
    role: {
      en: "Full-Stack Developer — Clinical Automation",
      tr: "Full-Stack Geliştirici — Klinik Otomasyonu",
    },
    period: { en: "2013", tr: "2013" },
    location: { en: "Iran", tr: "İran" },
    highlights: [
      {
        en: "Built a complete electronic health record (EHR), appointment, and finance management system for clinics on .NET + SQL Server.",
        tr: "Klinikler için .NET ve SQL Server üzerinde tam teşekküllü bir elektronik hasta kayıt (EHR), randevu ve finans yönetim sistemi geliştirdim.",
      },
    ],
  },
  {
    id: "early-cyber",
    org: { en: "Law Enforcement Cyber Crime Project", tr: "Kolluk Siber Suçlarla Mücadele Projesi" },
    role: {
      en: "Mobile Security Engineer — Digital Forensics",
      tr: "Mobil Güvenlik Mühendisi — Dijital Adli Bilişim",
    },
    period: { en: "2011", tr: "2011" },
    location: { en: "Iran", tr: "İran" },
    highlights: [
      {
        en: "Developed an Android (Java) application for authorized mobile forensics and evidence collection, built for a law enforcement cyber crime unit.",
        tr: "Bir kolluk siber suçlarla mücadele birimi için, yetkili mobil adli bilişim ve delil toplama amaçlı bir Android (Java) uygulaması geliştirdim.",
      },
      {
        en: "Hands-on work with Android internals, permission models and vulnerabilities shaped the zero-trust approach I bring to security architecture today.",
        tr: "Android iç yapısı, yetki modelleri ve zafiyetler üzerindeki bu deneyim, bugün güvenlik mimarisinde uyguladığım zero-trust yaklaşımının temelini oluşturdu.",
      },
    ],
  },
  {
    id: "early-ai",
    org: { en: "Academic Research", tr: "Akademik Araştırma" },
    role: {
      en: "Algorithm Engineer — Heuristic Optimization",
      tr: "Algoritma Mühendisi — Heuristic Optimization",
    },
    period: { en: "2009", tr: "2009" },
    location: { en: "Iran", tr: "İran" },
    highlights: [
      {
        en: "Replaced brute-force search algorithms with custom Genetic Algorithms and Ant Colony Optimization—my first real foothold in applied AI.",
        tr: "Brute-Force arama algoritmalarını yerine sıfırdan yazdığım Genetik Algoritmalar ve Karınca Kolonisi optimizasyonu koydum—uygulamalı yapay zekaya ilk ciddi adımım.",
      },
      {
        en: "Set the foundation for the resource-minimization mindset I still apply to every system I build.",
        tr: "Bugün hâlâ her sisteme uyguladığım kaynak minimizasyonu disiplininin temellerini bu proje attı.",
      },
    ],
  },
];

/**
 * Sitede gösterilmeyen girişler (11 Kasım 2026, tek odak): yan projeler, startup danışmanlığı ve 2009–2013 erken işler.
 * Profesyonel iş geçmişi kalır. Veriler silinmedi; MCP get_profile ve search dizin onayına kadar aynı.
 */
const SITE_HIDDEN_EXPERIENCE_IDS = new Set(["independent-bci", "startup-advisory", "kassara", "early-clinical", "early-cyber", "early-ai"]);
/** 12 Kasım 2026: öz geçmiş kipinde bütün kariyer; yalnız startup danışmanlığı yok (Huntay: "iş kuran" izleniminden çıkalım). */
const CV_HIDDEN_EXPERIENCE_IDS = new Set(["startup-advisory"]);
export const siteExperience: TimelineEntry[] = experience.filter(
  (item) => !(SELLING_ENABLED ? SITE_HIDDEN_EXPERIENCE_IDS : CV_HIDDEN_EXPERIENCE_IDS).has(item.id),
);
