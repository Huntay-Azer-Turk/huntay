import { FaqList } from "@/components/faq-list";
import { GuideBarChart, GuideDataTable } from "@/components/guides/guide-figures";
import { GuideLinks } from "@/components/guides/guide-links";
import { JsonLd } from "@/components/seo/json-ld";
import { Breadcrumbs } from "@/components/services/breadcrumbs";
import { CtaBlock } from "@/components/services/cta-block";
import { getService } from "@/data/services";
import { getGuide, guides } from "@/data/guides";
import type { Guide, GuideSection, GuideSource } from "@/data/guides/types";
import { Link } from "@/i18n/navigation";
import { withPrices } from "@/lib/guides";
import { getPackages } from "@/lib/packages";
import { buildGuideGraph } from "@/lib/seo-guides";
import { buildMetadata, type AppLocale } from "@/lib/seo";
import { siteConfig } from "@/lib/site";
import { containerClass, h2Class, sectionClass } from "@/lib/ui";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { connection } from "next/server";

type Props = { params: Promise<{ locale: string; slug: string }> };

const readingWidth = "mx-auto max-w-3xl px-4 sm:px-6";

/** `dynamicParams = false` kullanmayın: Cloudflare'da sayfalar 404 döner (bkz. services/[slug]/page.tsx). */
export function generateStaticParams() {
  return guides.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const guide = getGuide(slug);
  if (!guide) return {};
  const lang = locale as AppLocale;
  return buildMetadata({
    locale,
    title: `${guide.metaTitle[lang]} | ${siteConfig.name}`,
    description: guide.metaDescription[lang],
    path: `/guides/${guide.slug}`,
  });
}

export default async function GuidePage({ params }: Props) {
  const { locale: rawLocale, slug } = await params;
  setRequestLocale(rawLocale);
  const source = getGuide(slug);
  if (!source) notFound();

  const locale = rawLocale as AppLocale;
  // Fiyatlar veritabanından okunur; /admin'deki değişiklik rehberlere de yansır.
  await connection();
  const guide = withPrices(source, locale, await getPackages(locale));
  const service = getService(guide.serviceSlug);
  const t = await getTranslations({ locale, namespace: "GuidesPage" });
  const tb = await getTranslations({ locale, namespace: "Breadcrumbs" });

  return (
    <>
      <JsonLd data={buildGuideGraph(locale, guide, { home: tb("home"), guides: tb("guides") })} />
      <article className={sectionClass}>
        <div className={readingWidth}>
          <Breadcrumbs
            label={tb("label")}
            items={[
              { name: tb("home"), href: "/" },
              { name: tb("guides"), href: "/guides" },
              { name: guide.title[locale] },
            ]}
          />
          <h1 className="mt-10 text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-5xl">
            {guide.title[locale]}
          </h1>
          <GuideByline locale={locale} updatedAt={guide.updatedAt} writtenBy={t("writtenBy")} updated={t("updated")} />
          <p className="mt-8 rounded-2xl border border-border bg-card p-6 text-lg leading-relaxed text-foreground">
            {guide.answer[locale]}
          </p>
          {guide.highlights?.length ? <GuideHighlights items={guide.highlights} locale={locale} /> : null}
          <div className="mt-12 space-y-12">
            {guide.sections.map((section) => (
              <GuideSectionBlock key={section.id} section={section} locale={locale} />
            ))}
          </div>
          {guide.dataset ? (
            <p className="mt-10">
              <a href={guide.dataset.csv} download className="font-medium text-accent hover:underline">
                {t("downloadData")}
              </a>
            </p>
          ) : null}
          <h2 className="mt-14 text-2xl font-semibold text-foreground">{t("faq")}</h2>
          <div className="mt-6">
            <FaqList items={guide.faq} locale={locale} />
          </div>
          {guide.sources?.length ? <GuideSources items={guide.sources} title={t("sources")} locale={locale} currentSlug={guide.slug} /> : null}
          {service ? (
            <p className="mt-10">
              <Link href={`/services/${service.slug}`} className="font-medium text-accent hover:underline">
                {t("relatedService", { name: service.title[locale] })} →
              </Link>
            </p>
          ) : null}
        </div>
      </article>
      <section className={sectionClass}>
        <div className={containerClass}>
          <CtaBlock />
        </div>
      </section>
      <section className="py-16 sm:py-24">
        <div className={containerClass}>
          <h2 className={h2Class}>{t("other")}</h2>
          <div className="mt-8">
            <GuideLinks items={guides.filter((item) => item.slug !== guide.slug)} locale={locale} />
          </div>
        </div>
      </section>
    </>
  );
}

