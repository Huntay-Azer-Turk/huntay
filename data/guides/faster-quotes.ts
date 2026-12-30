import { sources } from "./sources";
import type { Guide } from "./types";

export const fasterQuotesGuide: Guide = {
  slug: "faster-quotes",
  topic: "manufacturing",
  serviceSlug: "ai-agents",
  publishedAt: "2026-12-30",
  updatedAt: "2026-12-30",
  title: {
    en: "Why does a quote take days, and how do you shorten it?",
    tr: "Teklif hazırlamak neden günler sürer, nasıl kısalır?",
  },
  metaTitle: {
    en: "How to Prepare Quotes Faster",
    tr: "Teklif Hazırlama Süresi Nasıl Kısalır?",
  },
  metaDescription: {
    en: "For manufacturers: where a quote waits between desks, why standard and custom quotes need separate lines, and what to fix this week before buying software.",
    tr: "Üreticiler için: teklif masalar arasında nerede bekler, standart ve özel teklif neden ayrı sırada olmalı ve yazılım almadan bu hafta ne düzeltilir.",
  },
  answer: {
    en: "Preparing a quote often takes minutes; waiting takes days. The time is lost while measurements, costs and approvals move from one desk to the next. Look at where your last 20 quotes waited, remove the approval step for standard jobs, and speed up the calculation only after that.",
    tr: "Bir teklifi hazırlamak çoğu zaman dakikalar, beklemesi günler sürer. Zaman hesapta değil; ölçü, maliyet ve onay bir masadan ötekine geçerken kaybolur. Son 20 teklifin nerede beklediğine bakın, standart işlerde onay adımını kaldırın, hesabı hızlandırmayı ondan sonra düşünün.",
  },
  sections: [
    {
      id: "four-days",
      title: { en: "Forty minutes of work, four days of waiting", tr: "Kırk dakikalık iş, dört günlük bekleyiş" },
      body: [
        {
          en: "An example many manufacturers will recognise. The request arrives on Tuesday morning. Sales calls the customer to ask for a missing dimension and cannot reach them. The dimension comes on Wednesday; production waits for the raw material price from purchasing. The calculation is ready on Thursday, but the person who approves it is travelling. The quote leaves on Friday. The actual work took forty minutes.",
          tr: "Birçok üreticiye tanıdık gelecek bir örnek. Talep salı sabahı gelir. Satış, eksik bir ölçüyü sormak için müşteriyi arar, ulaşamaz. Ölçü çarşamba gelir; üretim bu kez satın almadan hammadde fiyatını bekler. Hesap perşembe biter ama onaylayacak kişi yoldadır. Teklif cuma gider. İşin kendisi kırk dakika sürmüştür.",
        },
        {
          en: "Speeding up the calculation saves twenty minutes here. Removing one waiting step saves a day.",
          tr: "Burada hesabı hızlandırmak yirmi dakika kazandırır. Tek bir bekleme adımını kaldırmak bir gün.",
        },
      ],
    },
    {
      id: "two-lines",
      title: { en: "Put standard and custom quotes in separate lines", tr: "Standart teklifle özel teklifi ayrı sıraya koyun" },
      body: [
        {
          en: "Some requests are for a known product in a known price range. Others need a drawing, an engineer and a supplier's answer. When both are in the same line, the five-minute quote waits behind the five-day one.",
          tr: "Gelen taleplerin bir kısmı bilinen ürün, bilinen fiyat aralığıdır. Bir kısmı çizim, mühendis ve tedarikçi cevabı ister. İkisi aynı sıradaysa beş dakikalık teklif, beş günlük teklifin arkasında bekler.",
        },
        {
          en: "Separate them on the first day. Let sales send the standard ones without approval, within limits you set. Management deals only with the ones that really need a decision.",
          tr: "Daha ilk gün ayırın. Standart olanları satış, sizin koyduğunuz sınırlar içinde onay beklemeden göndersin. Yönetim yalnız gerçekten karar gerektiren tekliflerle ilgilensin.",
        },
      ],
    },
    {
      id: "first-reply",
      title: { en: "The first reply does not have to be the quote", tr: "İlk dönüş teklifin kendisi olmak zorunda değil" },
      body: [
        {
          en: "The customer who asks you for a quote has usually asked two others as well, and does not know whether you have seen the message. Two lines are enough: “We have your request, the quote will be with you tomorrow by 3 pm.” They cost nothing, and the customer knows how long to wait. If you will need three days, say three days; a kept promise is worth more than a fast one.",
          tr: "Sizden teklif isteyen müşteri çoğu zaman iki firmadan daha istemiştir ve mesajını görüp görmediğinizi bilmez. İki satır yeter: “Talebinizi aldık, teklif yarın 15.00'e kadar elinizde.” Maliyeti yoktur, müşteri de ne kadar bekleyeceğini bilir. Üç gün gerekiyorsa üç gün deyin; tutulan söz, hızlı sözden değerlidir.",
        },
      ],
    },
    {
      id: "this-week",
      title: { en: "Four things to do this week", tr: "Bu hafta yapılacak dört iş" },
      ordered: true,
      body: [],
      list: [
        {
          en: "Take the arrival and sending dates of the last 20 quotes from your emails. Where each one waited is probably not written anywhere; note that for the next ten.",
          tr: "Son 20 teklifin geliş ve gidiş gününü e-postalardan çıkarın. Nerede beklediği büyük ihtimalle hiçbir yerde yazmıyordur; onu bundan sonraki on teklifte not edin.",
        },
        {
          en: "Do not send the customer a form for missing information; call them. Keep five questions in front of the salesperson so that one call is enough: dimensions, quantity, material, place and date of delivery.",
          tr: "Eksik bilgi için müşteriye form yollamayın, telefon edin. Tek telefon yetsin diye satışçının önünde beş soru dursun: ölçü, adet, malzeme, teslim yeri, tarih.",
        },
        {
          en: "For your ten best-selling products, give sales a list price and a maximum discount. You do not have to share the real cost.",
          tr: "En çok satan on ürün için satışa bir liste fiyatı ve en fazla iskonto verin. Gerçek maliyeti paylaşmanız gerekmez.",
        },
        {
          en: "Set the amount below which quotes leave without approval, and the day the price list expires. When the list expires, so does the permission.",
          tr: "Onaysız gidebilecek tutarı ve fiyat listesinin son gününü belirleyin. Listenin süresi dolunca yetki de biter.",
        },
      ],
    },
    {
      id: "pdf",
      title: { en: "A PDF for the customer, a table for you", tr: "Müşteriye PDF, içeriye tablo" },
      body: [
        {
          en: "Of the 10,643 manufacturers' websites we went through in late 2026, 3,127 had at least five catalogues or manuals as PDF files. A PDF is fine for the customer to look at. The person preparing the quote needs the same information in a table that can be searched and sorted. If you already have one that is up to date, skip this part; if everyone keeps their own Excel file, start with a single one for the ten best-selling products.",
          tr: "2026 sonunda incelediğimiz 10.643 üretici sitesinin 3.127'sinde en az beş PDF katalog ya da kılavuz vardı. PDF, müşterinin bakması için iyidir. Teklifi hazırlayana ise aynı bilginin aranıp sıralanabilen bir tablosu gerekir. İçeride güncel bir tablonuz varsa bu bölümü geçin; herkesin kendi Excel'i varsa en çok satan on ürünle tek bir tabloya başlayın.",
        },
      ],
    },
    {
      id: "ai",
      title: { en: "What to give to AI and what to keep", tr: "Yapay zekâya ne verilir, ne verilmez?" },
      body: [
        {
          en: "AI is good at reading a list that comes by email, matching it with your products, noticing the missing dimension and preparing a draft. Keep the price and the last word with a person.",
          tr: "Yapay zekâ, e-postayla gelen listeyi okumakta, ürünlerinizle eşleştirmekte, eksik ölçüyü fark etmekte ve taslağı hazırlamakta iyidir. Fiyat ve son söz insanda kalsın.",
        },
        {
          en: "If you design every job from scratch or your costs are not written anywhere, AI cannot find the right price either. It only produces the wrong price faster.",
          tr: "Her işi sıfırdan tasarlıyorsanız ya da maliyetiniz hiçbir yerde yazmıyorsa doğru fiyatı yapay zekâ da bulamaz. Yalnızca yanlış fiyatı daha hızlı üretir.",
        },
      ],
    },
  ],
  faq: [
    {
      id: "guide-quotes-software",
      question: { en: "Should we buy quoting software?", tr: "Teklif programı almalı mıyız?" },
      answer: {
        en: "First separate the standard quotes and write down your costs. If the calculation is still slow after that, software helps. Bought earlier, it shows the same waiting on a nicer screen.",
        tr: "Önce standart teklifleri ayırın ve maliyetleri yazın. Bundan sonra hesap hâlâ yavaşsa program işe yarar. Daha önce alınırsa aynı bekleyişi daha güzel bir ekranda gösterir.",
      },
    },
    {
      id: "guide-quotes-errors",
      question: { en: "Exchange rates and raw materials keep moving. Won't quotes without approval lose us money?", tr: "Kur ve hammadde oynarken onaysız teklif zarar ettirmez mi?" },
      answer: {
        en: "It can, if the permission has no end date. Tie it to time as well as to the amount: the price list has a last day, every quote states how long it is valid, and if the exchange rate or the material moves more than the percentage you chose, sending without approval stops until there is a new list.",
        tr: "Yetkinin bir sonu yoksa ettirebilir. Yetkiyi yalnız tutara değil süreye de bağlayın: fiyat listesinin bir son günü olsun, her teklifin üstünde geçerlilik süresi yazsın. Kur ya da hammadde sizin belirlediğiniz orandan fazla değişirse yeni liste çıkana kadar onaysız gönderim dursun.",
      },
    },
  ],
  sources: [sources.manufacturerSites],
};
