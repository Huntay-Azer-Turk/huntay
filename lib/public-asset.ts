import { getCloudflareContext } from "@opennextjs/cloudflare";

type AssetFetcher = { fetch(url: URL): Promise<Response> };

/** `public/` altındaki bir dosyayı okur: canlıda Workers statik varlıklarından, yerelde sunucunun kendisinden. */
export async function fetchPublicAsset(path: string, requestUrl: string): Promise<Response> {
  const url = new URL(path, requestUrl);
  const assets = await assetBinding();
  return assets ? assets.fetch(url) : fetch(url);
}

async function assetBinding(): Promise<AssetFetcher | undefined> {
  if (process.env.NODE_ENV !== "production" || !isCloudflareWorker()) return undefined;
  const { env } = await getCloudflareContext({ async: true });
  return (env as unknown as { ASSETS?: AssetFetcher }).ASSETS;
}

function isCloudflareWorker(): boolean {
  return globalThis.navigator?.userAgent === "Cloudflare-Workers";
}
