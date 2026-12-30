import type { Guide } from "./types";

export const aiTransformationCostGuide: Guide = {
  slug: "ai-transformation-cost",
  topic: "basics",
  serviceSlug: "ai-agents",
  publishedAt: "2026-12-24",
  updatedAt: "2026-12-24",
  title: {
    en: "How much does AI transformation cost?",
    tr: "Yapay zekâ dönüşümü ne kadar tutar?",
  },
  metaTitle: {
    en: "AI Transformation Cost: Prices and Payback",
    tr: "Yapay Zekâ Dönüşümü Fiyatları ve Geri Dönüş",
  },
  metaDescription: {
    en: "What AI transformation costs: fixed prices for the scan and the pilot, what changes the total, running costs and a simple way to calculate the payback.",
    tr: "Yapay zekâ dönüşümünün maliyeti: inceleme ve pilotun sabit fiyatları, toplamı değiştiren etkenler, işletme giderleri ve geri dönüş hesabı.",
  },
  answer: {
    en: "With us, the first scan costs {price:ai-opportunity-scan}, a 3-week pilot in one process {price:ai-agent-pilot}, and the production rollout starts at {price:ai-production-rollout} (VAT excluded). The total depends mostly on the number of processes, the systems to connect and the state of your data. If you continue with the pilot, the scan fee is deducted from it.",
    tr: "Bizde ilk inceleme {price:ai-opportunity-scan}, tek süreçte 3 haftalık pilot {price:ai-agent-pilot} tutar; canlı kurulum {price:ai-production-rollout} tutarından başlar (KDV hariç). Toplamı en çok süreç sayısı, bağlanacak sistemler ve verinin durumu belirler. Pilota devam ederseniz inceleme ücreti pilottan düşülür.",
  },
  sections: [
    {
      id: "what-changes-price",
      title: { en: "What changes the price?", tr: "Fiyatı ne değiştirir?" },
      body: [],
      list: [
        { en: "Number of processes: each one has its own rules, data and test.", tr: "Süreç sayısı: her sürecin kuralı, verisi ve testi ayrıdır." },
        { en: "Systems to connect: a single email inbox is simple, an old ERP without an interface takes more work.", tr: "Bağlanacak sistemler: tek bir e-posta kutusu kolaydır, bağlantı arayüzü olmayan eski bir ERP daha çok iş ister." },
        { en: "State of the data: scattered or outdated documents have to be cleaned first.", tr: "Verinin durumu: dağınık ya da güncel olmayan dokümanlar önce toparlanır." },
        { en: "Data protection: running the model on your own servers costs more than using a cloud service.", tr: "Veri güvenliği: modeli kendi sunucunuzda çalıştırmak, bulut hizmeti kullanmaktan pahalıdır." },
      ],
    },
    {
      id: "running-costs",
      title: { en: "Costs other than setup", tr: "Kurulum dışındaki giderler" },
      body: [
        {
          en: "Ask about these three items in every quote, because they continue after the project ends:",
          tr: "Aldığınız her teklifte şu üç kalemi sorun, çünkü proje bittikten sonra da devam ederler:",
        },
      ],
      list: [
        { en: "Usage fee of the AI model (it grows with the number of transactions)", tr: "Yapay zekâ modelinin kullanım ücreti (işlem sayısıyla artar)" },
        { en: "Hosting and maintenance", tr: "Barındırma ve bakım" },
        { en: "Your own team's time for checking and approving", tr: "Kendi ekibinizin kontrol ve onaya ayıracağı zaman" },
      ],
    },
    {
      id: "payback",
      title: { en: "How to calculate the payback", tr: "Geri dönüş nasıl hesaplanır?" },
      body: [
        {
          en: "Multiply the hours the job takes each month by the hourly cost to the company, then by the time you expect to save. An example calculation: if preparing quotes takes 100 hours a month and an hour costs the company $20, the job costs $2,000 a month. If the time falls by 30%, the saving is $600 a month.",
          tr: "İşin ayda aldığı saati, saatin firmaya maliyetiyle ve beklediğiniz süre kazancıyla çarpın. Örnek hesap: teklif hazırlamak ayda 100 saat alıyorsa ve bir saatin firmaya maliyeti 400 TL ise bu iş ayda 40.000 TL tutar. Süre %30 kısalırsa ayda 12.000 TL kazanırsınız.",
        },
        {
          en: "Add what is not visible in this calculation: quotes sent on the same day, customers answered at night, fewer entry mistakes. If the result still does not cover the cost within a reasonable time, choose another process.",
          tr: "Bu hesapta görünmeyenleri de ekleyin: aynı gün giden teklifler, gece yanıtlanan müşteriler, azalan giriş hataları. Sonuç yine de maliyeti makul bir sürede karşılamıyorsa başka bir süreç seçin.",
        },
      ],
    },
    {
      id: "when-not",
      title: { en: "When is it not worth it?", tr: "Ne zaman değmez?" },
      body: [
        {
          en: "If the job is done a few times a month, changes completely each time, or its rules are not written anywhere, putting the process in order first brings more than AI.",
          tr: "İş ayda birkaç kez yapılıyorsa, her seferinde baştan sona değişiyorsa ya da kuralları hiçbir yerde yazmıyorsa, önce süreci düzene koymak yapay zekâdan daha çok kazandırır.",
        },
      ],
    },
  ],
  faq: [
    {
      id: "guide-cost-guarantee",
      question: { en: "What if the scan finds nothing useful?", tr: "İnceleme sonunda işe yarar bir şey çıkmazsa ne olur?" },
      answer: {
        en: "If the scan does not give you at least 3 workable opportunities specific to your company, we refund the full fee.",
        tr: "Size özel, uygulanabilir en az 3 fırsat sunamazsak ücretin tamamını iade ederiz.",
      },
    },
    {
      id: "guide-cost-fixed",
      question: { en: "Is the price fixed?", tr: "Fiyat sabit mi?" },
      answer: {
        en: "The scan and the first process pilot have fixed prices. The exact price of the rollout is given in writing after the pilot, because by then what has to be connected is clear.",
        tr: "İnceleme ve ilk süreç pilotu sabit fiyatlıdır. Canlı kurulumun kesin fiyatı pilottan sonra yazılı olarak verilir, çünkü neyin bağlanacağı o zaman netleşir.",
      },
    },
  ],
};
