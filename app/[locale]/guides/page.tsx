import { GuideLinks } from "@/components/guides/guide-links";
import { JsonLd } from "@/components/seo/json-ld";
import { Breadcrumbs } from "@/components/services/breadcrumbs";
import { CtaBlock } from "@/components/services/cta-block";
import { guides } from "@/data/guides";
import { buildGuidesHubGraph } from "@/lib/seo-guides";
import { buildMetadata, type AppLocale } from "@/lib/seo";
import { containerClass, sectionClass } from "@/lib/ui";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "GuidesPage" });
  return buildMetadata({ locale, title: t("metaTitle"), description: t("metaDescription"), path: "/guides" });
}

export default async function GuidesPage({ params }: Props) {
  const { locale: rawLocale } = await params;
  setRequestLocale(rawLocale);
  const locale = rawLocale as AppLocale;
  const t = await getTranslations({ locale, namespace: "GuidesPage" });
  const tb = await getTranslations({ locale, namespace: "Breadcrumbs" });

  return (
    <>
      <JsonLd
        data={buildGuidesHubGraph(
          locale,
          { title: t("metaTitle"), description: t("metaDescription") },
          { home: tb("home"), guides: tb("guides") },
        )}
      />
      <section className={sectionClass}>
        <div className={containerClass}>
          <Breadcrumbs label={tb("label")} items={[{ name: tb("home"), href: "/" }, { name: tb("guides") }]} />
          <h1 className="mt-10 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">{t("title")}</h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted-foreground">{t("intro")}</p>
          <div className="mt-12">
            <GuideLinks items={guides} locale={locale} />
          </div>
        </div>
      </section>
      <section className="py-16 sm:py-24">
        <div className={containerClass}>
          <CtaBlock showServicesLink />
        </div>
      </section>
    </>
  );
}
