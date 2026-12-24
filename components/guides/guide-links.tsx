import type { Guide } from "@/data/guides/types";
import { Link } from "@/i18n/navigation";
import { ArrowRight } from "lucide-react";
import { getTranslations } from "next-intl/server";

/** Rehber kartları: /guides, hizmet sayfaları ve rehberlerin altındaki "diğer rehberler". */
export async function GuideLinks({ items, locale }: { items: Guide[]; locale: "en" | "tr" }) {
  const t = await getTranslations({ locale, namespace: "GuidesPage" });

  return (
    <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {items.map((guide) => (
        <li key={guide.slug}>
          <Link
            href={`/guides/${guide.slug}`}
            className="group flex h-full flex-col rounded-2xl border border-border bg-card p-6 transition hover:border-accent"
          >
            <h3 className="font-semibold text-foreground group-hover:text-accent">{guide.title[locale]}</h3>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{guide.metaDescription[locale]}</p>
            <span className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-accent">
              {t("read")}
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" aria-hidden />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
