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
    en: "For manufacturers: why one order question interrupts four people, why the date matters more than the stage, and how to announce a delay before the customer calls.",
    tr: "Üreticiler için: tek bir sipariş sorusu neden dört kişiyi böler, tarih neden aşamadan önemlidir ve gecikme müşteri aramadan nasıl haber verilir.",
  },
  answer: {
    en: "Most customers call because they have heard nothing. Keep the promised date and the state of the orders due soon in one table, and tell the customer about a delay before they ask. You do not need to buy new software to begin.",
    tr: "Müşteri çoğu zaman haber alamadığı için arar. Yakında çıkacak siparişlerin söz verilen tarihini ve durumunu tek tabloda tutun, gecikmeyi müşteri sormadan siz haber verin. Başlamak için yeni bir yazılım almanız gerekmez.",
  },
  sections: [
    {
      id: "four-people",
      title: { en: "One question interrupts four people", tr: "Bir soru dört kişinin işini böler" },
      body: [
        {
          en: "The customer asks sales. Sales calls the production manager. He walks to the line and asks the operator. The answer comes back the same way: “It ships on Friday.” If it does not ship on Friday, the tour starts again from the beginning.",
          tr: "Müşteri satışa sorar. Satış üretim şefini arar. Şef hattın başına gidip operatöre sorar. Cevap aynı yoldan geri döner: “Cuma çıkar.” Cuma çıkmazsa tur baştan başlar.",
        },
        {
          en: "Each of them loses only a few minutes, but in the middle of something else. And the information was in the factory all along.",
          tr: "Her biri yalnız birkaç dakika kaybeder, ama başka bir işin ortasında. Üstelik bilgi baştan beri fabrikanın içindeydi.",
        },
      ],
    },
    {
      id: "date-first",
      title: { en: "The date comes before the stage", tr: "Aşamadan önce tarih" },
      body: [
        {
          en: "If a job takes three weeks, “in production” tells the customer nothing for three weeks. What they really ask is whether it will leave on the day you promised. So keep three things next to every order:",
          tr: "Üretimi üç hafta süren bir işte “üretimde” yazısı, müşteriye üç hafta boyunca hiçbir şey söylemez. Asıl sorusu, söz verdiğiniz gün çıkıp çıkmayacağıdır. Bu yüzden her siparişin yanında üç bilgi dursun:",
        },
      ],
      list: [
        { en: "The promised date", tr: "Söz verilen tarih" },
        { en: "Its state: on time, at risk or late", tr: "Durumu: zamanında, riskli ya da gecikti" },
        { en: "A rough stage: planned, in production, in inspection and packing, shipped", tr: "Kabaca aşaması: planlandı, üretimde, kontrolde ve paketlemede, sevk edildi" },
      ],
    },
    {
      id: "bad-news-first",
      title: { en: "Give the bad news first", tr: "Kötü haberi önce siz verin" },
      body: [
        {
          en: "A delay the customer hears from you is a plan change. The same delay they find out by calling is a broken promise.",
          tr: "Müşterinin sizden duyduğu gecikme bir plan değişikliğidir. Arayıp öğrendiği aynı gecikme, tutulmamış bir sözdür.",
        },
        {
          en: "The new date is often not clear on the day a machine breaks down. Do not invent one; that breaks the promise twice. Write what you know: “It will not leave on Friday. We will send you the new date by noon on Wednesday.”",
          tr: "Makine arızalandığı gün yeni tarih çoğu zaman belli değildir. Uydurmayın; söz ikinci kez bozulur. Bildiğinizi yazın: “Cuma çıkmıyor. Yeni tarihi çarşamba 12.00'ye kadar yazacağız.”",
        },
        {
          en: "Some customers will still call, to move their order forward. No table prevents that, and it does not need to.",
          tr: "İşini öne aldırmak için arayan yine olur. Onu hiçbir tablo önlemez, önlemesi de gerekmez.",
        },
      ],
    },
    {
      id: "what-we-saw",
      title: { en: "Few manufacturers show it on their website", tr: "Sitesinde gösteren az" },
      body: [
        {
          en: "In late 2026 we also looked for order tracking or an order login on 10,643 manufacturers' websites. We saw it on 586, about one in eighteen. Others may offer it on a closed dealer screen that we cannot see. Even so, a customer who can look up the date without calling anyone will notice the difference.",
          tr: "2026 sonunda 10.643 üretici sitesinde sipariş takibini ya da sipariş girişini de aradık, 586'sında gördük; yaklaşık on sekizde bir. Bunu dışarıdan görünmeyen kapalı bir bayi ekranında sunanlar olabilir. Yine de tarihi kimseyi aramadan görebilen müşteri, aradaki farkı hisseder.",
        },
      ],
    },
    {
      id: "this-week",
      title: { en: "Begin with a short table", tr: "Kısa bir tabloyla başlayın" },
      ordered: true,
      body: [],
      list: [
        {
          en: "For five days, count how many times sales calls production to ask about an order.",
          tr: "Beş gün boyunca satışın sipariş sormak için üretimi kaç kez aradığını sayın.",
        },
        {
          en: "Do not write down all the open orders, only the ones due in the next two weeks: customer, product, promised date, state.",
          tr: "Bütün açık siparişleri değil, yalnız önümüzdeki iki haftada çıkacakları yazın: müşteri, ürün, söz verilen tarih, durum.",
        },
        {
          en: "Do not send one person around the shop floor at the end of the day. In a five-minute morning meeting, let each supervisor say only what has changed, and one person write it down.",
          tr: "Gün sonunda bir kişiye sahayı dolaştırmayın. Sabah beş dakikalık ayakta toplantıda her bölüm sorumlusu yalnız değişeni söylesin, bir kişi yazsın.",
        },
        {
          en: "Straight after the meeting, write to the customers whose order has become “at risk” or “late”. Only to them.",
          tr: "Toplantıdan hemen sonra, siparişi “riskli” ya da “gecikti” olan müşterilere yazın. Yalnız onlara.",
        },
      ],
    },
    {
      id: "ai",
      title: { en: "You may not need AI here", tr: "Burada yapay zekâya gerek olmayabilir" },
      body: [
        {
          en: "If the table is correct, a simple automatic message is enough: the state changes, the customer gets a line. AI becomes useful when customers write in their own way, for example “what happened to that job from last month?”, and someone has to work out which order they mean.",
          tr: "Tablo doğruysa basit bir otomatik mesaj yeter: durum değişir, müşteriye bir satır gider. Yapay zekâ, müşteri kendi bildiği gibi yazdığında işe yarar: “Bizim geçen ayki iş ne oldu?” Hangi siparişi kastettiğini bulmak gerekir.",
        },
        {
          en: "If what happens on the shop floor is not written anywhere, no system can give the right answer.",
          tr: "Sahada olan biten hiçbir yere yazılmıyorsa hiçbir sistem doğru cevap veremez.",
        },
      ],
    },
  ],
  faq: [
    {
      id: "guide-order-foreman",
      question: { en: "Our supervisors do not enter data. How do we get them to?", tr: "Ustabaşılarımız veri girmiyor, nasıl alıştırırız?" },
      answer: {
        en: "Do not ask them to enter data; ask them two questions every morning: what was finished yesterday, what is stuck today? They answer aloud and someone else writes. They will keep doing it if they gain something too, and the gain is fewer phone calls. If the calls have not dropped in two weeks, make the list shorter.",
        tr: "Veri girmelerini istemeyin, her sabah iki soru sorun: dün ne bitti, bugün ne takıldı? Onlar söylesin, başkası yazsın. Kendileri de kazanırsa sürdürürler; kazançları daha az telefonla bölünmektir. İki haftada aramalar azalmadıysa listeyi kısaltın.",
      },
    },
    {
      id: "guide-order-erp",
      question: { en: "We have an ERP. Why does sales still call production?", tr: "ERP'miz var, satış neden hâlâ üretimi arıyor?" },
      answer: {
        en: "Look at when the information is entered. If it is typed in at the end of the week, or only when the invoice is issued, the ERP shows last week. Fix that before changing the software.",
        tr: "Bilginin sisteme ne zaman girildiğine bakın. Haftanın sonunda ya da ancak fatura kesilirken giriliyorsa ERP geçen haftayı gösterir. Yazılımı değiştirmeden önce bunu düzeltin.",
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
