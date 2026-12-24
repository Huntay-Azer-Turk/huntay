/** next-intl'in dil seçiciden seçim yapılınca yazdığı çerez. */
const LOCALE_COOKIE = "NEXT_LOCALE";

/** `Accept-Language` başlığındaki ilk (en çok tercih edilen) dil Türkçe mi? */
function prefersTurkish(acceptLanguage: string | null): boolean {
  return /^\s*tr\b/i.test(acceptLanguage ?? "");
}

type Visit = {
  method: string;
  pathname: string;
  headers: Pick<Headers, "get">;
  cookies: { get(name: string): { value: string } | undefined };
};

/**
 * Ana sayfaya dışarıdan gelen ziyaretçi Türkçe sayfaya yönlendirilmeli mi?
 * Türkiye'den bağlananlar (Cloudflare `cf-ipcountry`) ve tarayıcısı Türkçe olanlar için evet.
 * Dil seçiciden yapılan seçim hepsinden önce gelir. Site içinde gezen kişi yönlendirilmez; diğer sayfalar kendi dilinde kalır.
 */
export function shouldOpenInTurkish({ method, pathname, headers, cookies }: Visit): boolean {
  if (method !== "GET" || pathname !== "/") return false;
  if (headers.get("sec-fetch-site") === "same-origin") return false;

  const chosenLocale = cookies.get(LOCALE_COOKIE)?.value;
  if (chosenLocale) return chosenLocale === "tr";

  return headers.get("cf-ipcountry") === "TR" || prefersTurkish(headers.get("accept-language"));
}
