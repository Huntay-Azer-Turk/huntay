import { parseByteRange } from "./http-range";

/** Tam dosya yanıtını, isteğin `Range` başlığına göre 206 / 416 / 200 yanıtına çevirir. */
export async function respondWithRange(request: Request, asset: Response): Promise<Response> {
  if (!asset.ok || !asset.body) return asset;

  const headers = new Headers(asset.headers);
  headers.set("Accept-Ranges", "bytes");

  const file = await asset.arrayBuffer();
  const range = parseByteRange(request.headers.get("range"), file.byteLength);
  if (range === "unsatisfiable") {
    headers.set("Content-Range", `bytes */${file.byteLength}`);
    return new Response(null, { status: 416, headers });
  }
  if (!range) return new Response(file, { headers });

  headers.set("Content-Range", `bytes ${range.start}-${range.end}/${file.byteLength}`);
  return new Response(file.slice(range.start, range.end + 1), { status: 206, headers });
}
