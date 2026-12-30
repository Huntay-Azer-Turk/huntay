type Lang = "en" | "tr";

export function formatNumber(value: number, lang: Lang): string {
  return new Intl.NumberFormat(lang === "tr" ? "tr-TR" : "en-GB", { maximumFractionDigits: 1 }).format(value);
}

/** Türkçede yüzde işareti sayının önündedir: %34; İngilizcede arkasında: 34%. */
export function formatPercent(value: number, lang: Lang): string {
  const text = formatNumber(value, lang);
  return lang === "tr" ? `%${text}` : `${text}%`;
}
