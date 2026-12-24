import { siteConfig } from "@/lib/site";

const connectorName = siteConfig.name;
const connectorUrl = `${siteConfig.baseUrl}/mcp`;

/**
 * Claude mobil uygulaması dizin sayfalarını (claude.ai/directory/...) kendisi açmıyor, tarayıcıya düşüyor
 * (anthropics/claude-ai-mcp#1238). Telefonda bunun yerine adı ve adresi dolu "özel bağlayıcı ekle" ekranı açılır:
 * - Android: `claude://claude.ai/add-connector` (belgelenmemiş). intent: biçimi sayesinde uygulama yoksa dizin sayfası açılır.
 * - iPhone: Anthropic'in belgelediği kurulum bağlantısı; uygulama yoksa claude.ai aynı ekranı tarayıcıda açar.
 * Bilgisayarda `null` döner ve dizin bağlantısı kullanılır. Claude dizin sayfalarını uygulamada açmaya başlarsa bu dosya silinebilir.
 */
export function claudeMobileLink(userAgent: string): string | null {
  if (/Android/i.test(userAgent)) {
    const query = new URLSearchParams({ name: connectorName, url: connectorUrl }).toString().replace(/\+/g, "%20");
    const fallback = encodeURIComponent(siteConfig.claudeAppUrl);
    return `intent://claude.ai/add-connector?${query}#Intent;scheme=claude;package=com.anthropic.claude;S.browser_fallback_url=${fallback};end`;
  }
  if (/iPhone|iPod/i.test(userAgent)) {
    const query = new URLSearchParams({ modal: "add-custom-connector", connectorName, connectorUrl })
      .toString()
      .replace(/\+/g, "%20");
    return `https://claude.ai/customize/connectors?${query}`;
  }
  return null;
}
