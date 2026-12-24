import { PackagePrice } from "@/components/packages/package-price";
import { Link } from "@/i18n/navigation";
import type { PackageView } from "@/lib/packages";
import { buttonPrimary, buttonSecondary } from "@/lib/ui";
import { Check, Clock, Gift } from "lucide-react";
import { getTranslations } from "next-intl/server";

type Props = {
  pkg: PackageView;
  locale: "en" | "tr";
  /** Kartın üstündeki etiket, ör. "1. adım". */
  badge?: string;
  highlighted?: boolean;
};

/** /packages sayfasındaki tek paket kartı. `id`, ana sayfa ve hizmet sayfalarındaki #bağlantıların hedefidir. */
export async function PackageCard({ pkg, locale, badge, highlighted = false }: Props) {
  const t = await getTranslations({ locale, namespace: "PackagesPage" });

  return (
    <li
      id={pkg.id}
      className={`relative flex scroll-mt-24 flex-col rounded-2xl border bg-card p-6 ${
        highlighted ? "border-accent shadow-lg shadow-accent/10" : "border-border"
      }`}
    >
      {badge ? (
        <span className="absolute -top-3 left-6 rounded-full bg-accent px-3 py-1 text-xs font-medium text-[var(--color-on-accent)]">
          {badge}
        </span>
      ) : null}
      <h3 className="text-lg font-semibold text-foreground">{pkg.name}</h3>
      {pkg.duration ? (
        <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-muted-foreground">
          <Clock className="h-3.5 w-3.5" aria-hidden />
          {pkg.duration}
        </p>
      ) : null}
      <div className="mt-5">
        <PackagePrice pkg={pkg} locale={locale} />
      </div>
      <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{pkg.summary}</p>
      {pkg.includes.length ? (
        <ul className="mt-5 space-y-2">
          {pkg.includes.map((item) => (
            <li key={item} className="flex gap-2.5 text-sm text-foreground">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      ) : null}
      {pkg.perk ? (
        <p className="mt-5 flex gap-2.5 rounded-xl border border-accent/30 bg-accent/5 px-3 py-2.5 text-sm text-foreground">
          <Gift className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden />
          <span>{pkg.perk}</span>
        </p>
      ) : null}
      <div className="mt-auto pt-6">
        <Link
          href={{ pathname: "/book", query: { package: pkg.name } }}
          className={highlighted ? buttonPrimary : buttonSecondary}
        >
          {pkg.onRequest ? t("askForQuote") : t("choose")}
        </Link>
      </div>
    </li>
  );
}
