import { currentPackages } from "@/data/packages/current";
import { guides } from "@/data/guides";
import type { Guide, GuideBars, GuideTable } from "@/data/guides/types";
import { formatNumber, formatPercent } from "@/lib/number-format";
import { priceText, toView, type PackageView } from "@/lib/package-view";

type Lang = "en" | "tr";

export function barValue(value: number, unit: GuideBars["unit"], lang: Lang): string {
  return unit === "%" ? formatPercent(value, lang) : formatNumber(value, lang);
}

const PRICE_TOKEN = /\{price:([a-z0-9-]+)\}/g;

/** Kodda tanımlı paketler (data/packages/current.ts): veritabanı okunamayan yerlerde ve düz metin sürümlerinde kullanılır. */
export function definedPackages(lang: Lang): PackageView[] {
  return currentPackages.map((row) => toView(row, lang));
}

function fillPrices(text: string, packages: PackageView[], lang: Lang): string {
  return text.replace(PRICE_TOKEN, (_, id: string) => {
    const pkg = packages.find((item) => item.id === id) ?? definedPackages(lang).find((item) => item.id === id);
    if (!pkg || pkg.onRequest) return lang === "tr" ? "teklifle belirlenen tutar" : "a quoted price";
    return priceText(pkg, lang);
  });
}

/** Rehberin iki dildeki metinlerinde fiyat yer tutucularını doldurur; şekli değişmez. */
export function withPrices(guide: Guide, lang: Lang, packages: PackageView[] = definedPackages(lang)): Guide {
  const fill = (text: { en: string; tr: string }) => ({ ...text, [lang]: fillPrices(text[lang], packages, lang) });
  return {
    ...guide,
    answer: fill(guide.answer),
    sections: guide.sections.map((section) => ({
      ...section,
      body: section.body.map(fill),
      list: section.list?.map(fill),
    })),
    faq: guide.faq.map((item) => ({ ...item, answer: fill(item.answer) })),
  };
}

function barLines(bars: GuideBars, lang: Lang): string[] {
  return ["", bars.caption[lang], "", ...bars.rows.map((row) => `- ${row.label[lang]}: ${barValue(row.value, bars.unit, lang)}`), ""];
}

function tableLines(table: GuideTable, lang: Lang): string[] {
  const line = (cells: string[]) => `| ${cells.join(" | ")} |`;
  return [
    "",
    table.caption[lang],
    "",
    line(table.columns.map((column) => column[lang])),
    line(table.columns.map(() => "---")),
    ...table.rows.map((row) => line(row.map((cell) => cell[lang]))),
    "",
  ];
}

/** Rehberin düz metni (MCP araması, Markdown sürümü ve /llms-full.txt). */
export function guideText(source: Guide, lang: Lang, heading = "## "): string {
  const guide = withPrices(source, lang);
  return [
    guide.answer[lang],
    "",
    ...(guide.highlights ?? []).map((item) => `- ${item.value[lang]}: ${item.label[lang]}`),
    ...(guide.highlights?.length ? [""] : []),
    ...guide.sections.flatMap((section) => [
      `${heading}${section.title[lang]}`,
      "",
      ...section.body.flatMap((paragraph) => [paragraph[lang], ""]),
      ...(section.list ?? []).map((item, index) => `${section.ordered ? `${index + 1}.` : "-"} ${item[lang]}`),
      ...(section.list?.length ? [""] : []),
      ...(section.bars ? barLines(section.bars, lang) : []),
      ...(section.table ? tableLines(section.table, lang) : []),
    ]),
    ...guide.faq.flatMap((item) => [`${heading}${item.question[lang]}`, "", item.answer[lang], ""]),
    ...(guide.sources?.length
      ? [
          `${heading}${lang === "tr" ? "Kaynaklar" : "Sources"}`,
          "",
          ...guide.sources.map((source) => `- ${source.title[lang]}${source.url ? `: ${source.url}` : ""}`),
          "",
        ]
      : []),
  ].join("\n");
}

function validateGuides() {
  const ids = new Set(currentPackages.map((row) => row.id));
  for (const guide of guides) {
    for (const [, id] of JSON.stringify(guide).matchAll(PRICE_TOKEN)) {
      if (!ids.has(id)) throw new Error(`Guide "${guide.slug}" uses the price of unknown package "${id}"`);
    }
  }
}

validateGuides();
