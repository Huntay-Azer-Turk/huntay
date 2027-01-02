import { afterSalesGuide } from "./after-sales-service-questions";
import { aiTransformationGuide } from "./ai-transformation";
import { aiTransformationCostGuide } from "./ai-transformation-cost";
import { bilgeBenchmarkResearch } from "./bilge-9b-base-benchmark-2026";
import { dealerSupportGuide } from "./dealer-support";
import { exportSupportGuide } from "./export-customer-support";
import { exportMarketsResearch } from "./where-turkish-manufacturers-export";
import { fasterQuotesGuide } from "./faster-quotes";
import { groundingVerifierResearch } from "./turkish-grounding-verifier-4b";
import { manufacturerWebsitesResearch } from "./turkish-manufacturer-websites-2026";
import { orderStatusGuide } from "./order-status-questions";
import { partTimeArchitectGuide } from "./part-time-software-architect";
import type { Guide, GuideTopic } from "./types";

/** Rehberler, gösterim sırasıyla. Yeni rehber: dosyasını ekleyin ve buraya yazın; menü, site haritası ve llms.txt buradan beslenir. */
export const guides: Guide[] = [
  manufacturerWebsitesResearch,
  exportMarketsResearch,
  afterSalesGuide,
  dealerSupportGuide,
  fasterQuotesGuide,
  exportSupportGuide,
  orderStatusGuide,
  aiTransformationGuide,
  aiTransformationCostGuide,
  partTimeArchitectGuide,
  groundingVerifierResearch,
  bilgeBenchmarkResearch,
];

/** Rehberler sayfasındaki ve ana sayfadaki gruplar. */
export function guidesByTopic(topic: GuideTopic): Guide[] {
  return guides.filter((guide) => guide.topic === topic);
}

export function getGuide(slug: string): Guide | undefined {
  return guides.find((guide) => guide.slug === slug);
}

export function guidesForService(serviceSlug: string): Guide[] {
  return guides.filter((guide) => guide.serviceSlug === serviceSlug);
}
