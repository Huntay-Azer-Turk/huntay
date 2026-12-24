import { demoVideoFiles } from "@/data/assistant-demo";
import { parseByteRange } from "@/lib/http-range";
import { fetchPublicAsset } from "@/lib/public-asset";

/**
 * Tanıtım videolarını parça parça (HTTP Range, 206) sunar.
 * Workers statik varlıkları Range başlığını yok sayıp dosyanın tamamını gönderiyor; Safari (iPhone) ise
 * parça desteği olmayan videoyu oynatmıyor. Dosyaların kendisi public/videos altındadır.
 */
export async function GET(request: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  if (!demoVideoFiles.includes(file)) return new Response("Not found", { status: 404 });

  const asset = await fetchPublicAsset(`/videos/${file}`, request.url);
  if (!asset.ok) return new Response("Not found", { status: 404 });

  const body = await asset.arrayBuffer();
  const size = body.byteLength;
  const headers = new Headers({
    "Accept-Ranges": "bytes",
    "Cache-Control": "public, max-age=2592000",
    "Content-Type": "video/mp4",
    "X-Robots-Tag": "noindex",
  });

  const range = parseByteRange(request.headers.get("range"), size);
  if (range === "unsatisfiable") {
    headers.set("Content-Range", `bytes */${size}`);
    return new Response(null, { status: 416, headers });
  }
  if (!range) {
    headers.set("Content-Length", String(size));
    return new Response(body, { headers });
  }

  const part = body.slice(range.start, range.end + 1);
  headers.set("Content-Length", String(part.byteLength));
  headers.set("Content-Range", `bytes ${range.start}-${range.end}/${size}`);
  return new Response(part, { status: 206, headers });
}
