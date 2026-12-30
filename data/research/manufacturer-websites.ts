import type { GuideBars, GuideTable } from "../guides/types";
import type { Localized } from "../types";
import { formatNumber, formatPercent } from "@/lib/number-format";
import research from "./manufacturer-websites-2026.json";

/**
 * 30 Aralık 2026 ölçümünün toplamları (firma adı yok). Rehberlerdeki grafikler ve tablolar buradan çizilir;
 * cümlelerin içindeki sayılar elle yazılıdır, ölçüm yenilenirse onlar da değişir.
 */
export { research };

type Reach = (typeof research)["all"];

const both = (format: (lang: "en" | "tr") => string): Localized => ({ en: format("en"), tr: format("tr") });

export const count = (value: number): Localized => both((lang) => formatNumber(value, lang));
export const share = (value: number): Localized => both((lang) => formatPercent(Math.round(value), lang));

/** Ölçüm birkaç puan oynayabilir: çubuklarda da 10'dan büyük oranlar tam sayı yazılır. */
const barShare = (value: number) => (value >= 10 ? Math.round(value) : value);

const REACH_COLUMNS: Localized[] = [
  { en: "Websites", tr: "Site" },
  { en: "Contact form", tr: "İletişim formu" },
  { en: "WhatsApp", tr: "WhatsApp" },
  { en: "None of these", tr: "Hiçbiri" },
  { en: "English", tr: "İngilizce" },
  { en: "LinkedIn", tr: "LinkedIn" },
];

function reachCells(row: Omit<Reach, "export">): Localized[] {
  return [count(row.sites), share(row.form), share(row.whatsapp), share(row.noChannel), share(row.english), share(row.linkedin)];
}

export function reachTable(caption: Localized, firstColumn: Localized, rows: ({ label: Localized } & Reach)[]): GuideTable {
  return {
    caption,
    columns: [firstColumn, ...REACH_COLUMNS],
    rows: rows.map((row) => [row.label, ...reachCells(row)]),
  };
}

export const channelBars: GuideBars = {
  caption: {
    en: "What the visitor can use to get in touch, share of 10,643 websites",
    tr: "Ziyaretçi neyle ulaşabiliyor? 10.643 site içindeki payı",
  },
  unit: "%",
  rows: [
    { label: { en: "Contact form", tr: "İletişim formu" }, value: barShare(research.all.form) },
    { label: { en: "Phone number you can tap to call", tr: "Dokununca arayan telefon numarası" }, value: barShare(research.phoneLink) },
    { label: { en: "WhatsApp", tr: "WhatsApp" }, value: barShare(research.all.whatsapp) },
    { label: { en: "Live chat", tr: "Canlı sohbet" }, value: barShare(research.liveChat) },
    { label: { en: "AI assistant", tr: "Yapay zekâ asistanı" }, value: barShare(research.aiAssistant) },
    { label: { en: "No form, WhatsApp or chat", tr: "Form da WhatsApp da sohbet de yok" }, value: barShare(research.all.noChannel) },
  ],
};

export const foundedBars: GuideBars = {
  caption: {
    en: "Websites with a WhatsApp line, by the year the company was founded",
    tr: "Kuruluş yılına göre WhatsApp hattı olan siteler",
  },
  unit: "%",
  rows: research.founded.map((period) => ({
    label: period.from
      ? { en: `${period.from}–${period.until}`, tr: `${period.from}–${period.until}` }
      : { en: `${period.until} or earlier`, tr: `${period.until} ve öncesi` },
    value: barShare(period.whatsapp),
  })),
};

export const marketBars: GuideBars = {
  caption: {
    en: "Countries named as export markets, share of 1,733 exporting manufacturers",
    tr: "İhracat pazarı olarak adı geçen ülkeler, 1.733 ihracatçı üretici içindeki payı",
  },
  unit: "%",
  rows: research.markets.countries.slice(0, 20).map((country) => ({ label: { en: country.en, tr: country.tr }, value: barShare(country.share) })),
};

export const marketsBySectorTable: GuideTable = {
  caption: { en: "The three countries named most often, by sector", tr: "Sektöre göre en çok yazılan üç ülke" },
  columns: [
    { en: "Sector", tr: "Sektör" },
    { en: "Manufacturers", tr: "Üretici" },
    { en: "First", tr: "Birinci" },
    { en: "Second", tr: "İkinci" },
    { en: "Third", tr: "Üçüncü" },
  ],
  rows: research.markets.bySector.map((sector) => [
    { en: sector.en, tr: sector.tr },
    count(sector.sites),
    ...sector.top.map((country) => both((lang) => `${country[lang]} ${formatPercent(country.share, lang)}`)),
  ]),
};
