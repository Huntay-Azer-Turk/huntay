import { sources } from "./sources";
import type { Guide } from "./types";

export const orderStatusGuide: Guide = {
  slug: "order-status-questions",
  topic: "manufacturing",
  serviceSlug: "ai-agents",
  publishedAt: "2026-12-30",
  updatedAt: "2026-12-30",
  title: {
    en: "“Where is my order?” How do manufacturers reduce these calls?",
    tr: "“Siparişim nerede?” aramaları nasıl azalır?",
  },
  metaTitle: {
    en: "Fewer “Where Is My Order?” Calls",
    tr: "“Siparişim Nerede?” Aramaları Nasıl Azalır?",
  },
  metaDescription: {
    en: "For manufacturers: why one order question stops four people, why four stages are enough and how to tell the customer about a delay before they call.",
    tr: "Üreticiler için: tek bir sipariş sorusu neden dört kişiyi durdurur, neden dört aşama yeter ve gecikme müşteri aramadan nasıl haber verilir.",
  },
  answer: {
    en: "Customers call because they have heard nothing, not because they are impatient. Write the stage of every open order in one table once a day, and tell the customer about a delay before they ask. That removes most of the reason to call, and you do not need new production software to begin.",
    tr: "Müşteri sabırsız olduğu için değil, haber alamadığı için arar. Açık siparişlerin aşamasını günde bir kez tek tabloya yazın, gecikmeyi müşteri sormadan siz haber verin. Aramanın nedeni büyük ölçüde ortadan kalkar; başlamak için yeni bir üretim programına da gerek yoktur.",
  },
  sections: [
    {
      id: "four-people",
      title: { en: "One question stops four people", tr: "Bir soru dört kişiyi durdurur" },
      body: [
        {
          en: "The customer asks sales. Sales calls the production manager. He walks to the line and asks the operator. The answer comes back the same way: “It ships on Friday.” If it does not ship on Friday, the tour starts again from the beginning.",
          tr: "Müşteri satışa sorar. Satış üretim şefini arar. Şef hattın başına gidip operatöre sorar. Cevap aynı yoldan geri döner: “Cuma çıkar.” Cuma çıkmazsa tur baştan başlar.",
        },
        {
          en: "None of these four people produced anything in that quarter of an hour, and the information was in the factory all along.",
          tr: "O on beş dakikada bu dört kişinin hiçbiri bir şey üretmedi. Üstelik bilgi baştan beri fabrikanın içindeydi.",
        },
      ],
    },
    {
      id: "four-stages",
      title: { en: "Four stages are enough", tr: "Dört aşama yeter" },
      body: [
        {
          en: "The customer does not need to know which machine the part is on. The more stages you define, the fewer of them will be kept up to date. These four answer nearly every question:",
          tr: "Müşterinin parçanın hangi tezgâhta olduğunu bilmesi gerekmez. Ne kadar çok aşama tanımlarsanız o kadar azı güncel kalır. Şu dördü sorunun büyük kısmını yanıtlar:",
        },
      ],
      list: [
        { en: "Planned: the material is ready or on its way, the start date is set", tr: "Planlandı: malzeme hazır ya da yolda, başlama günü belli" },
        { en: "In production", tr: "Üretimde" },
        { en: "In inspection and packing", tr: "Kontrolde ve paketlemede" },
        { en: "Shipped: date and transport company", tr: "Sevk edildi: tarih ve nakliye firması" },
      ],
    },
    {
      id: "bad-news-first",
      title: { en: "Give the bad news first", tr: "Kötü haberi önce siz verin" },
      body: [
        {
          en: "A delay the customer learns from you is a plan change. The same delay learned by calling is a broken promise. The number of days is the same; what remains in the customer's mind is not.",
          tr: "Müşterinin sizden duyduğu gecikme bir plan değişikliğidir. Arayıp öğrendiği aynı gecikme, tutulmamış bir sözdür. Gün sayısı aynıdır, akılda kalan aynı değildir.",
        },
        {
          en: "So make one rule: on the day the date moves, the customer hears it that same day, with the new date.",
          tr: "Bu yüzden tek bir kural koyun: teslim günü değiştiyse müşteri bunu aynı gün, yeni tarihiyle birlikte duyar.",
        },
      ],
    },
    {
      id: "what-we-saw",
      title: { en: "Almost nobody shows it", tr: "Bunu gösteren neredeyse yok" },
      body: [
        {
          en: "In the last days of 2026 we looked for order tracking on the websites of 3,039 Turkish manufacturers. We saw it on 73 of them, about two in a hundred. A customer who can look for themselves is still a small but noticeable difference.",
          tr: "2026'nın son günlerinde 3.039 Türk üreticinin sitesinde sipariş takibi aradık. 73'ünde gördük; yüzde iki kadar. Yani müşterinin kendi bakabilmesi, bugün hâlâ sizi ayıran küçük bir fark.",
        },
      ],
    },
    {
      id: "this-week",
      title: { en: "Begin with a table", tr: "Bir tabloyla başlayın" },
      ordered: true,
      body: [],
      list: [
        {
          en: "For five days, count how many times sales calls production to ask about an order.",
          tr: "Beş gün boyunca satışın sipariş sormak için üretimi kaç kez aradığını sayın.",
        },
        {
          en: "List the open orders in one shared table: customer, product, promised date, stage.",
          tr: "Açık siparişleri tek bir ortak tabloya yazın: müşteri, ürün, söz verilen tarih, aşama.",
        },
        {
          en: "Give one person ten minutes at the end of every day to update the stages.",
          tr: "Her günün sonunda aşamaları güncellemek için bir kişiye on dakika ayırın.",
        },
        {
          en: "Every morning, write to the customers whose date has moved. Only to them.",
          tr: "Her sabah tarihi değişen müşterilere yazın. Yalnız onlara.",
        },
      ],
    },
    {
      id: "ai",
      title: { en: "You may not need AI here", tr: "Burada yapay zekâya gerek olmayabilir" },
      body: [
        {
          en: "If the table is correct, a simple automatic message is enough: the stage changes, the customer gets a line. AI becomes useful when customers write in their own way, for example “what happened to that job from last month?”, and someone has to work out which order they mean.",
          tr: "Tablo doğruysa basit bir otomatik mesaj yeter: aşama değişir, müşteriye bir satır gider. Yapay zekâ, müşteri kendi bildiği gibi yazdığında işe yarar: “Bizim geçen ayki iş ne oldu?” Hangi siparişi kastettiğini bulmak gerekir.",
        },
        {
          en: "If nobody writes the stage on the shop floor, no system can give the right answer.",
          tr: "Sahada kimse aşamayı yazmıyorsa hiçbir sistem doğru cevap veremez.",
        },
      ],
    },
  ],
  faq: [
    {
      id: "guide-order-erp",
      question: { en: "We have an ERP. Why does sales still call production?", tr: "ERP'miz var, satış neden hâlâ üretimi arıyor?" },
      answer: {
        en: "Look at when the stage is entered. If it is typed in at the end of the week, or only when the invoice is issued, the ERP shows last week. Fix the moment of entry before changing the software.",
        tr: "Aşamanın ne zaman girildiğine bakın. Hafta sonunda ya da ancak fatura kesilirken giriliyorsa ERP geçen haftayı gösterir. Programı değiştirmeden önce giriş anını düzeltin.",
      },
    },
    {
      id: "guide-order-portal",
      question: { en: "Should customers see the live status themselves?", tr: "Müşteri durumu kendisi canlı görmeli mi?" },
      answer: {
        en: "Yes, but only after your own table has been correct for a month. A wrong status on a customer screen brings more calls than no screen at all.",
        tr: "Evet, ama kendi tablonuz bir ay boyunca doğru kaldıktan sonra. Müşterinin ekranındaki yanlış bilgi, hiç ekran olmamasından daha çok arama getirir.",
      },
    },
  ],
  sources: [sources.manufacturerSites],
};
