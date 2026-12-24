import type { Guide } from "@/data/guides/types";
import { Link } from "@/i18n/navigation";
import { ArrowRight } from "lucide-react";

/** Rehber kartları: /guides, hizmet sayfaları ve rehberlerin altındaki "diğer rehberler". */
export function GuideLinks({ items, locale }: { items: Guide[]; locale: "en" | "tr" }) {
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
            <ArrowRight className="mt-5 h-4 w-4 text-accent transition group-hover:translate-x-0.5" aria-hidden />
          </Link>
        </li>
      ))}
    </ul>
  );
}
