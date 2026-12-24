import { JsonLd } from "@/components/seo/json-ld";
import { Breadcrumbs } from "@/components/services/breadcrumbs";
import { CtaBlock } from "@/components/services/cta-block";
import { PackageCard } from "@/components/packages/package-card";
import { PackageGroupSection } from "@/components/packages/package-group-section";
import { packageGroups } from "@/data/packages/current";
import { getPackages, type PackageView } from "@/lib/packages";
import { buildMetadata, buildPackagesGraph, type AppLocale } from "@/lib/seo";
import { containerClass, sectionClass } from "@/lib/ui";
import { ShieldCheck } from "lucide-react";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { connection } from "next/server";

/**
 * Paketler ve fiyatlar. İçerik Cloudflare D1'den her istekte okunur (lib/packages.ts);
 * /admin panelinden yapılan değişiklik derleme gerekmeden hemen görünür.
 */
type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "PackagesPage" });
  return buildMetadata({
    locale,
    title: t("metaTitle"),
    description: t("metaDescription"),
    path: "/packages",
  });
}

export default async function PackagesPage({ params }: Props) {
  const { locale: rawLocale } = await params;
  setRequestLocale(rawLocale);
  await connection();
  const locale = rawLocale as AppLocale;
  const t = await getTranslations({ locale, namespace: "PackagesPage" });
  const tb = await getTranslations({ locale, namespace: "Breadcrumbs" });
  const packages = await getPackages(locale);
  const byId = new Map(packages.map((pkg) => [pkg.id, pkg]));
  const groups = packageGroups.map((group) => ({
    group,
    packages: group.packageIds.map((id) => byId.get(id)).filter((pkg): pkg is PackageView => Boolean(pkg)),
  }));
  // /admin'den eklenen ve hiçbir gruba girmeyen paketler sona gelir.
  const grouped = new Set(packageGroups.flatMap((group) => group.packageIds));
  const rest = packages.filter((pkg) => !grouped.has(pkg.id));

  return (
    <>
      <JsonLd
        data={buildPackagesGraph(
          locale,
          { title: t("metaTitle"), description: t("metaDescription") },
          { home: tb("home"), packages: tb("packages") },
          packages,
        )}
      />

      <section className="relative border-b border-border">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="bg-grid absolute inset-0 opacity-40" />
          <div className="absolute -left-40 top-10 h-72 w-72 rounded-full bg-accent/10 blur-3xl" />
        </div>
        <div className={`relative ${containerClass} py-16 sm:py-24`}>
          <Breadcrumbs label={tb("label")} items={[{ name: tb("home"), href: "/" }, { name: tb("packages") }]} />
          <p className="mt-10 font-mono text-xs uppercase tracking-widest text-accent">{t("eyebrow")}</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">{t("title")}</h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted-foreground sm:text-xl">{t("intro")}</p>
        </div>
      </section>

      <section className={sectionClass}>
        <div className={containerClass}>
          {packages.length === 0 ? (
            <p className="text-muted-foreground">{t("empty")}</p>
          ) : (
            <>
              <div className="flex gap-3 rounded-2xl border border-accent/40 bg-accent/5 p-5">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden />
                <div>
                  <h2 className="font-semibold text-foreground">{t("guaranteeTitle")}</h2>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{t("guaranteeText")}</p>
                </div>
              </div>

              <div className="mt-16 space-y-24">
                {groups.map((item) => (
                  <PackageGroupSection key={item.group.id} group={item.group} packages={item.packages} locale={locale} />
                ))}
              </div>

              {rest.length ? (
                <div className="mt-24">
                  <h2 className="text-2xl font-semibold tracking-tight text-foreground">{t("moreTitle")}</h2>
                  <ul className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {rest.map((pkg) => (
                      <PackageCard key={pkg.id} pkg={pkg} locale={locale} />
                    ))}
                  </ul>
                </div>
              ) : null}
            </>
          )}

          <div className="mt-16 grid gap-4 text-sm text-muted-foreground md:grid-cols-3">
            <p className="rounded-2xl border border-border p-5">{t("noteCapacity")}</p>
            <p className="rounded-2xl border border-border p-5">{t("noteCustom")}</p>
            <p className="rounded-2xl border border-border p-5">{t("noteTerms")}</p>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className={containerClass}>
          <CtaBlock />
        </div>
      </section>
    </>
  );
}
