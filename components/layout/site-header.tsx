"use client";

import { BrandMark } from "@/components/layout/brand-mark";
import { Link, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { siteConfig } from "@/lib/site";
import { SELLING_ENABLED } from "@/lib/site-mode";
import { useLocale, useTranslations } from "next-intl";
import { CalendarClock, Menu, X } from "lucide-react";
import NextLink from "next/link";
import { useState } from "react";
import { LocaleSwitcher } from "@/components/interactive/locale-switcher";
import { ThemeToggle } from "@/components/interactive/theme-toggle";

/**
 * Ana sayfa bölümleri (#cases …). Hizmetler (/services), Paketler (/packages) ve Hakkında (/about) ayrı sayfalar.
 * 11 Kasım 2026: deneyim, yazılar ve teknoloji yığını /about sayfasına taşındı; menüde yalnız ana sayfa bölümleri kaldı.
 */
// 12 Kasım 2026: öz geçmiş kipinde (lib/site-mode.ts) menü projeler, deneyim, yazılar ve iletişim; satış sayfaları yok.
const sectionKeys = SELLING_ENABLED
  ? (["cases", "faq", "contact"] as const)
  : (["cases", "timeline", "featured", "contact"] as const);

const linkClass =
  "whitespace-nowrap rounded-lg px-3 py-2 text-sm text-muted-foreground transition hover:bg-card hover:text-foreground";

export function SiteHeader() {
  const t = useTranslations("Nav");
  const locale = useLocale();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Bölüm linkleri her sayfadan ana sayfaya gider: "/#about" (EN), "/tr#about" (TR)
  const home = locale === routing.defaultLocale ? "" : `/${locale}`;
  const sectionHref = (key: string) => (home ? `${home}#${key}` : `/#${key}`);
  const onServices = pathname.startsWith("/services");
  const onPackages = pathname.startsWith("/packages");
  const onAbout = pathname.startsWith("/about");

  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl min-w-0 items-center justify-between gap-2 px-3 py-3 sm:gap-4 sm:px-6">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2 text-lg font-semibold tracking-tight text-foreground"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <BrandMark className="h-6 w-auto" />
          {siteConfig.name.split(" ")[0]}
        </Link>

        {/* lg altı: bağlantılar + dil seçici + tema + "Görüşme planla" tek satıra sığmıyor; hamburger menü. */}
        <nav className="hidden items-center lg:flex" aria-label={t("ariaMain")}>
          <Link
            href="/about"
            className={`${linkClass} ${onAbout ? "text-foreground" : ""}`}
            aria-current={onAbout ? "page" : undefined}
          >
            {t("about")}
          </Link>
          {SELLING_ENABLED ? (
            <>
              <Link
                href="/services"
                className={`${linkClass} ${onServices ? "text-foreground" : ""}`}
                aria-current={onServices ? "page" : undefined}
              >
                {t("services")}
              </Link>
              <Link
                href="/packages"
                className={`${linkClass} ${onPackages ? "text-foreground" : ""}`}
                aria-current={onPackages ? "page" : undefined}
              >
                {t("packages")}
              </Link>
            </>
          ) : null}
          {sectionKeys.map((key) => (
            <NextLink key={key} href={sectionHref(key)} className={linkClass}>
              {t(key)}
            </NextLink>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <LocaleSwitcher />
          <div className="shrink-0">
            <ThemeToggle />
          </div>
          {SELLING_ENABLED ? (
            <Link
              href="/book"
              className="hidden items-center gap-1.5 rounded-lg bg-accent px-3 py-2 text-sm font-medium text-[var(--color-on-accent)] transition hover:opacity-90 md:inline-flex"
            >
              <CalendarClock className="h-4 w-4" aria-hidden />
              {t("book")}
            </Link>
          ) : null}
          <button
            type="button"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-border bg-card lg:hidden sm:h-9 sm:w-9 sm:min-h-0 sm:min-w-0"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? t("closeMenu") : t("openMenu")}
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open ? (
        <div className="border-t border-border bg-background px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-1" aria-label={t("ariaMobile")}>
            <Link
              href="/about"
              className="rounded-lg px-3 py-2 text-sm text-muted-foreground"
              onClick={() => setOpen(false)}
            >
              {t("about")}
            </Link>
            {SELLING_ENABLED ? (
              <>
                <Link
                  href="/services"
                  className="rounded-lg px-3 py-2 text-sm text-muted-foreground"
                  onClick={() => setOpen(false)}
                >
                  {t("services")}
                </Link>
                <Link
                  href="/packages"
                  className="rounded-lg px-3 py-2 text-sm text-muted-foreground"
                  onClick={() => setOpen(false)}
                >
                  {t("packages")}
                </Link>
              </>
            ) : null}
            {sectionKeys.map((key) => (
              <NextLink
                key={key}
                href={sectionHref(key)}
                className="rounded-lg px-3 py-2 text-sm text-muted-foreground"
                onClick={() => setOpen(false)}
              >
                {t(key)}
              </NextLink>
            ))}
            {SELLING_ENABLED ? (
              <Link
                href="/book"
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-4 py-3 text-sm font-medium text-[var(--color-on-accent)]"
                onClick={() => setOpen(false)}
              >
                <CalendarClock className="h-4 w-4" aria-hidden />
                {t("book")}
              </Link>
            ) : null}
          </nav>
        </div>
      ) : null}
    </header>
  );
}
