import { detectLang, type Lang } from "@/lib/content";

/** İstemcinin araç çağrısıyla gönderdiği ipuçları. ChatGPT dili ve yaklaşık konumu buradan bildirir. */
type ClientMeta = Record<string, unknown> | undefined;

function clientLocale(meta: ClientMeta): string {
  const locale = meta?.["openai/locale"] ?? meta?.["webplus/i18n"];
  return typeof locale === "string" ? locale.toLowerCase() : "";
}

function clientCountry(meta: ClientMeta): string {
  const location = meta?.["openai/userLocation"];
  const country = location && typeof location === "object" && "country" in location ? location.country : "";
  return typeof country === "string" ? country.toUpperCase() : "";
}

/**
 * Yanıt dili. Asistanın seçtiği dil her zaman geçerlidir; belirtmediyse sırayla
 * kullanıcının yazdığı metne, uygulama diline ve ülkesine bakılır.
 */
export function resolveLang(requested: Lang | undefined, meta: ClientMeta, userText?: string): Lang {
  if (requested) return requested;
  if (userText && detectLang(userText) === "tr") return "tr";
  const locale = clientLocale(meta);
  if (locale) return locale.startsWith("tr") ? "tr" : "en";
  return clientCountry(meta) === "TR" ? "tr" : "en";
}
