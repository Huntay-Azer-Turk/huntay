import type { MetricItem } from "./types";

/** Ana sayfa "Rakamlarla". 24 Aralık 2026, Huntay: sonuç için tek ve her yerde aynı ifade, %30–60 süreç iyileşmesi. */
export const metrics: MetricItem[] = [
  {
    id: "process",
    value: 60,
    rangeFrom: 30,
    suffix: "%",
    label: {
      en: "Process improvement in similar companies",
      tr: "Benzer firmalarda süreç iyileşmesi",
    },
  },
  {
    id: "years",
    value: 14,
    suffix: "+",
    label: { en: "Years of building software", tr: "Yıl yazılım geliştirme deneyimi" },
  },
  {
    id: "architect-years",
    value: 9,
    label: { en: "Years as a software architect", tr: "Yıl yazılım mimarlığı" },
  },
  {
    id: "lead-years",
    value: 5,
    label: { en: "Years of leading teams", tr: "Yıl ekip yönetimi" },
  },
];
