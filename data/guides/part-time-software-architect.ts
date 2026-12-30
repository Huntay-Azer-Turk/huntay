import type { Guide } from "./types";

export const partTimeArchitectGuide: Guide = {
  slug: "part-time-software-architect",
  topic: "basics",
  serviceSlug: "software-architecture",
  publishedAt: "2026-12-24",
  updatedAt: "2026-12-24",
  title: {
    en: "What is a part-time software architect, and when do you need one?",
    tr: "Yarı zamanlı yazılım mimarı nedir, ne zaman gerekir?",
  },
  metaTitle: {
    en: "What Is a Part-Time Software Architect?",
    tr: "Yarı Zamanlı Yazılım Mimarı Nedir?",
  },
  metaDescription: {
    en: "What a part-time software architect does, when a company needs one, how it differs from a full-time hire or an agency, and what it costs per month.",
    tr: "Yarı zamanlı yazılım mimarı ne yapar, firma ne zaman ihtiyaç duyar, tam zamanlı çalışandan ve yazılım firmasından farkı nedir, aylık ücreti ne kadardır.",
  },
  answer: {
    en: "A part-time software architect is a senior expert who guides a company's software and technology decisions regularly, without a full-time position. They set the technical direction, watch the risks and costs, and support the team that writes the code. It suits companies whose software matters to the business but who do not have enough work for a full-time architect.",
    tr: "Yarı zamanlı yazılım mimarı, firmanın yazılım ve teknoloji kararlarını tam zamanlı kadro açılmadan, düzenli olarak yöneten kıdemli bir uzmandır. Teknik yönü belirler, riskleri ve maliyeti izler, kodu yazan ekibe destek olur. Yazılımı işi için önemli olan ama tam zamanlı mimara yetecek işi olmayan firmalara uygundur.",
  },
  sections: [
    {
      id: "what-they-do",
      title: { en: "What do they do?", tr: "Ne yapar?" },
      body: [],
      list: [
        { en: "Decides with your team what to build, what to buy and what to leave alone", tr: "Neyin yazılacağına, neyin satın alınacağına ve neye dokunulmayacağına ekibinizle birlikte karar verir" },
        { en: "Reviews the architecture and the cloud bill, and shows where money is lost", tr: "Mimariyi ve bulut faturasını inceler, paranın nerede kaybedildiğini gösterir" },
        { en: "Evaluates supplier quotes and technical promises on your side of the table", tr: "Tedarikçi tekliflerini ve teknik vaatleri sizin tarafınızda değerlendirir" },
        { en: "Plans where AI fits in and in what order", tr: "Yapay zekânın nereye, hangi sırayla gireceğini planlar" },
        { en: "Coaches the developers and helps with hiring", tr: "Geliştiricilere koçluk yapar, işe alımda yardımcı olur" },
      ],
    },
    {
      id: "when",
      title: { en: "When do you need one?", tr: "Ne zaman gerekir?" },
      body: [],
      list: [
        { en: "The software slows down or stops as the company grows", tr: "Firma büyüdükçe yazılım yavaşlıyor ya da kesiliyorsa" },
        { en: "Every small change takes weeks and nobody can explain why", tr: "Her küçük değişiklik haftalar sürüyor ve kimse nedenini açıklayamıyorsa" },
        { en: "The cloud bill rises every month", tr: "Bulut faturası her ay artıyorsa" },
        { en: "Technical decisions depend on a single developer or an outside company", tr: "Teknik kararlar tek bir geliştiriciye ya da dışarıdaki bir firmaya bağlıysa" },
        { en: "You are about to renew an old system or start with AI", tr: "Eski bir sistemi yenilemek ya da yapay zekâya başlamak üzereyseniz" },
      ],
    },
    {
      id: "differences",
      title: { en: "Full-time architect, software agency or part-time?", tr: "Tam zamanlı mimar mı, yazılım firması mı, yarı zamanlı mı?" },
      body: [
        {
          en: "A full-time architect is the right choice when there are new technical decisions every day and more than one team to lead. A software agency builds what you ask for, but it is not independent when it evaluates its own work. A part-time architect looks at the decisions from your side and leaves when the need ends.",
          tr: "Her gün yeni teknik karar alınıyorsa ve yönetilecek birden çok ekip varsa tam zamanlı mimar doğru seçimdir. Yazılım firması istediğinizi üretir ama kendi işini değerlendirirken bağımsız değildir. Yarı zamanlı mimar kararlara sizin tarafınızdan bakar ve ihtiyaç bitince ayrılır.",
        },
      ],
    },
    {
      id: "how-it-works",
      title: { en: "How does it work, and what does it cost?", tr: "Nasıl çalışır, ücreti ne kadar?" },
      body: [
        {
          en: "With us it is up to 15 hours a month: a weekly 1-hour meeting, written support in between and reviews of important decisions. The fee is {price:fractional-architect-monthly} (VAT excluded), with a minimum of 3 months. If you first want to see the current state, you can start with the architecture and cloud cost review ({price:architecture-cloud-review}).",
          tr: "Bizde ayda 15 saate kadar çalışılır: haftalık 1 saatlik toplantı, aradaki yazılı destek ve önemli kararların incelemesi. Ücreti {price:fractional-architect-monthly} (KDV hariç), süre en az 3 aydır. Önce bugünkü durumu görmek isterseniz mimari ve bulut maliyeti incelemesiyle ({price:architecture-cloud-review}) başlayabilirsiniz.",
        },
      ],
    },
  ],
  faq: [
    {
      id: "guide-architect-cto",
      question: { en: "Is this the same as a fractional CTO?", tr: "Dışarıdan CTO (fractional CTO) ile aynı şey mi?" },
      answer: {
        en: "They overlap. A fractional CTO also manages people, budget and strategy; a part-time software architect focuses on the systems and the technical decisions.",
        tr: "Birbirine yakındır. Dışarıdan CTO insan, bütçe ve strateji yönetimini de üstlenir; yarı zamanlı yazılım mimarı sistemlere ve teknik kararlara odaklanır.",
      },
    },
    {
      id: "guide-architect-no-team",
      question: { en: "Can we work this way without a software team?", tr: "Yazılım ekibimiz yoksa da çalışabilir miyiz?" },
      answer: {
        en: "Yes. In that case the architect defines the need, compares the suppliers and checks their work on your behalf.",
        tr: "Evet. Bu durumda mimar ihtiyacı tanımlar, tedarikçileri karşılaştırır ve yaptıkları işi sizin adınıza kontrol eder.",
      },
    },
  ],
};