function GuideHighlights({ items, locale }: { items: NonNullable<Guide["highlights"]>; locale: AppLocale }) {
  return (
    <dl className="mt-8 grid gap-4 sm:grid-cols-2">
      {items.map((item) => (
        <div key={item.label.en} className="flex flex-col-reverse justify-end rounded-2xl border border-border bg-card p-5">
          <dt className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.label[locale]}</dt>
          <dd className="text-3xl font-semibold tracking-tight text-foreground">{item.value[locale]}</dd>
        </div>
      ))}
    </dl>
  );
}

type BylineProps = { locale: AppLocale; updatedAt: string; writtenBy: string; updated: string };

function GuideByline({ locale, updatedAt, writtenBy, updated }: BylineProps) {
  const date = new Intl.DateTimeFormat(locale === "tr" ? "tr-TR" : "en-GB", { dateStyle: "long", timeZone: "UTC" });
  return (
    <p className="mt-5 text-sm text-muted-foreground">
      {writtenBy}{" "}
      <Link href="/about" className="text-foreground hover:text-accent">
        {siteConfig.name}
      </Link>
      {" · "}
      {updated} <time dateTime={updatedAt}>{date.format(new Date(updatedAt))}</time>
    </p>
  );
}

type GuideSourcesProps = { items: GuideSource[]; title: string; locale: AppLocale; currentSlug: string };

function GuideSources({ items, title, locale, currentSlug }: GuideSourcesProps) {
  return (
    <section id="sources" className="mt-14 scroll-mt-24">
      <h2 className="text-lg font-semibold text-foreground">{title}</h2>
      <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted-foreground">
        {items.map((source) => (
          <li key={source.title.en}>
            {source.url ? (
              <a href={source.url} target="_blank" rel="noopener noreferrer" className="hover:text-accent hover:underline">
                {source.title[locale]}
              </a>
            ) : source.guideSlug && source.guideSlug !== currentSlug ? (
              <Link href={`/guides/${source.guideSlug}`} className="hover:text-accent hover:underline">
                {source.title[locale]}
              </Link>
            ) : (
              source.title[locale]
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}

function GuideSectionBlock({ section, locale }: { section: GuideSection; locale: AppLocale }) {
  const List = section.ordered ? "ol" : "ul";
  return (
    <section id={section.id} className="scroll-mt-24">
      <h2 className="text-2xl font-semibold text-foreground">{section.title[locale]}</h2>
      <div className="mt-4 space-y-4 leading-relaxed text-muted-foreground">
        {section.body.map((paragraph) => (
          <p key={paragraph[locale]}>{paragraph[locale]}</p>
        ))}
        {section.list?.length ? (
          <List className={`space-y-2 pl-5 marker:text-accent ${section.ordered ? "list-decimal" : "list-disc"}`}>
            {section.list.map((item) => (
              <li key={item[locale]}>{item[locale]}</li>
            ))}
          </List>
        ) : null}
      </div>
      {section.bars ? <GuideBarChart bars={section.bars} locale={locale} /> : null}
      {section.table ? <GuideDataTable table={section.table} locale={locale} /> : null}
    </section>
  );
}
