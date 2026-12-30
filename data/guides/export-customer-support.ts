import { sources } from "./sources";
import type { Guide } from "./types";

export const exportSupportGuide: Guide = {
  slug: "export-customer-support",
  topic: "manufacturing",
  serviceSlug: "ai-agents",
  publishedAt: "2026-12-30",
  updatedAt: "2026-12-30",
  title: {
    en: "How do exporters answer customers abroad without waiting a day?",
    tr: "Yurt dışındaki müşteriye geç dönmek nasıl önlenir?",
  },
  metaTitle: {
    en: "Answering Export Customers on Time",
    tr: "Yurt Dışı Müşteriye Zamanında Dönmek",
  },
  metaDescription: {
    en: "For exporting manufacturers: how many shared working hours you have with each market, what 4,664 exporters' websites showed and how to start without a night shift.",
    tr: "İhracat yapan üreticiler için: hangi pazarla kaç ortak mesai saatiniz var, 4.664 ihracatçının sitesinde ne gördük, gece vardiyası olmadan nasıl başlanır.",
  },
  answer: {
    en: "A customer abroad does not follow your working hours. A question that arrives at night and waits until the next afternoon costs a full day, and three such questions cost a week. The cure is not a night shift. Keep the answers to the most frequent questions ready in the customer's language, and for everything else say at once when you will reply.",
    tr: "Yurt dışındaki müşteri sizin mesai saatinize göre yaşamaz. Gece gelip ertesi gün öğleden sonraya kalan bir soru bir tam güne, böyle üç soru bir haftaya mal olur. Çözüm gece vardiyası değildir. En sık soruların cevabını müşterinin dilinde hazır tutun, kalanı için de ne zaman döneceğinizi hemen söyleyin.",
  },
  sections: [
    {
      id: "shared-hours",
      title: { en: "How many hours do you share?", tr: "Aynı anda kaç saat masadasınız?" },
      body: [
        {
          en: "If both sides work from 9 am to 6 pm, these are the hours in winter when Istanbul and the customer are at their desks at the same time:",
          tr: "İki taraf da 09.00–18.00 çalışıyorsa, kış saatinde İstanbul ile müşterinin aynı anda masada olduğu süre şöyle:",
        },
      ],
      list: [
        { en: "Dubai: 8 hours", tr: "Dubai: 8 saat" },
        { en: "Germany: 7 hours", tr: "Almanya: 7 saat" },
        { en: "United Kingdom: 6 hours", tr: "İngiltere: 6 saat" },
        { en: "China: 4 hours", tr: "Çin: 4 saat" },
        { en: "Brazil (São Paulo): 3 hours", tr: "Brezilya (São Paulo): 3 saat" },
        { en: "New York: 1 hour", tr: "New York: 1 saat" },
        { en: "Los Angeles: none", tr: "Los Angeles: hiç" },
      ],
    },
    {
      id: "one-hour-a-day",
      title: { en: "With New York you have one hour a day", tr: "New York ile günde bir saatiniz var" },
      body: [
        {
          en: "If you miss that hour, the answer moves to the next day. Asking for the model, then the voltage, then a photo takes three days, although each question needs two minutes. For distant markets the skill is not replying fast; it is asking everything in the first reply.",
          tr: "O bir saati kaçırırsanız cevap ertesi güne kalır. Önce modeli, sonra voltajı, sonra fotoğrafı sormak üç gün sürer; oysa her soru iki dakikalıktır. Uzak pazarda ustalık hızlı dönmek değil, gereken her şeyi ilk cevapta sormaktır.",
        },
      ],
    },
    {
      id: "what-we-saw",
      title: { en: "What 4,664 exporters offer today", tr: "4.664 ihracatçı bugün ne sunuyor?" },
      body: [
        {
          en: "Of the 12,628 Turkish manufacturers' websites we read in late 2026, 4,664 say that they export. We saw a WhatsApp line on 1,345 of them and a live chat tool on 125. On 3,242 we saw neither. A customer who has a question at midnight Istanbul time fills in a form there and waits, without knowing for how long.",
          tr: "2026 sonunda sitesini okuduğumuz 12.628 Türk üreticinin 4.664'ü ihracat yaptığını yazıyordu. 1.345'inde WhatsApp hattı, 125'inde canlı destek aracı gördük. 3.242'sinde ikisi de yoktu. İstanbul'da gece yarısıyken sorusu olan müşteri orada bir form doldurur ve bekler; ne kadar bekleyeceğini de bilmez.",
        },
      ],
    },
    {
      id: "language",
      title: { en: "Language matters most after the sale", tr: "Dil en çok satıştan sonra önemli" },
      body: [
        {
          en: "In a survey of 8,709 consumers in 29 countries, Türkiye among them, 75% said they are more likely to buy the same brand again if customer care is in their own language. It is a consumer survey, not an industrial one. But the technician standing next to your machine with an error on the screen is a person too, and may not read English well.",
          tr: "Türkiye'nin de aralarında olduğu 29 ülkede 8.709 tüketiciyle yapılan bir araştırmada katılanların %75'i, satış sonrası destek kendi dilindeyse aynı markayı yeniden alma ihtimalinin arttığını söyledi. Bu bir tüketici araştırması, sanayi alıcısını ölçmüyor. Ama makinenizin başında ekrandaki hataya bakan teknisyen de bir insan ve İngilizcesi iyi olmayabilir.",
        },
        {
          en: "In many companies one person carries all foreign correspondence. When that person is at a trade fair, exports go quiet.",
          tr: "Birçok firmada bütün yurt dışı yazışmasını tek kişi taşır. O kişi fuardayken ihracat susar.",
        },
      ],
    },
    {
      id: "this-week",
      title: { en: "How to start without a night shift", tr: "Gece vardiyası olmadan nasıl başlanır?" },
      ordered: true,
      body: [],
      list: [
        {
          en: "Open the last 30 emails from abroad and pick the ten questions that come up most.",
          tr: "Yurt dışından gelen son 30 e-postayı açın, en çok geçen on soruyu seçin.",
        },
        {
          en: "Write the answers once, in your two strongest export languages. Have a dealer in that country read the technical terms.",
          tr: "Cevapları bir kez, en çok satış yaptığınız iki dilde yazın. Teknik terimleri o ülkedeki bir bayinize okutun.",
        },
        {
          en: "For every product family prepare one message that asks for everything at once: model, serial number, voltage, photo.",
          tr: "Her ürün ailesi için gereken her şeyi bir kerede soran tek bir mesaj hazırlayın: model, seri numarası, voltaj, fotoğraf.",
        },
        {
          en: "Outside working hours, send an automatic reply with a time in the customer's own clock: “We will answer by 10 am New York time.”",
          tr: "Mesai dışında, müşterinin kendi saatiyle dönüş zamanı veren otomatik bir yanıt gönderin: “New York saatiyle 10.00'a kadar döneceğiz.”",
        },
      ],
    },
    {
      id: "ai",
      title: { en: "What AI can answer at night", tr: "Yapay zekâ gece neyi yanıtlayabilir?" },
      body: [
        {
          en: "Questions whose answer is written: installation, part numbers, fault codes, documents, delivery times you have already set. It replies in the customer's language and leaves the open ones on your desk in Turkish in the morning.",
          tr: "Cevabı yazılı olanları: kurulum, parça numarası, hata kodu, belge, sizin belirlediğiniz teslim süresi. Müşterinin dilinde yanıt verir, açık kalanları sabah masanıza Türkçe bırakır.",
        },
        {
          en: "Price negotiation, contract terms, customs and warranty decisions should wait for a person, even if that means the next day.",
          tr: "Fiyat pazarlığı, sözleşme şartı, gümrük ve garanti kararı ertesi güne kalsa bile bir insanı beklemelidir.",
        },
      ],
    },
  ],
  faq: [
    {
      id: "guide-export-translation",
      question: { en: "Is machine translation reliable for technical answers?", tr: "Teknik cevaplarda makine çevirisine güvenilir mi?" },
      answer: {
        en: "For a text you have checked once, yes: translate it, let someone who knows the product read it and use the same text every time. Do not send an unchecked translation for anything about safety or electrical connection.",
        tr: "Bir kez kontrol edilmiş metinde evet: çevirin, ürünü bilen birine okutun ve hep aynı metni kullanın. Güvenlik ya da elektrik bağlantısıyla ilgili bir cevabı kontrol edilmemiş çeviriyle göndermeyin.",
      },
    },
    {
      id: "guide-export-language",
      question: { en: "Which language should we start with?", tr: "Hangi dilden başlamalıyız?" },
      answer: {
        en: "Not the biggest market but the one where questions take longest to close. Look at the last 30 emails: the language with the longest chains is the right start.",
        tr: "En büyük pazardan değil, soruların en geç kapandığı pazardan. Son 30 e-postaya bakın: yazışmanın en çok uzadığı dil doğru başlangıçtır.",
      },
    },
  ],
  sources: [sources.manufacturerSites, sources.ownLanguage],
};
