import { AiPath } from "@/components/sections/ai-path";
import { Assistants } from "@/components/sections/assistants";
import { CaseStudies } from "@/components/sections/case-studies";
import { ContactFooter } from "@/components/sections/contact-footer";
import { Expertise } from "@/components/sections/expertise";
import { Faq } from "@/components/sections/faq";
import { Featured } from "@/components/sections/featured";
import { Hero } from "@/components/sections/hero";
import { Metrics } from "@/components/sections/metrics";
import { Offerings } from "@/components/sections/offerings";
import { Timeline } from "@/components/sections/timeline";
import { JsonLd } from "@/components/seo/json-ld";
import { caseStudies, homeCaseStudies } from "@/data/caseStudies";
import { buildHomeGraph, type AppLocale } from "@/lib/seo";
import { SELLING_ENABLED } from "@/lib/site-mode";
import { getTranslations, setRequestLocale } from "next-intl/server";

type Props = { params: Promise<{ locale: string }> };

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "Metadata" });

  return (
    <>
      <JsonLd
        data={buildHomeGraph(locale as AppLocale, {
          title: t("title"),
          description: t("description"),
        })}
      />
      {/* 24 Aralık 2026: sorun ve üç adım, paket grupları, rakamlar, örnekler, sorular. Tam öz geçmiş /about sayfasında. */}
      <Hero />
      {SELLING_ENABLED ? (
        <>
          <AiPath />
          <Offerings />
          <Metrics />
          <CaseStudies items={homeCaseStudies} showAllLink />
          <Faq />
          <Assistants />
        </>
      ) : (
        // Öz geçmiş kipi (lib/site-mode.ts)
        <>
          <Expertise />
          <CaseStudies items={caseStudies} />
          <Timeline />
          <Featured />
        </>
      )}
      <ContactFooter />
    </>
  );
}
