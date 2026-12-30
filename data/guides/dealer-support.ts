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
    en: "A dealer calls when they cannot see the answer themselves: the current price, the stock, the delivery date or a technical detail. Keeping calls short does not reduce them; putting these four where the dealer can look them up does. The first step is not buying software. It is counting the calls by type for three days.",
    tr: "Bayi, cevabı kendisi göremediği için arar: güncel fiyat, stok, teslim günü ya da teknik bir ayrıntı. Telefonu kısa kesmek aramaları azaltmaz; bu dört bilgiyi bayinin kendi bakabileceği tek bir yere koymak azaltır. İlk adım yazılım almak değil, üç gün boyunca aramaları türüne göre saymaktır.",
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
          en: "Price questions drop when dealers can see a dated list with their own discount, stock questions when the status is updated every day, technical questions when the answer is written, order questions when the promised date is visible. Bargaining for a special project will always need a call, and that is the call you want to have time for. When all four kinds go to the same two people, head office turns into a switchboard.",
          tr: "Fiyat sorusunu bayinin kendi iskontosuyla gördüğü tarihli bir liste, stok sorusunu her gün yenilenen bir durum, teknik soruyu yazılı bir cevap, sipariş sorusunu görünen teslim tarihi azaltır. Projeye özel pazarlık için yine aranırsınız; vakit ayırmak isteyeceğiniz arama da odur. Dördü birden aynı iki kişiye gidince merkez santrale döner.",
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
          en: "This is not only a matter of time. In a 2026 survey of nearly 4,000 business buyers in 13 countries, the first reason for changing suppliers was getting inconsistent information from different teams of the same company. The second was not being able to reach someone who knows. The survey covers business buying in general, not dealers in particular, but a dealer is also a buyer who can choose another brand.",
          tr: "Bu yalnız bir zaman meselesi değil. 13 ülkede yaklaşık 4.000 kurumsal alıcıyla yapılan 2026 araştırmasında tedarikçi değiştirmenin ilk nedeni, aynı firmanın farklı ekiplerinden birbirini tutmayan bilgi almaktı. İkincisi, bilen birine ulaşamamaktı. Araştırma genel olarak kurumsal alımı ölçüyor, bayiyi ayrıca değil; ama bayi de başka bir markayı seçebilen bir alıcıdır.",
        },
      ],
    },
    {
      id: "what-we-saw",
      title: { en: "What dealers can see today", tr: "Bayi bugün neyi görebiliyor?" },
      body: [
        {
          en: "Among the manufacturers' websites we went through in late 2026, 361 clearly state that they have a dealer network. On 65 of them we saw a dealer or service login; on 296 we did not. Some of those may have a closed screen at a separate address that an outsider cannot see. If yours does too, one question remains: do your new dealers know where it is?",
          tr: "2026 sonunda incelediğimiz üretici siteleri arasında bayi ağı olduğunu açıkça yazan 361 firma vardı. 65'inde bayi ya da servis girişi gördük, 296'sında görmedik. Bir kısmının ayrı bir adreste, dışarıdan görünmeyen kapalı bir ekranı olabilir. Sizinki de öyleyse geriye tek soru kalıyor: yeni bayiniz o adresi biliyor mu?",
        },
      ],
    },
    {
      id: "this-week",
      title: { en: "Try this before buying a dealer portal", tr: "Bayi portalı almadan önce bunu deneyin" },
      ordered: true,
      body: [
        {
          en: "A dealer portal is useful because its information is up to date, not because of its design. If the stock record does not match the warehouse, the dealer is back on the phone after the second wrong answer. So first put the information in order:",
          tr: "Bir bayi portalını işe yarar kılan tasarımı değil, içindeki bilginin güncelliğidir. Stok kaydı depoyla tutmuyorsa bayi ikinci yanlışta yine telefona döner. Bu yüzden önce bilgiyi düzene sokun:",
        },
      ],
      list: [
        {
          en: "For three days, tick the subjects of every call: price, stock, technical, order. If one call covers three of them, tick all three.",
          tr: "Üç gün boyunca her aramanın konusunu işaretleyin: fiyat, stok, teknik, sipariş. Tek aramada üçü birden varsa üçünü de işaretleyin.",
        },
        {
          en: "For the 20 most requested products, prepare one dated page per discount group, with the price, the unit and the models it fits. Each dealer gets only their own page.",
          tr: "En çok sorulan 20 ürün için her iskonto grubuna ayrı, tarihli bir sayfa hazırlayın: fiyat, birim, uyduğu modeller. Her bayi yalnız kendi sayfasını alsın.",
        },
        {
          en: "Do not send stock quantities to everyone. “Available, running low, out until the 15th” is enough; update it in the morning and once more in the afternoon.",
          tr: "Stok adedini herkese yazmayın. “Var, azaldı, yok, 15'inde geliyor” yeter; sabah gönderin, öğleden sonra bir kez daha yenileyin.",
        },
        {
          en: "Let one person change prices and have everyone else read from the same file.",
          tr: "Fiyatı tek bir kişi değiştirsin, geri kalan herkes aynı dosyadan okusun.",
        },
        {
          en: "Two weeks later count again. If you need software, get it only for the subject that has not dropped.",
          tr: "İki hafta sonra yeniden sayın. Yazılım gerekiyorsa yalnız hâlâ azalmayan konu için alın.",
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
      id: "guide-dealer-secrets",
      question: { en: "Will one dealer see another dealer's price or our real stock?", tr: "Bir bayi ötekinin fiyatını ya da gerçek stoğumuzu görür mü?" },
      answer: {
        en: "They must not. Each dealer signs in separately and sees only their own price, payment terms and orders; stock is shown as a status, not a quantity. If a system cannot guarantee this, do not open it to dealers, however easy it looks.",
        tr: "Görmemeli. Her bayi kendi girişiyle yalnız kendi fiyatını, vadesini ve siparişini görür; stok adet olarak değil durum olarak yazar. Bunu sağlayamayan bir sistemi, ne kadar kolay görünürse görünsün, bayiye açmayın.",
      },
    },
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
        en: "Start with the channel they already use. If they write on WhatsApp, let the answer come on WhatsApp. A dealer changes habits for a faster answer, not for a new screen.",
        tr: "Bugün kullandıkları kanaldan başlayın. WhatsApp'tan yazıyorlarsa cevap da oradan gelsin. Bayi alışkanlığını yeni bir ekran için değil, daha hızlı cevap için değiştirir.",
      },
    },
  ],
  sources: [sources.manufacturerSites, sources.b2bPulse],
};
