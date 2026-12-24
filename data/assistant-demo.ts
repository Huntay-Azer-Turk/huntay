import type { AppLocale } from "@/lib/seo";

export type DemoVideo = {
  src: string;
  poster: string;
  width: number;
  height: number;
};

/**
 * Asistanın ChatGPT ve Claude'da nasıl çalıştığını gösteren tanıtım videosu.
 * Videodaki yazılar tek dilde olduğu için dile göre tutulur; videosu olmayan dilde örnek sohbet gösterilir.
 * Dosyalar uzun süre önbelleğe alınır: videoyu değiştirirken dosyaya yeni bir ad verin.
 */
export const assistantDemoVideos: Partial<Record<AppLocale, DemoVideo>> = {
  tr: {
    src: "/videos/assistant-demo-tr.mp4",
    poster: "/videos/assistant-demo-tr.webp",
    width: 1080,
    height: 1920,
  },
};
