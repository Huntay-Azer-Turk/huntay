export type ByteRange = { start: number; end: number };

/**
 * Tek parçalı `Range` başlığını çözer (RFC 9110 §14). `end` dahildir.
 * - `null`: başlık yok ya da desteklenmeyen biçim; dosyanın tamamı gönderilir.
 * - `"unsatisfiable"`: istenen parça dosyanın dışında (416).
 */
export function parseByteRange(header: string | null, size: number): ByteRange | "unsatisfiable" | null {
  const match = /^bytes=(\d*)-(\d*)$/.exec(header?.trim() ?? "");
  if (!match || (!match[1] && !match[2])) return null;

  const [, from, to] = match;
  if (!from) {
    const suffixLength = Number(to);
    return suffixLength === 0 || size === 0 ? "unsatisfiable" : { start: Math.max(0, size - suffixLength), end: size - 1 };
  }

  const start = Number(from);
  const end = to ? Math.min(Number(to), size - 1) : size - 1;
  if (to && Number(to) < start) return null;
  return start >= size ? "unsatisfiable" : { start, end };
}
