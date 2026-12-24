import type { AppLocale } from "@/lib/seo";

export type DemoVideo = {
  /** public/videos altındaki dosya adı; app/api/videos/[file] üzerinden sunulur. */
  file: string;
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
    file: "assistant-demo-tr.mp4",
    poster: "/videos/assistant-demo-tr.webp",
    width: 1080,
    height: 1920,
  },
};

export const demoVideoFiles = Object.values(assistantDemoVideos).map((video) => video.file);
