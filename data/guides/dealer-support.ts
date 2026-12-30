import { sources } from "./sources";
import type { Guide } from "./types";

export const dealerSupportGuide: Guide = {
  slug: "dealer-support",
  topic: "manufacturing",
  serviceSlug: "ai-agents",
  publishedAt: "2026-12-30",
  updatedAt: "2026-12-30",
  title: {
    en: "Why do dealers keep calling head office, and how do you reduce the calls?",
    tr: "Bayiler neden sürekli merkezi arar, bu trafik nasıl azalır?",
  },
  metaTitle: {
    en: "How to Reduce Calls from Your Dealers",
    tr: "Bayiden Gelen Sorular Nasıl Azalır?",
  },
  metaDescription: {
    en: "For manufacturers with a dealer network: the four things dealers ask, why two different answers cost more than the call, and what to do before buying a portal.",
    tr: "Bayi ağı olan üreticiler için: bayinin sorduğu dört şey, iki farklı cevabın neden aramadan pahalı olduğu ve bayi portalı almadan önce yapılacaklar.",
  },
  answer: {
    en: "A dealer calls when they cannot see the answer themselves: the current price, the stock, the delivery date or a technical detail. Calls do not drop by answering less; they drop when these four are in one place the dealer can look at without asking. The first step is not buying software. It is counting the calls by type for three days.",
    tr: "Bayi, cevabı kendisi göremediği için arar: güncel fiyat, stok, teslim günü ya da teknik bir ayrıntı. Aramalar daha az cevap vererek azalmaz; bu dört bilgi bayinin sormadan bakabildiği tek bir yerde durduğunda azalır. İlk adım yazılım almak değil, üç gün boyunca aramaları türüne göre saymaktır.",
  },
  sections: [
    {
      id: "four-questions",
      title: { en: "Dealers really ask four things", tr: "Bayi aslında dört şey sorar" },
      body: [],
      list: [
        { en: "Price: “What does this cost me, with my discount?”", tr: "Fiyat: “Bu ürün benim iskontomla kaça gelir?”" },
        { en: "Stock and delivery: “Do you have it, and when does it ship?”", tr: "Stok ve teslim: “Var mı, ne zaman çıkar?”" },
        { en: "Technical: “Does this part fit that model?”", tr: "Teknik: “Bu parça şu modele uyar mı?”" },
        { en: "Their own order: “What happened to mine?”", tr: "Kendi siparişi: “Benimki ne oldu?”" },
      ],
    },
    {
      id: "each-has-its-own-answer",
      title: { en: "Each one has a different cure", tr: "Her birinin ilacı ayrı" },
      body: [
        {
          en: "A price question ends with a dated list, a stock question with a daily update, a technical question with a written answer, an order question with the stage of the order. When all four go to the same two people, head office turns into a switchboard and nobody has time for sales.",
          tr: "Fiyat sorusu tarihli bir listeyle, stok sorusu her gün yenilenen bir bilgiyle, teknik soru yazılı bir cevapla, sipariş sorusu siparişin aşamasıyla biter. Dördü de aynı iki kişiye gidince merkez santrale döner, satışa kimsenin vakti kalmaz.",
        },
      ],
    },
    {
      id: "two-answers",
      title: { en: "The expensive part is two different answers", tr: "Asıl pahalı olan, iki farklı cevap" },
      body: [
        {
          en: "In the morning the dealer hears one price from sales and in the afternoon another one from accounting. From then on they call twice for everything: once to ask, once to make sure.",
          tr: "Bayi sabah satıştan bir fiyat, öğleden sonra muhasebeden başka bir fiyat duyar. O günden sonra her şey için iki kez arar: biri sormak, biri emin olmak için.",
        },
        {
          en: "This is not only a matter of time. In a 2026 survey of nearly 4,000 business buyers in 13 countries, the first reason for changing suppliers was getting inconsistent information from different teams of the same company. The second was not being able to reach someone who knows.",
          tr: "Bu yalnız bir zaman meselesi değil. 13 ülkede yaklaşık 4.000 kurumsal alıcıyla yapılan 2026 araştırmasında tedarikçi değiştirmenin ilk nedeni, aynı firmanın farklı ekiplerinden birbirini tutmayan bilgi almaktı. İkincisi, bilen birine ulaşamamaktı.",
        },
      ],
    },
    {
      id: "what-we-saw",
      title: { en: "What dealers can see today", tr: "Bayi bugün neyi görebiliyor?" },
      body: [
        {
          en: "While reading manufacturers' websites in late 2026 we looked at 361 companies that clearly state they have a dealer network. We saw a dealer or service login on 65 of them. On the other 296 we saw no screen a dealer could open; what is left is the phone and WhatsApp.",
          tr: "2026 sonunda üretici sitelerini okurken bayi ağı olduğunu açıkça yazan 361 firmaya baktık. 65'inde bayi ya da servis girişi gördük. Kalan 296'sında bayinin açıp bakabileceği bir ekran görmedik; geriye telefon ve WhatsApp kalıyor.",
        },
      ],
    },
    {
      id: "this-week",
      title: { en: "Try this before buying a dealer portal", tr: "Bayi portalı almadan önce bunu deneyin" },
      ordered: true,
      body: [
        {
          en: "What keeps a portal alive is not the screen but the information behind it. If the stock record does not match the warehouse, the dealer is back on the phone after the second wrong answer. So first put the information in order:",
          tr: "Portalı yaşatan ekranı değil, arkasındaki bilgidir. Stok kaydı depoyla tutmuyorsa bayi ikinci yanlışta yine telefona döner. Bu yüzden önce bilgiyi düzene sokun:",
        },
      ],
      list: [
        {
          en: "For three days, tick every call in one of four boxes: price, stock, technical, order.",
          tr: "Üç gün boyunca her aramayı dört kutudan birine işaretleyin: fiyat, stok, teknik, sipariş.",
        },
        {
          en: "Put the 20 most requested products on one page with price, unit and fitting models. Write the date at the top.",
          tr: "En çok sorulan 20 ürünü fiyatı, birimi ve uyduğu modellerle tek sayfaya koyun. Tarihi en üste yazın.",
        },
        {
          en: "Send the stock status to all dealers in one message at the same hour every morning.",
          tr: "Stok durumunu her sabah aynı saatte, bütün bayilere tek mesajla gönderin.",
        },
        {
          en: "Let one person change prices and have everyone else read from the same file.",
          tr: "Fiyatı tek bir kişi değiştirsin, geri kalan herkes aynı dosyadan okusun.",
        },
        {
          en: "Two weeks later count again. Whatever has not dropped is the job for software.",
          tr: "İki hafta sonra yeniden sayın. Hangisi azalmadıysa yazılımın işi odur.",
        },
      ],
    },
    {
      id: "ai",
      title: { en: "Where does AI come in?", tr: "Yapay zekâ nerede devreye girer?" },
      body: [
        {
          en: "It understands the question in the dealer's own words, finds the answer in your price list, stock record and manuals, and passes discount requests and complaints to the right person. The help desk assistant we built for a manufacturer works this way: it answers dealers, technicians and users from the manuals and past requests, and hands the rest to the team.",
          tr: "Bayinin kendi cümlesiyle yazdığı soruyu anlar, cevabı fiyat listenizde, stok kaydınızda ve kılavuzlarınızda bulur, iskonto isteğini ve şikâyeti ilgili kişiye iletir. Bir üretici için kurduğumuz yardım masası asistanı böyle çalışıyor: bayi, teknisyen ve kullanıcı sorularını kılavuzlardan ve geçmiş taleplerden yanıtlıyor, kalanını ekibe devrediyor.",
        },
        {
          en: "If every dealer negotiates a separate price on the phone, do not leave that to AI. Write the rule first.",
          tr: "Fiyat her bayiyle telefonda ayrı ayrı konuşuluyorsa bunu yapay zekâya bırakmayın. Önce kuralı yazın.",
        },
      ],
    },
  ],
  faq: [
    {
      id: "guide-dealer-how-many",
      question: { en: "How many dealers justify a portal?", tr: "Kaç bayiden sonra portal gerekir?" },
      answer: {
        en: "The number of dealers is not the best measure. Look at how many times a day the same question arrives. Ten dealers who ask about stock every hour need it more than a hundred who order once a month.",
        tr: "Ölçü bayi sayısı değil, aynı sorunun günde kaç kez geldiğidir. Her saat stok soran on bayi, ayda bir sipariş veren yüz bayiden daha çok ihtiyaç duyar.",
      },
    },
    {
      id: "guide-dealer-adoption",
      question: { en: "What if dealers do not want to use a new system?", tr: "Bayiler yeni sisteme geçmek istemezse?" },
      answer: {
        en: "Start where they already are. If they write on WhatsApp, let the answer come on WhatsApp. A dealer changes habits for a faster answer, not for a new screen.",
        tr: "Zaten oldukları yerden başlayın. WhatsApp'tan yazıyorlarsa cevap da oradan gelsin. Bayi alışkanlığını yeni bir ekran için değil, daha hızlı cevap için değiştirir.",
      },
    },
  ],
  sources: [sources.manufacturerSites, sources.b2bPulse],
};
