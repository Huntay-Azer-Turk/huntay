import { afterSalesGuide } from "./after-sales-service-questions";
import { aiTransformationGuide } from "./ai-transformation";
import { aiTransformationCostGuide } from "./ai-transformation-cost";
import { dealerSupportGuide } from "./dealer-support";
import { exportSupportGuide } from "./export-customer-support";
import { fasterQuotesGuide } from "./faster-quotes";
import { orderStatusGuide } from "./order-status-questions";
import { partTimeArchitectGuide } from "./part-time-software-architect";
import type { Guide, GuideTopic } from "./types";

/** Rehberler, gösterim sırasıyla. Yeni rehber: dosyasını ekleyin ve buraya yazın; menü, site haritası ve llms.txt buradan beslenir. */
export const guides: Guide[] = [
  afterSalesGuide,
  dealerSupportGuide,
  fasterQuotesGuide,
  exportSupportGuide,
  orderStatusGuide,
  aiTransformationGuide,
  aiTransformationCostGuide,
  partTimeArchitectGuide,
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
