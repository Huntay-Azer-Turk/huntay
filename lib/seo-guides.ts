import { guides } from "@/data/guides";
import type { Guide, GuideDataset } from "@/data/guides/types";
import { ogImagePath } from "./og-cards";
import {
  absoluteUrl,
  breadcrumbNode,
  faqPageNode,
  graph,
  localeUrl,
  personId,
  serviceId,
  websiteId,
  type AppLocale,
  type PageInfo,
} from "./seo";

/** Rehber sayfalarının yapılandırılmış verisi (JSON-LD). */
type CrumbLabels = { home: string; guides: string };

const guideUrl = (locale: AppLocale, slug: string) => localeUrl(locale, `/guides/${slug}`);

/** /guides: CollectionPage + ItemList + BreadcrumbList. */
export function buildGuidesHubGraph(locale: AppLocale, page: PageInfo, labels: CrumbLabels) {
  const pageUrl = localeUrl(locale, "/guides");
  return graph([
    {
      "@type": "CollectionPage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: page.title,
      description: page.description,
      inLanguage: locale,
      isPartOf: { "@id": websiteId },
      breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
      mainEntity: {
        "@type": "ItemList",
        itemListElement: guides.map((guide, index) => ({
          "@type": "ListItem",
          position: index + 1,
          url: guideUrl(locale, guide.slug),
          name: guide.title[locale],
        })),
      },
    },
    breadcrumbNode(pageUrl, [
      { name: labels.home, url: localeUrl(locale) },
      { name: labels.guides, url: pageUrl },
    ]),
  ]);
}

/** İndirilebilir veri: Google Dataset Search ve yapay zekâ asistanları için. */
function datasetNode(locale: AppLocale, pageUrl: string, dataset: GuideDataset) {
  return {
    "@type": "Dataset",
    "@id": `${pageUrl}#dataset`,
    name: dataset.name[locale],
    description: dataset.description[locale],
    url: pageUrl,
    inLanguage: locale,
    license: "https://creativecommons.org/licenses/by/4.0/",
    isAccessibleForFree: true,
    creator: { "@id": personId },
    temporalCoverage: dataset.temporalCoverage,
    ...(dataset.country === null ? {} : { spatialCoverage: { "@type": "Country", name: dataset.country ?? "Türkiye" } }),
    distribution: { "@type": "DataDownload", encodingFormat: "text/csv", contentUrl: absoluteUrl(dataset.csv) },
  };
}

/** /guides/<slug>: Article + BreadcrumbList + FAQPage. */
export function buildGuideGraph(locale: AppLocale, guide: Guide, labels: CrumbLabels) {
  const pageUrl = guideUrl(locale, guide.slug);
  return graph([
    {
      "@type": "Article",
      "@id": `${pageUrl}#article`,
      headline: guide.title[locale],
      description: guide.metaDescription[locale],
      abstract: guide.answer[locale],
      image: absoluteUrl(ogImagePath(locale, `/guides/${guide.slug}`)),
      inLanguage: locale,
      datePublished: guide.publishedAt,
      dateModified: guide.updatedAt,
      author: { "@id": personId },
      publisher: { "@id": personId },
      mainEntityOfPage: pageUrl,
      isPartOf: { "@id": websiteId },
      about: { "@id": serviceId(guide.serviceSlug) },
      ...(guide.sources?.length
        ? {
            citation: guide.sources.map((source) => ({
              "@type": "CreativeWork",
              name: source.title[locale],
              ...(source.url ? { url: source.url } : source.guideSlug ? { url: guideUrl(locale, source.guideSlug) } : {}),
            })),
          }
        : {}),
    },
    breadcrumbNode(pageUrl, [
      { name: labels.home, url: localeUrl(locale) },
      { name: labels.guides, url: localeUrl(locale, "/guides") },
      { name: guide.title[locale], url: pageUrl },
    ]),
    ...(guide.dataset ? [datasetNode(locale, pageUrl, guide.dataset)] : []),
    faqPageNode(locale, pageUrl, guide.faq),
  ]);
}
