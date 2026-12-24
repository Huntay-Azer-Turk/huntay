import openNextWorker from "./.open-next/worker.js";
import { respondWithRange } from "./lib/video-response";

export * from "./.open-next/worker.js";

const VIDEO_PATH = /^\/videos\/[^/]+\.mp4$/;

/**
 * Workers giriş noktası: siteyi OpenNext sunar, yalnız videolar burada karşılanır.
 * Statik varlıklar `Range` başlığını yok sayıp dosyanın tamamını gönderiyor; Safari (iPhone) ise videoyu
 * parça parça ister. Yanıt Next.js'ten geçirilmiyor, çünkü orada akışa çevrilip `Content-Length` kayboluyor.
 * Bu yolların buraya düşmesini wrangler.jsonc'deki `run_worker_first` sağlar.
 */
const worker = {
  async fetch(request, env, ctx) {
    const { pathname } = new URL(request.url);
    if (!VIDEO_PATH.test(pathname)) return openNextWorker.fetch(request, env, ctx);
    if (request.method !== "GET") return env.ASSETS.fetch(request);
    return respondWithRange(request, await env.ASSETS.fetch(new URL(pathname, request.url)));
  },
};

export default worker;
