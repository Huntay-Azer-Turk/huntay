import { sources } from "./sources";
import type { Guide } from "./types";

export const afterSalesGuide: Guide = {
  slug: "after-sales-service-questions",
  topic: "manufacturing",
  serviceSlug: "ai-agents",
  publishedAt: "2026-12-30",
  updatedAt: "2026-12-30",
  title: {
    en: "Why does after-sales service get the same questions again and again?",
    tr: "Satış sonrası servise neden hep aynı sorular gelir, nasıl azalır?",
  },
  metaTitle: {
    en: "How to Cut Repeat After-Sales Questions",
    tr: "Satış Sonrası Servis Yükü Nasıl Azalır?",
  },
  metaDescription: {
    en: "For manufacturers: why the service team keeps answering the same questions, what 392 company websites showed us, and four steps you can take this week for free.",
    tr: "Üreticiler için: servis ekibi neden hep aynı soruyu yanıtlar, 392 firmanın sitesinde ne gördük ve bu hafta para harcamadan atılacak dört adım.",
  },
  answer: {
    en: "Most questions that reach the service team are not new: the same fault, the same part number, the same installation step. The real load is not the number of questions; it is that the answers live only in the heads of two or three technicians and in scattered PDFs. Write down every question for one week and put the ten most frequent answers in one place. Talk about hiring or AI after that.",
    tr: "Servise gelen soruların çoğu yeni değildir: aynı arıza, aynı parça numarası, aynı kurulum adımı. Asıl yük soru sayısından değil, cevapların yalnız iki üç ustanın kafasında ve dağınık PDF'lerde kalmasından gelir. Bir hafta boyunca gelen soruları yazın, en sık on sorunun cevabını tek yere koyun. Eleman almayı ya da yapay zekâyı ondan sonra konuşun.",
  },
  sections: [
    {
      id: "a-service-morning",
      title: { en: "A morning in the service department", tr: "Serviste bir sabah" },
      body: [
        {
          en: "It is ten past nine. A dealer is on the phone: “There is an error on the screen, what should we do?” The technician knows the answer by heart, because three other people asked the same thing last week. He hangs up and goes back to the job he left half done. Ten minutes later the phone rings again.",
          tr: "Saat dokuzu on geçiyor. Telefonun ucunda bir bayi: “Ekranda bir hata çıktı, ne yapalım?” Usta cevabı ezbere biliyor, çünkü aynı soruyu geçen hafta üç kişi daha sordu. Kapatıyor, yarım bıraktığı işe dönüyor. On dakika sonra telefon yine çalıyor.",
        },
        {
          en: "Nobody in this scene is doing a bad job. The technician knows his work and the dealer is right to call. The only thing missing is that the answer is not written down anywhere else.",
          tr: "Bu sahnede kimse işini kötü yapmıyor. Usta işini biliyor, bayi haklı olarak arıyor. Tek eksik, bu cevabın ustadan başka bir yerde yazılı olmaması.",
        },
      ],
    },
    {
      id: "not-headcount",
      title: { en: "One more person does not solve it", tr: "Bir kişi daha almak neden çözmez?" },
      body: [
        {
          en: "Hiring is the first thing that comes to mind. For the first months the new person asks the same technician for the answers. The phone does not ring less; there is just one more person in between.",
          tr: "İlk akla gelen, servise bir kişi daha almaktır. Yeni gelen kişi ilk aylarda cevapları yine aynı ustaya sorar. Telefon azalmaz, araya bir kişi daha girer.",
        },
        {
          en: "Try this question: if your most experienced technician took two weeks off, which questions would stay unanswered? The length of that list is your real risk.",
          tr: "Kendinize şunu sorun: en deneyimli ustanız iki hafta izne çıksa hangi sorular cevapsız kalır? O listenin uzunluğu, asıl riskinizdir.",
        },
      ],
    },
    {
      id: "what-we-saw",
      title: { en: "What we saw on 392 manufacturers' websites", tr: "392 üreticinin sitesinde ne gördük?" },
      body: [
        {
          en: "In November and December 2026 we went through the websites of 12,628 Turkish manufacturers. 392 of them clearly state that they service their own products. Only 83 of those showed a way to open a service request or report a fault. 199 had none of the three: no request form, no WhatsApp line, no live chat.",
          tr: "Kasım ve aralık 2026'da 12.628 Türk üreticinin internet sitesini inceledik. 392'si kendi ürünlerine servis verdiğini açıkça yazıyordu. Bunların yalnız 83'ünde servis talebi açmanın ya da arıza bildirmenin bir yolunu gördük. 199'unda üçü de yoktu: ne talep formu, ne WhatsApp hattı, ne canlı destek.",
        },
        {
          en: "So with half of them the customer is left with the phone or a general email address. A question that arrives by phone leaves no trace; nobody knows how many times it has been asked.",
          tr: "Yani yarısında müşteriye telefon ya da genel bir e-posta adresi kalıyor. Telefonla gelen soru iz bırakmaz; kaç kez sorulduğunu kimse bilmez.",
        },
      ],
    },
    {
      id: "the-clock",
      title: { en: "If you sell to consumers in Türkiye, the call starts the clock", tr: "Son kullanıcıya satıyorsanız süre telefonla başlar" },
      body: [
        {
          en: "This part is for you if your product reaches consumers and is on the list of the Turkish after-sales services regulation; if you sell only to industry, skip it. For a product under warranty the repair period starts on the day the fault is reported to you, and a phone call counts. If the fault is not fixed within ten working days, the customer is given a similar product until the repair is done.",
          tr: "Bu bölüm, ürünü tüketiciye ulaşan ve Satış Sonrası Hizmetler Yönetmeliği'nin listesinde yer alan üreticiler için; yalnız sanayiye satıyorsanız geçin. Garantideki üründe tamir süresi, arızanın size bildirildiği gün başlar; telefonla bildirim de sayılır. Arıza on iş günü içinde giderilmezse tamir bitene kadar müşteriye benzer bir ürün verilir.",
        },
        {
          en: "A company that does not record calls may not even notice that the period has started. Check the annex of the regulation for your product and its repair period.",
          tr: "Aramayı kaydetmeyen firma, sürenin başladığını fark etmeyebilir. Ürününüz listede mi, süresi kaç gün: yönetmeliğin ekine bakın.",
        },
      ],
    },
    {
      id: "this-week",
      title: { en: "This week, without spending money", tr: "Bu hafta, para harcamadan" },
      ordered: true,
      body: [],
      list: [
        {
          en: "Do not give a busy team a form to fill in. For one week, let the person who answers the phone write only two things: the product and the question. The ones that came by WhatsApp and email you can count afterwards.",
          tr: "Yoğun ekibe form doldurtmayın. Bir hafta boyunca telefona bakan kişi yalnız iki şey yazsın: ürün ve soru. WhatsApp'tan ve e-postayla gelenleri geriye dönük de sayabilirsiniz.",
        },
        {
          en: "At the end of the week group the ones that are the same and pick the ten at the top.",
          tr: "Hafta sonunda aynı olanları birleştirin, en üstteki on soruyu seçin.",
        },
        {
          en: "Do not ask your technician to write the answers; ask him to tell them, and record it with his consent. Let him read the text before anyone uses it: a wrong part code in writing is worse than no text at all.",
          tr: "Cevapları ustanıza yazdırmayın; anlatsın, izniyle kaydedin. Yazıya dökülen metni kullanmadan önce kendisi okusun: yanlış yazılmış bir parça kodu, hiç yazılmamış olmasından kötüdür.",
        },
        {
          en: "Put the ten answers where the question arrives: in front of the person on the phone, or as ready WhatsApp messages. Give the list one owner and a date, so that it changes when the part changes.",
          tr: "On cevabı sorunun geldiği yere koyun: telefona bakanın önüne ya da hazır WhatsApp mesajı olarak. Listenin bir sahibi ve tarihi olsun; parça değişince liste de değişsin.",
        },
      ],
    },
    {
      id: "ai",
      title: { en: "Where AI helps and where it does not", tr: "Yapay zekâ nerede işe yarar, nerede yaramaz?" },
      body: [
        {
          en: "Once the answers are written down, AI can read them together with the manuals, reply to the dealer or customer at any hour and hand over what it does not know. In a study of 5,172 customer support agents, AI assistance raised the number of issues solved per hour by 15% on average. The gain was in the less experienced agents; the most experienced ones became only slightly faster, and their quality dropped a little. The study was done in the written support team of a software company, so do not expect the same ratio in field service. What it shows still applies: the tool does not replace your best technician, it passes on what he knows to new people.",
          tr: "Cevaplar yazıldıktan sonra yapay zekâ onları kılavuzlarla birlikte okur, bayiye ya da müşteriye her saatte yanıt verir, bilmediğini ekibe devreder. Müşteri desteğinde çalışan 5.172 kişiyle yapılan bir araştırmada yapay zekâ yardımı, saatte çözülen sorun sayısını ortalama %15 artırdı. Kazanç deneyimi az olanlardaydı; en deneyimlilerde hız çok az arttı, kalite biraz düştü. Araştırma bir yazılım firmasının yazışmayla destek veren ekibinde yapıldı; saha servisinde aynı oranı beklemeyin. Gösterdiği şey yine de geçerli: araç en iyi ustanızın yerine geçmez, onun bildiğini yeni başlayana aktarır.",
        },
        {
          en: "There is a limit, though. If the manual is out of date, or machines were changed in the field without a record, AI gives the wrong answer with full confidence. Decisions about safety, electricity and warranty should stay with a person.",
          tr: "Ama bir sınırı var. Kılavuz güncel değilse ya da makine sahada değiştirilip kaydı tutulmadıysa yapay zekâ yanlış cevabı kendinden emin biçimde verir. Güvenlik, elektrik ve garanti kararı insanda kalmalıdır.",
        },
      ],
    },
  ],
  faq: [
    {
      id: "guide-service-technician",
      question: { en: "What if the technician does not want to share what he knows?", tr: "Usta bildiklerini paylaşmak istemezse?" },
      answer: {
        en: "He has a good reason: his knowledge is his job security. So begin with what he gains: not being called in the evening and on holiday. Put his name under the answers, and give him the job of training new technicians, with the pay that goes with it. Never record him secretly.",
        tr: "Haklı bir nedeni vardır: bilgisi iş güvencesidir. Bu yüzden önce onun ne kazanacağını konuşun: akşam ve izin gününde aranmamak. Cevapların altına adını yazın, yeni ustaları yetiştirme işini karşılığıyla birlikte ona verin. Habersiz kayıt almayın.",
      },
    },
    {
      id: "guide-service-whatsapp",
      question: { en: "Is opening a WhatsApp line enough?", tr: "WhatsApp hattı açmak yeterli mi?" },
      answer: {
        en: "Up to a point. WhatsApp takes the question off the phone and leaves a written record, which is already useful. If the same person still types every answer, the load has moved but not shrunk.",
        tr: "Bir yere kadar. WhatsApp soruyu telefondan alır ve yazılı iz bırakır, bu bile faydalıdır. Ama her cevabı yine aynı kişi yazıyorsa yük yer değiştirmiştir, azalmamıştır.",
      },
    },
    {
      id: "guide-service-ready",
      question: { en: "What should be ready before we bring in AI?", tr: "Yapay zekâdan önce ne hazır olmalı?" },
      answer: {
        en: "Correct answers to the most frequent questions and up-to-date manuals. Try it with a single product family first; that also shows which manual is missing.",
        tr: "En sık sorulan soruların doğru cevapları ve güncel kılavuzlar. İlk denemeyi tek bir ürün ailesiyle yapın; hangi kılavuzun eksik olduğu da o sırada ortaya çıkar.",
      },
    },
    {
      id: "guide-service-human",
      question: { en: "What if the customer wants to talk to a person?", tr: "Müşteri insanla konuşmak isterse?" },
      answer: {
        en: "Then they should reach one in a single step. The goal is not to keep people away from customers but to keep them free for the difficult cases.",
        tr: "Tek adımda ulaşabilmeli. Amaç müşteriyi insandan uzak tutmak değil, ekibinizin zamanını zor işlere ayırmaktır.",
      },
    },
  ],
  sources: [sources.manufacturerSites, sources.afterSalesRegulation, sources.generativeAiAtWork],
};
