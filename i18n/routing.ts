import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["en", "tr"],
  defaultLocale: "en",
  localePrefix: "as-needed",
  // next-intl'in kendi algılaması kapalı: ziyaretçi dili yalnız ana sayfada, lib/turkish-visitor.ts ile belirlenir.
  localeDetection: false,
});
