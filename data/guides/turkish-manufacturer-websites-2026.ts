import { channelBars, foundedBars, reachTable, research } from "../research/manufacturer-websites";
import { sources } from "./sources";
import type { Guide } from "./types";

const exporterTable = reachTable(
  { en: "Exporters and the others", tr: "İhracat yapanlar ve ötekiler" },
  { en: "Group", tr: "Grup" },
  [
    { label: { en: "Say they export", tr: "İhracat yaptığını yazanlar" }, ...research.exporters },
    { label: { en: "Do not mention it", tr: "Yazmayanlar" }, ...research.nonExporters },
    { label: { en: "All", tr: "Hepsi" }, ...research.all },
  ],
);

const sectorTable = reachTable(
  { en: "By sector", tr: "Sektöre göre" },
  { en: "Sector", tr: "Sektör" },
  research.sectors.map(({ en, tr, ...row }) => ({ label: { en, tr }, ...row })),
);

const provinceTable = reachTable(
  { en: "The 15 provinces with the most manufacturers in the review", tr: "İncelemede en çok üreticisi olan 15 il" },
  { en: "Province", tr: "İl" },
  research.provinces.map(({ name, ...row }) => ({ label: { en: name, tr: name }, ...row })),
);

export const manufacturerWebsitesResearch: Guide = {
  slug: "turkish-manufacturer-websites-2026",
  topic: "research",
  serviceSlug: "ai-agents",
  publishedAt: "2026-12-30",
  updatedAt: "2026-12-30",
  title: {
    en: "How do customers reach Turkish manufacturers online? We read 10,643 websites",
    tr: "Müşteri üreticiye internetten nasıl ulaşıyor? 10.643 siteye baktık",
  },
  metaTitle: {
    en: "10,643 Turkish Manufacturers' Websites, 2026",
    tr: "10.643 Üretici Sitesi: 2026 Araştırması",
  },
  metaDescription: {
    en: "Contact forms, WhatsApp, live chat, English pages: what 10,643 Turkish manufacturers' websites offer a customer, by sector and province. Free data.",
    tr: "Form, WhatsApp, canlı sohbet, İngilizce sayfa: 10.643 Türk üreticinin sitesi müşteriye ne sunuyor? Sektör ve il tabloları, indirilebilir veri.",
  },
  answer: {
    en: "On 30 December 2026 we opened the websites of 11,203 Turkish manufacturers and could read 10,643 of them. About eight in ten have a contact form and 44% show a WhatsApp line. A live chat or an AI assistant, something that answers while the customer is still on the page, is there on only three in a hundred. Among exporters, 59% have neither WhatsApp nor chat.",
    tr: "30 Aralık 2026'da 11.203 Türk üreticinin internet sitesini açtık, 10.643'ünü okuyabildik. On siteden yaklaşık sekizinde iletişim formu, %44'ünde WhatsApp hattı var. Müşteri daha sayfadayken cevap veren bir canlı sohbet ya da yapay zekâ asistanı ise yüz siteden üçünde bulunuyor. İhracat yapanların %59'unda ne WhatsApp ne de sohbet var.",
  },
  highlights: [
    { value: { en: "44%", tr: "%44" }, label: { en: "show a WhatsApp line", tr: "sitesinde WhatsApp hattı gösteriyor" } },
    { value: { en: "3 in 100", tr: "100'de 3" }, label: { en: "have a live chat or an AI assistant", tr: "canlı sohbet ya da yapay zekâ asistanı kullanıyor" } },
    { value: { en: "626", tr: "626" }, label: { en: "exporters without an English page or a translation button", tr: "ihracatçının sitesinde İngilizce sayfa da çeviri düğmesi de göremedik" } },
    { value: { en: "31%", tr: "%31" }, label: { en: "of the sites that print a year in the footer still show 2023 or earlier", tr: "en altında yıl yazan sitelerden hâlâ 2023 ya da daha eskisini gösterenler" } },
  ],
  sections: [
    {
      id: "channels",
      title: { en: "Most sites take a message, few give an answer", tr: "Sitelerin çoğu mesaj alıyor, azı cevap veriyor" },
      body: [
        {
          en: "A form collects the question and closes. The customer does not know who will read it or when. That is the most common door on these sites. On one site in nine we saw no form, no WhatsApp line and no chat: the visitor has to call or write an email from scratch.",
          tr: "Form soruyu alır ve kapanır. Müşteri onu kimin, ne zaman okuyacağını bilmez. Bu sitelerde en yaygın kapı da budur. Dokuz siteden birinde ise form da WhatsApp da sohbet de görmedik: ziyaretçi ya telefon açacak ya da sıfırdan bir e-posta yazacak.",
        },
        {
          en: "According to the Turkish Statistical Institute, 14% of businesses with ten or more employees used some form of AI in 2026. On the manufacturers' websites we found an AI assistant that customers can talk to on only 84. Where AI is used, it mostly works inside the company; the customer does not meet it yet.",
          tr: "TÜİK'e göre 2026'da on ve üzeri çalışanı olan girişimlerin %14'ü bir yapay zekâ teknolojisi kullanıyordu. Üretici sitelerinde ise müşterinin yazışabildiği bir yapay zekâ asistanını yalnız 84 sitede bulduk. Yapay zekâ kullanılıyorsa çoğunlukla içeride kullanılıyor; müşteri onunla henüz karşılaşmıyor.",
        },
      ],
      bars: channelBars,
    },
    {
      id: "exporters",
      title: { en: "Exporters show WhatsApp less often", tr: "İhracatçı WhatsApp'ı daha az gösteriyor" },
      body: [
        {
          en: "We expected the opposite. Of the 4,077 manufacturers who say they export, 39% show a WhatsApp line; among the others it is 47%. Yet the customer abroad is the one who needs a written channel most, because the working hours do not match. The measurement does not tell us why.",
          tr: "Biz tersini bekliyorduk. İhracat yaptığını yazan 4.077 üreticinin %39'unda WhatsApp hattı var, ötekilerde bu oran %47. Oysa yazışabileceği bir kanala en çok ihtiyacı olan, mesai saati tutmayan yurt dışındaki müşteridir. Nedenini bu ölçüm söylemiyor.",
        },
        {
          en: "On language they do better: 82% have an English page or a language switch that leads to one, and another 3% rely on an automatic translation button. On 626 exporters' sites we saw neither. Some of them sell to markets where English is not the deciding language, but a buyer who finds you through a search will not know that.",
          tr: "Dilde durum daha iyi: %82'sinde İngilizce sayfa ya da ona götüren bir dil seçeneği var, %3'ü otomatik çeviri düğmesiyle yetiniyor. 626 ihracatçının sitesinde ikisini de görmedik. Bir kısmı İngilizcenin belirleyici olmadığı pazarlara satıyor olabilir; ama sizi aramada bulan alıcı bunu bilmez.",
        },
      ],
      table: exporterTable,
    },
    {
      id: "age",
      title: { en: "The older the company, the less WhatsApp", tr: "Firma eskidikçe WhatsApp azalıyor" },
      body: [
        {
          en: "7,553 of the websites give the year the company was founded; the middle value is 1996. Of those founded in 1970 or earlier, 34% show WhatsApp; of those founded in 2011 or later, 47%. The older companies export more often (51% against 33%). They have the customers and the reputation; what is missing is a quick way to ask them something.",
          tr: "7.553 sitede firmanın kuruluş yılı yazıyor; ortadaki değer 1996. 1970 ve öncesinde kurulanların %34'ünde, 2011 ve sonrasında kurulanların %47'sinde WhatsApp var. İhracat yapanların payı ise eski firmalarda daha yüksek (%51'e karşı %33). Müşterisi ve adı olan onlar; eksik olan, onlara çabucak bir şey sorabilmek.",
        },
      ],
      bars: foundedBars,
    },
    {
      id: "upkeep",
      title: { en: "Small signs that nobody has looked at the site for a while", tr: "Siteye uzun süredir bakılmadığını ele veren küçük izler" },
      body: [
        {
          en: "None of these stops a sale on its own. But a buyer who does not know you yet has only the website to go by, and may ask whether the company is still in business.",
          tr: "Hiçbiri tek başına satış kaçırtmaz. Ama sizi henüz tanımayan alıcının elinde siteden başka bir şey yoktur ve şunu sorabilir: bu firma hâlâ çalışıyor mu?",
        },
      ],
      list: [
        {
          en: "7,694 sites print a year at the bottom of the page. On 31% it is 2023 or earlier, on 15% it is 2020 or earlier.",
          tr: "7.694 sitenin en altında bir yıl yazıyor. %31'inde bu yıl 2023 ya da daha eski, %15'inde 2020 ya da daha eski.",
        },
        {
          en: "On 177 sites the designer's filler text (“Lorem ipsum…”) is still on the page.",
          tr: "177 sitede tasarımcının yer tutsun diye koyduğu “Lorem ipsum…” yazısı hâlâ duruyor.",
        },
        {
          en: "662 sites show photos whose file name still begins with “WhatsApp Image”: taken on a phone, sent in a chat and put on the site in the size the app had shrunk them to.",
          tr: "662 sitede fotoğrafın dosya adı hâlâ “WhatsApp Image” diye başlıyor: telefonda çekilmiş, yazışmada gönderilmiş, uygulamanın küçülttüğü haliyle siteye konmuş.",
        },
        {
          en: "On about half of the sites we saw no tool that counts visitors. After a trade fair, nobody there can say how many people looked at the site or at which product.",
          tr: "Sitelerin yaklaşık yarısında ziyaretçi sayan bir araç görmedik. Orada fuardan sonra siteye kaç kişinin, hangi ürüne baktığını kimse söyleyemez.",
        },
      ],
    },
    {
      id: "sectors",
      title: { en: "By sector", tr: "Sektörünüz nerede duruyor?" },
      body: [
        {
          en: "WhatsApp is most common among furniture makers (55%) and least common in automotive supply (32%). LinkedIn is the other way round: medical products lead with 53%, food and textiles stay around 30%.",
          tr: "WhatsApp en çok mobilyada (%55), en az otomotiv yan sanayisinde (%32) var. LinkedIn'de sıra değişiyor: tıbbi ürün üreticileri %53 ile önde, gıda ve tekstil %30 civarında.",
        },
      ],
      table: sectorTable,
    },
    {
      id: "provinces",
      title: { en: "By province", tr: "İliniz nerede duruyor?" },
      body: [
        {
          en: "Konya stands out: 57% of its manufacturers show WhatsApp, the highest among the 15 provinces, and with 79% it is also among the leaders for English. Manisa is at the other end with 31%.",
          tr: "Konya öne çıkıyor: üreticilerinin %57'sinde WhatsApp var, 15 il içinde en yüksek oran; İngilizcede de %79 ile ilk sıralarda. Öteki uçta %31 ile Manisa duruyor.",
        },
      ],
      table: provinceTable,
    },
    {
      id: "five-minutes",
      title: { en: "Test your own site in five minutes", tr: "Kendi sitenizi beş dakikada sınayın" },
      ordered: true,
      body: [],
      list: [
        {
          en: "Open your site on your phone and send a question through the form, as a customer would. Note the time and see when someone replies, and who.",
          tr: "Sitenizi telefonunuzdan açın, formdan müşteri gibi bir soru gönderin. Saati not edin; kim, ne zaman dönecek, görün.",
        },
        {
          en: "Do the same on the English page. In some companies that form goes to an address nobody opens any more.",
          tr: "Aynısını İngilizce sayfada yapın. Bazı firmalarda o form artık kimsenin açmadığı bir adrese gider.",
        },
        {
          en: "Scroll to the very bottom and read the year.",
          tr: "Sayfanın en altına inin, yılı okuyun.",
        },
        {
          en: "If you show a WhatsApp number, ask whose phone it is on and what happens when that person is on leave.",
          tr: "WhatsApp numarası varsa kimin telefonunda olduğunu, o kişi izne çıkınca ne olduğunu sorun.",
        },
        {
          en: "Take the five questions customers ask most and look for the answers on your site. The ones you cannot find are your next five phone calls.",
          tr: "Müşterinin en çok sorduğu beş soruyu alın, cevabını sitenizde arayın. Bulamadıklarınız, gelecek telefonlardır.",
        },
      ],
    },
    {
      id: "method",
      title: { en: "How we measured, and what this does not show", tr: "Nasıl ölçtük, neyi göstermez?" },
      body: [
        {
          en: "We started from the companies that say on their own site that they manufacture in Türkiye: 11,203 of them. A program opened the home page and the contact page of each and noted what is there. 560 dropped out: the site did not open, was empty, or was the same site under a second address. We then went through several hundred sites again as a sample and corrected the rules where the program was wrong.",
          tr: "Türkiye'de üretim yaptığı kendi sitesinden anlaşılan 11.203 firmadan başladık. Bir program her birinin ana sayfasını ve iletişim sayfasını açtı, orada ne olduğunu not etti. 560'ı elendi: site açılmadı, boştu ya da başka bir adresle aynı siteye gidiyordu. Sonra birkaç yüz siteyi örnek olarak yeniden inceledik, programın yanıldığı yerlerde kuralı düzelttik.",
        },
      ],
      list: [
        {
          en: "This is not a random sample. Manufacturers without a website are not in it at all, so the real picture is probably weaker.",
          tr: "Rastgele seçilmiş bir örneklem değil. Sitesi olmayan üreticiler hiç yok; gerçek tablo büyük ihtimalle bundan zayıftır.",
        },
        {
          en: "“We did not see it” does not mean it does not exist. A feature on another page, or one that opens later, may have been missed. Read the percentages as a few points up or down.",
          tr: "“Görmedik”, “yok” demek değildir. Başka bir sayfadaki ya da sonradan açılan bir özellik gözden kaçmış olabilir. Oranları birkaç puan aşağı yukarı okuyun.",
        },
        {
          en: "The sector comes from the company's own description; in our sample about one in ten could also have been put in another sector.",
          tr: "Sektörü firmanın kendi tanıtımından çıkardık; baktığımız örnekte yaklaşık onda biri başka bir sektöre de yazılabilirdi.",
        },
        {
          en: "It shows what the website offers, not how fast or how well the company answers.",
          tr: "Sitenin ne sunduğunu gösterir; firmanın ne kadar hızlı ya da iyi cevap verdiğini göstermez.",
        },
      ],
    },
  ],
  dataset: {
    name: {
      en: "Contact channels on Turkish manufacturers' websites, 2026",
      tr: "Türk üreticilerin internet sitelerinde iletişim kanalları, 2026",
    },
    description: {
      en: "Share of 10,643 Turkish manufacturers' websites that offer a contact form, WhatsApp, chat, an English page, LinkedIn and visitor analytics, in total and by sector and province. Totals only, no company names.",
      tr: "10.643 Türk üreticinin internet sitesinde iletişim formu, WhatsApp, sohbet, İngilizce sayfa, LinkedIn ve ziyaretçi ölçümü oranları; toplam, sektör ve il kırılımıyla. Yalnız toplamlar, firma adı yok.",
    },
    csv: "/data/turkish-manufacturer-websites-2026.csv",
    temporalCoverage: "2026-12-30",
  },
  faq: [
    {
      id: "guide-research-use",
      question: { en: "May I use these figures in my article or presentation?", tr: "Bu rakamları haberimde ya da sunumumda kullanabilir miyim?" },
      answer: {
        en: "Yes, free of charge, also for commercial use. Name the source as “Huntay AzerTürk, 2026” and link to this page (CC BY 4.0 licence).",
        tr: "Evet, ücretsiz; ticari kullanım da dahil. Kaynağı “Huntay AzerTürk, 2026” diye yazıp bu sayfaya bağlantı vermeniz yeterli (CC BY 4.0 lisansı).",
      },
    },
    {
      id: "guide-research-names",
      question: { en: "Is my company in the list?", tr: "Benim firmam listede mi?" },
      answer: {
        en: "Possibly, but we publish no company names, neither here nor in the file. If you would like to know how your own site looks, the five-minute test above shows it.",
        tr: "Olabilir; ama ne burada ne de dosyada firma adı yayımlıyoruz. Kendi sitenizin durumunu yukarıdaki beş dakikalık sınama gösterir.",
      },
    },
    {
      id: "guide-research-whatsapp",
      question: { en: "Should every manufacturer have WhatsApp on its site?", tr: "Her üreticinin sitesinde WhatsApp olmalı mı?" },
      answer: {
        en: "No. A WhatsApp line that nobody answers is worse than none. Add it if you know who will reply, during which hours, and where the conversation is kept when that person is away.",
        tr: "Hayır. Kimsenin bakmadığı bir WhatsApp hattı, hiç olmamasından kötüdür. Kimin, hangi saatlerde cevap vereceği ve o kişi yokken yazışmanın nerede duracağı belliyse ekleyin.",
      },
    },
  ],
  sources: [sources.manufacturerSites, sources.turkstatAi],
};
