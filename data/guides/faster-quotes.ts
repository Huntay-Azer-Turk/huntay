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
          en: "Separate them on the first day. Let sales send the standard ones without approval, within limits you set. Management looks only at the ones that really need a decision.",
          tr: "Daha ilk gün ayırın. Standart olanları satış, sizin koyduğunuz sınırlar içinde onay beklemeden göndersin. Yönetim yalnız gerçekten karar isteyenlere baksın.",
        },
      ],
    },
    {
      id: "first-reply",
      title: { en: "The first reply does not have to be the quote", tr: "İlk dönüş teklifin kendisi olmak zorunda değil" },
      body: [
        {
          en: "A well-known study looked at 1.25 million sales enquiries in the US. Companies that got back within an hour were nearly seven times as likely to have a real conversation with the decision-maker as those that waited one hour longer. The study is from 2011 and covers online enquiries, so do not take the ratio as your own.",
          tr: "Bilinen bir araştırma ABD'de 1,25 milyon satış talebini inceledi. Bir saat içinde dönen firmaların karar vericiyle gerçek bir görüşme yapma ihtimali, bir saat daha bekleyenlerin yaklaşık yedi katıydı. Araştırma 2011'den ve internetten gelen taleplere ait; oranı kendi firmanız için doğru saymayın.",
        },
        {
          en: "The lesson still holds: two lines saying “we have your request, the quote will be with you tomorrow by 3 pm” is also a reply. It costs nothing and tells the customer how long the wait will be.",
          tr: "Yine de dersi basit: “Talebinizi aldık, teklif yarın 15.00'e kadar elinizde” diyen iki satır da dönüştür. Bedeli yoktur, müşteriye de ne kadar bekleyeceğini söyler.",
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
          en: "Take the last 20 quotes. Write down when the request came, when the quote left and where it waited longest.",
          tr: "Son 20 teklifi önünüze alın. Talep ne zaman geldi, teklif ne zaman gitti, en uzun nerede bekledi: yazın.",
        },
        {
          en: "Make a one-page list of what you need to know for a quote: dimensions, quantity, material, place and date of delivery. Send it to the customer with the first reply.",
          tr: "Teklif için gereken bilgileri tek sayfada toplayın: ölçü, adet, malzeme, teslim yeri ve tarihi. Bu sayfayı ilk cevapla birlikte müşteriye gönderin.",
        },
        {
          en: "For your ten best-selling products, write the cost and the lowest price sales may give.",
          tr: "En çok satan on ürün için maliyeti ve satışın inebileceği en düşük fiyatı yazın.",
        },
        {
          en: "Choose an amount below which quotes leave without approval. Start low and raise it as you see it works.",
          tr: "Altında onay istenmeyecek bir tutar belirleyin. Düşük başlayın, işlediğini gördükçe yükseltin.",
        },
      ],
    },
    {
      id: "pdf",
      title: { en: "The information exists, inside a PDF", tr: "Bilgi var, ama PDF'in içinde" },
      body: [
        {
          en: "Of the 12,628 manufacturers' websites we read in late 2026, 3,546 had at least five catalogues or manuals as PDF files. The dimension the customer asks about is usually in there; so is the one your own salesperson is looking for. Moving the most requested products from the PDF into a simple table shortens the search for both.",
          tr: "2026 sonunda okuduğumuz 12.628 üretici sitesinin 3.546'sında en az beş katalog ya da kılavuz PDF olarak duruyordu. Müşterinin sorduğu ölçü çoğu kez o dosyaların birinde; sizin satışçınızın aradığı da. En çok istenen ürünleri PDF'ten basit bir tabloya taşımak ikisinin de aramasını kısaltır.",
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
      question: { en: "Does a faster quote mean more pricing mistakes?", tr: "Hızlı teklif, hatalı fiyat riskini artırır mı?" },
      answer: {
        en: "Not if the limits are written. The risk is in quotes calculated from memory, whether they leave in an hour or in a week. A written cost and a lowest price protect you in both cases.",
        tr: "Sınırlar yazılıysa hayır. Risk, akıldan hesaplanan tekliftedir; bir saatte de gitse bir haftada da. Yazılı maliyet ve en düşük fiyat iki durumda da sizi korur.",
      },
    },
  ],
  sources: [sources.salesLeads, sources.manufacturerSites],
};
