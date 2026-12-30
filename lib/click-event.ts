import type { AnalyticsEvent, ContactMethod } from "@/lib/analytics";

function contactMethod(href: string): ContactMethod | null {
  if (href.startsWith("mailto:")) return "email";
  if (href.startsWith("tel:")) return "phone";
  if (/^https?:\/\/(api\.)?(wa\.me|whatsapp\.com)/.test(href)) return "whatsapp";
  if (/^https?:\/\/([a-z]+\.)?linkedin\.com\//.test(href)) return "linkedin";
  return null;
}

/** "/tr/book?package=…" gibi sorgulu bağlantılar da randevu bağlantısıdır. */
const isBookingPath = (href: string) => /^\/(tr\/)?book\/?$/.test(href.split(/[?#]/)[0]);

/** Tıklanan bağlantının ölçülecek olayı; iletişim ya da randevu bağlantısı değilse null. */
export function clickEventFor(href: string, location: string): AnalyticsEvent | null {
  const method = contactMethod(href);
  if (method) return { name: "contact_click", params: { method, location } };
  if (isBookingPath(href) && !isBookingPath(location)) {
    return { name: "cta_click", params: { target: "book", location } };
  }
  return null;
}
