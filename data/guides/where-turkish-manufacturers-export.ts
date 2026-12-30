import { marketBars, marketsBySectorTable } from "../research/manufacturer-websites";
import { sources } from "./sources";
import type { Guide } from "./types";

export const exportMarketsResearch: Guide = {
  slug: "where-turkish-manufacturers-export",
  topic: "research",
  serviceSlug: "ai-agents",
  publishedAt: "2026-12-30",
  updatedAt: "2026-12-30",
  title: {
    en: "Which countries do Turkish manufacturers say they sell to?",
    tr: "Türk üreticiler hangi ülkelere sattığını yazıyor?",
  },
  metaTitle: {
    en: "Where Turkish Manufacturers Export, 2026",
    tr: "Türk Üreticilerin İhracat Pazarları, 2026",
  },
  metaDescription: {
    en: "Germany, the US, Russia: the export markets that 2,929 Turkish manufacturers name on their own websites, by sector, next to the official trade figures.",
    tr: "Almanya, ABD, Rusya: 2.929 Türk üreticinin kendi sitesinde adını yazdığı ihracat pazarları, sektör tablosu ve resmî ihracat rakamlarıyla farkı.",
  },
  answer: {
    en: "Of the 4,077 Turkish manufacturers who say on their website that they export, 2,929 name the countries. Germany comes first (28%), then the United States (24%), Russia (18%), the United Kingdom (16%) and Iraq (15%). A typical manufacturer names three countries. This is a count of the markets companies choose to mention, not a trade statistic.",
    tr: "Sitesinde ihracat yaptığını yazan 4.077 Türk üreticinin 2.929'u ülke adı da veriyor. İlk sırada Almanya var (%28), ardından ABD (%24), Rusya (%18), Birleşik Krallık (%16) ve Irak (%15) geliyor. Tipik bir üretici üç ülke sayıyor. Bu bir ihracat istatistiği değil, firmaların kendi sitesinde öne çıkardığı pazarların sayımıdır.",
  },
  highlights: [
    { value: { en: "28%", tr: "%28" }, label: { en: "name Germany as an export market", tr: "ihracat pazarı olarak Almanya'yı yazıyor" } },
    { value: { en: "3", tr: "3" }, label: { en: "countries on a typical manufacturer's site", tr: "ülke adı var, tipik bir üreticinin sitesinde" } },
  ],
  sections: [
    {
      id: "countries",
      title: { en: "The twenty countries named most", tr: "En çok yazılan yirmi ülke" },
      body: [],
      bars: marketBars,
    },
    {
      id: "official-figures",
      title: { en: "Official figures tell a slightly different story", tr: "Resmî rakamlarla nerede ayrılıyor?" },
      body: [
        {
          en: "In November 2026 Türkiye exported most to Germany (1.90 billion dollars), the United States (1.61 billion) and the United Kingdom (1.32 billion), according to the Ministry of Trade. The first two are the same on the websites. Russia is third there, ahead of the United Kingdom.",
          tr: "Ticaret Bakanlığı'na göre Kasım 2026'da en çok ihracat Almanya'ya (1,90 milyar dolar), ABD'ye (1,61 milyar) ve Birleşik Krallık'a (1,32 milyar) yapıldı. Sitelerde de ilk ikisi aynı. Üçüncü sırada ise Birleşik Krallık'ın önünde Rusya var.",
        },
        {
          en: "The two lists measure different things. The Ministry adds up dollars, so a few large automotive exporters weigh a lot. We count companies, so a small machine builder who ships to Russia or Iraq counts as much as a car plant.",
          tr: "İki liste ayrı şeyleri ölçüyor. Bakanlık doları toplar; birkaç büyük otomotiv ihracatçısının ağırlığı çoktur. Biz firmayı sayıyoruz; Rusya'ya ya da Irak'a makine gönderen küçük imalatçı ile otomobil fabrikası aynı ağırlıkta.",
        },
      ],
    },
    {
      id: "by-sector",
      title: { en: "Every sector has its own map", tr: "Her sektörün haritası ayrı" },
      body: [
        {
          en: "Food makers name the United States first, metal and textile makers Germany. In building materials Azerbaijan and Iraq come before Germany, and in agricultural machinery Russia, Egypt and Azerbaijan lead. The smaller groups are based on 60 to 170 companies, so read them as a direction rather than an exact share.",
          tr: "Gıdacılar önce ABD'yi, metalciler ve tekstilciler Almanya'yı yazıyor. Yapı malzemesinde Azerbaycan ve Irak, Almanya'nın önünde; tarım makinesinde ilk üç Rusya, Mısır ve Azerbaycan. Küçük gruplar 60 ile 170 firmaya dayanıyor; onları kesin oran değil, yön olarak okuyun.",
        },
      ],
      table: marketsBySectorTable,
    },
    {
      id: "is-the-site-ready",
      title: { en: "Is the website ready for the country it names?", tr: "Site, adını yazdığı ülkeye hazır mı?" },
      body: [
        {
          en: "973 manufacturers name the United States or the United Kingdom. On 118 of those sites we saw no English page and no translation button. And 1,148 exporters say that they export but do not say where; a buyer looking for a supplier who already ships to their country cannot tell.",
          tr: "973 üretici ABD'yi ya da Birleşik Krallık'ı yazıyor. Bunların 118'inin sitesinde ne İngilizce sayfa ne de çeviri düğmesi gördük. 1.148 ihracatçı da ihracat yaptığını söylüyor ama nereye yaptığını yazmıyor; ülkesine zaten mal gönderen bir tedarikçi arayan alıcı bunu anlayamaz.",
        },
      ],
      list: [
        {
          en: "Write the countries by name, not “we export to 40 countries”. A buyer searches for their own country.",
          tr: "“40 ülkeye ihracat” yerine ülkelerin adını yazın. Alıcı kendi ülkesini arar.",
        },
        {
          en: "Next to the country write what is needed there: the certificate you hold, the delivery time, who answers in that language.",
          tr: "Ülkenin yanına orada işe yarayan bilgiyi ekleyin: elinizdeki belge, teslim süresi, o dilde kimin cevap verdiği.",
        },
        {
          en: "Remember the clock. In winter Istanbul shares one working hour with New York and seven with Germany.",
          tr: "Saati unutmayın. Kışın İstanbul'un New York ile bir, Almanya ile yedi ortak mesai saati var.",
        },
      ],
    },
    {
      id: "method",
      title: { en: "How we counted", tr: "Nasıl saydık?" },
      body: [
        {
          en: "The names come from the companies' own pages, read between 12 November and 30 December 2026. We counted a country once per company, however often it appears, and left out companies that only write “Europe” or “the Middle East”. A company that names a country may have shipped there once or every week; the site does not tell.",
          tr: "Ülke adları firmaların kendi sayfalarından, 12 Kasım – 30 Aralık 2026 arasındaki okumalardan. Bir ülke bir firmada kaç kez geçerse geçsin bir kez sayıldı; yalnız “Avrupa” ya da “Orta Doğu” yazanlar dışarıda kaldı. Ülkeyi yazan firma oraya bir kez de göndermiş olabilir, her hafta da; site bunu söylemiyor.",
        },
      ],
    },
  ],
  dataset: {
    name: { en: "Export markets named by Turkish manufacturers, 2026", tr: "Türk üreticilerin adını yazdığı ihracat pazarları, 2026" },
    description: {
      en: "Countries that 2,929 Turkish manufacturers name as export markets on their websites, in total and by sector. Totals only, no company names.",
      tr: "2.929 Türk üreticinin internet sitesinde ihracat pazarı olarak yazdığı ülkeler; toplam ve sektöre göre. Yalnız toplamlar, firma adı yok.",
    },
    csv: "/data/turkish-manufacturer-export-markets-2026.csv",
    temporalCoverage: "2026-11-12/2026-12-30",
  },
  faq: [
    {
      id: "guide-markets-statistics",
      question: { en: "Does this show how much Türkiye exports to each country?", tr: "Bu, hangi ülkeye ne kadar ihracat yapıldığını gösterir mi?" },
      answer: {
        en: "No. For amounts use the Ministry of Trade and TurkStat. This page shows how many manufacturers present a country as their market.",
        tr: "Hayır. Tutar için Ticaret Bakanlığı ve TÜİK verisine bakın. Bu sayfa, bir ülkeyi kaç üreticinin kendi pazarı olarak tanıttığını gösterir.",
      },
    },
    {
      id: "guide-markets-use",
      question: { en: "May I use the table?", tr: "Tabloyu kullanabilir miyim?" },
      answer: {
        en: "Yes. Name the source as “Huntay AzerTürk, 2026” and link to this page (CC BY 4.0 licence).",
        tr: "Evet. Kaynağı “Huntay AzerTürk, 2026” diye yazıp bu sayfaya bağlantı verin (CC BY 4.0 lisansı).",
      },
    },
  ],
  sources: [sources.manufacturerSites, sources.tradeMinistryNovember],
};
