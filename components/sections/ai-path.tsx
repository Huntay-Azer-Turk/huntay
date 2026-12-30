import { guidesByTopic } from "@/data/guides";
import { Link } from "@/i18n/navigation";
import { buttonPrimary, buttonSecondary } from "@/lib/ui";
import { ArrowRight, CalendarClock, Timer } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";

/**
 * Ana sayfa "Nasıl çalışıyoruz": tanıdık sorunlar, üç adım (tarama, ilk süreç, canlı kurulum) ve sonuç.
 * Adımlar paketler sayfasındaki paket kimliklerine bağlanır (#id); paket kapalıysa bağlantı sayfanın başına düşer.
 */
const STEPS = [
  { key: "step1", packageId: "ai-opportunity-scan" },
  { key: "step2", packageId: "ai-agent-pilot" },
  { key: "step3", packageId: "ai-production-rollout" },
] as const;

export async function AiPath() {
  const t = await getTranslations("AiPath");
  const locale = (await getLocale()) === "tr" ? "tr" : "en";

  return (
    <section id="how" className="scroll-mt-16 border-b border-border py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="font-mono text-xs uppercase tracking-widest text-accent">{t("eyebrow")}</p>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight text-foreground">{t("title")}</h2>
        <p className="mt-2 max-w-3xl text-muted-foreground">{t("subtitle")}</p>

        <div className="mt-10 rounded-2xl border border-border bg-card p-6 sm:p-8">
          <h3 className="flex items-center gap-2 text-lg font-semibold text-foreground">
            <Timer className="h-5 w-5 text-accent" aria-hidden />
            {t("painTitle")}
          </h3>
          <ul className="mt-4 space-y-3">
            {(["pain1", "pain2", "pain3"] as const).map((key) => (
              <li key={key} className="flex gap-3 text-muted-foreground">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
                <span>{t(key)}</span>
              </li>
            ))}
          </ul>
          <p className="mt-8 font-medium text-foreground">{t("guidesTitle")}</p>
          <ul className="mt-3 space-y-2">
            {guidesByTopic("manufacturing").map((guide) => (
              <li key={guide.slug}>
                <Link href={`/guides/${guide.slug}`} className="text-accent hover:underline">
                  {guide.title[locale]}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <h3 className="mt-12 text-xl font-semibold text-foreground">{t("stepsTitle")}</h3>
        <ol className="mt-6 grid gap-6 md:grid-cols-3">
          {STEPS.map((step) => (
            <li key={step.key}>
              <Link
                href={`/packages#${step.packageId}`}
                className="group flex h-full flex-col rounded-2xl border border-border bg-card p-6 transition hover:border-accent"
              >
                <span className="font-semibold text-foreground group-hover:text-accent">{t(`${step.key}Title`)}</span>
                <span className="mt-2 text-sm leading-relaxed text-muted-foreground">{t(`${step.key}Text`)}</span>
              </Link>
            </li>
          ))}
        </ol>

        <p className="mt-10 max-w-3xl border-l-2 border-accent pl-4 text-sm text-muted-foreground">{t("proof")}</p>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Link href="/book" className={buttonPrimary}>
            <CalendarClock className="h-4 w-4" aria-hidden />
            {t("book")}
          </Link>
          <Link href="/packages" className={buttonSecondary}>
            {t("packages")}
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
