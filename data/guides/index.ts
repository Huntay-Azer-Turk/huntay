import { aiTransformationGuide } from "./ai-transformation";
import { aiTransformationCostGuide } from "./ai-transformation-cost";
import { partTimeArchitectGuide } from "./part-time-software-architect";
import type { Guide } from "./types";

/** Rehberler, gösterim sırasıyla. Yeni rehber: dosyasını ekleyin ve buraya yazın; menü, site haritası ve llms.txt buradan beslenir. */
export const guides: Guide[] = [aiTransformationGuide, aiTransformationCostGuide, partTimeArchitectGuide];

export function getGuide(slug: string): Guide | undefined {
  return guides.find((guide) => guide.slug === slug);
}

export function guidesForService(serviceSlug: string): Guide[] {
  return guides.filter((guide) => guide.serviceSlug === serviceSlug);
}
