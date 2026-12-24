import { resolveServiceSlug } from "@/data/catalog";
import { archivedPackages } from "@/data/packages/archive";
import { PACKAGE_RELEASE, currentPackages } from "@/data/packages/current";
import type { PackageRow, PackageSeed } from "@/data/packages/types";
import { getCloudflareContext } from "@opennextjs/cloudflare";

/** D1'in burada kullanılan kısmı (tam tipler için @cloudflare/workers-types gerekmez). */
type D1Statement = {
  bind(...values: unknown[]): D1Statement;
  run(): Promise<unknown>;
  all<T>(): Promise<{ results: T[] }>;
};
type D1Database = {
  prepare(query: string): D1Statement;
  batch(statements: D1Statement[]): Promise<unknown>;
};

/**
 * Paketler ve fiyatlar — Cloudflare D1'de ("huntay-site" veritabanı, `DB` bağlantısı).
 * Siteyi yeniden derlemeden /admin panelinden düzenlenir; /packages sayfası her istekte buradan okur.
 * Tablo yoksa ilk okumada oluşturulur ve data/packages'taki paketlerle doldurulur.
 */
export type { PackageRow };

export type PackageView = {
  id: string;
  serviceSlug: string;
  featured: boolean;
  name: string;
  summary: string;
  includes: string[];
  duration: string;
  price: number;
  currency: "TRY" | "USD";
  priceFrom: boolean;
  /** Fiyat girilmemiş (0): sitede "teklifle" yazar. */
  onRequest: boolean;
  unit: string;
  perk: string;
};

const COLUMNS = [
  "id", "service_slug", "sort", "active", "featured",
  "name_tr", "name_en", "summary_tr", "summary_en", "includes_tr", "includes_en",
  "duration_tr", "duration_en", "price_try", "price_usd", "price_from",
  "unit_tr", "unit_en", "perk_tr", "perk_en", "updated_at",
] as const;

const SCHEMA = `CREATE TABLE IF NOT EXISTS packages (
  id TEXT PRIMARY KEY,
  service_slug TEXT NOT NULL DEFAULT '',
  sort INTEGER NOT NULL DEFAULT 0,
  active INTEGER NOT NULL DEFAULT 1,
  featured INTEGER NOT NULL DEFAULT 0,
  name_tr TEXT NOT NULL DEFAULT '',
  name_en TEXT NOT NULL DEFAULT '',
  summary_tr TEXT NOT NULL DEFAULT '',
  summary_en TEXT NOT NULL DEFAULT '',
  includes_tr TEXT NOT NULL DEFAULT '',
  includes_en TEXT NOT NULL DEFAULT '',
  duration_tr TEXT NOT NULL DEFAULT '',
  duration_en TEXT NOT NULL DEFAULT '',
  price_try INTEGER NOT NULL DEFAULT 0,
  price_usd INTEGER NOT NULL DEFAULT 0,
  price_from INTEGER NOT NULL DEFAULT 0,
  unit_tr TEXT NOT NULL DEFAULT '',
  unit_en TEXT NOT NULL DEFAULT '',
  perk_tr TEXT NOT NULL DEFAULT '',
  perk_en TEXT NOT NULL DEFAULT '',
  updated_at TEXT NOT NULL DEFAULT ''
)`;


async function db(): Promise<D1Database> {
  const { env } = await getCloudflareContext({ async: true });
  const binding = (env as unknown as { DB?: D1Database }).DB;
  if (!binding) throw new Error("D1 binding DB is not configured");
  return binding;
}

/** Uygulanan paket sürümü burada tutulur; böylece /admin'deki sonraki düzenlemeler ezilmez. */
const META_SCHEMA = "CREATE TABLE IF NOT EXISTS site_meta (key TEXT PRIMARY KEY, value TEXT NOT NULL)";
const RELEASE_KEY = "package_release";

let schemaReady = false;

async function ensureSchema(database: D1Database) {
  if (schemaReady) return;
  await database.batch([database.prepare(SCHEMA), database.prepare(META_SCHEMA)]);
  const { results } = await database.prepare("SELECT COUNT(*) AS n FROM packages").all<{ n: number }>();
  if (!results[0]?.n) await upsertPackages(database, archivedPackages);
  await applyPackageRelease(database);
  schemaReady = true;
}

/** Yeni paket sürümünü canlı veritabanına bir kez yazar (data/packages/current.ts). */
async function applyPackageRelease(database: D1Database) {
  const { results } = await database
    .prepare("SELECT value FROM site_meta WHERE key = ?")
    .bind(RELEASE_KEY)
    .all<{ value: string }>();
  if (results[0]?.value === PACKAGE_RELEASE) return;
  await upsertPackages(database, currentPackages, [
    database
      .prepare("INSERT INTO site_meta (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value")
      .bind(RELEASE_KEY, PACKAGE_RELEASE),
  ]);
}

/** Tek batch: D1 batch'i bir işlemdir, yarım kalırsa hiçbiri yazılmaz. */
async function upsertPackages(database: D1Database, rows: PackageSeed[], extra: D1Statement[] = []) {
  const now = new Date().toISOString();
  await database.batch([...rows.map((row) => insertStatement(database, { ...row, updated_at: now })), ...extra]);
}

function insertStatement(database: D1Database, row: PackageRow) {
  const placeholders = COLUMNS.map(() => "?").join(", ");
  const updates = COLUMNS.filter((c) => c !== "id").map((c) => `${c} = excluded.${c}`).join(", ");
  return database
    .prepare(`INSERT INTO packages (${COLUMNS.join(", ")}) VALUES (${placeholders}) ON CONFLICT(id) DO UPDATE SET ${updates}`)
    .bind(...COLUMNS.map((c) => row[c]));
}

/** Tüm paketler (yönetim paneli için; pasifler dahil). */
export async function listAllPackages(): Promise<PackageRow[]> {
  const database = await db();
  await ensureSchema(database);
  const { results } = await database.prepare("SELECT * FROM packages ORDER BY sort, id").all<PackageRow>();
  return results;
}

/** Sitede gösterilen paketler, seçilen dilde. Hata olursa boş liste döner (sayfa yine açılır). */
export async function getPackages(lang: "en" | "tr"): Promise<PackageView[]> {
  try {
    const rows = (await listAllPackages()).filter((row) => row.active);
    return rows.map((row) => toView(row, lang));
  } catch (error) {
    console.error("packages: read failed", error);
    return [];
  }
}

export function toView(row: PackageRow, lang: "en" | "tr"): PackageView {
  const tr = lang === "tr";
  const price = tr ? row.price_try : row.price_usd;
  return {
    id: row.id,
    // Eski hizmet slug'ları (ör. "startup-product-development") katalog katmanında güncel hizmete çevrilir.
    serviceSlug: resolveServiceSlug(row.service_slug) ?? "",
    featured: Boolean(row.featured),
    name: tr ? row.name_tr : row.name_en,
    summary: tr ? row.summary_tr : row.summary_en,
    includes: (tr ? row.includes_tr : row.includes_en).split("\n").map((s) => s.trim()).filter(Boolean),
    duration: tr ? row.duration_tr : row.duration_en,
    price,
    currency: tr ? "TRY" : "USD",
    priceFrom: Boolean(row.price_from),
    onRequest: price <= 0,
    unit: tr ? row.unit_tr : row.unit_en,
    perk: tr ? row.perk_tr : row.perk_en,
  };
}

export function formatPrice(pkg: PackageView, lang: "en" | "tr"): string {
  return new Intl.NumberFormat(lang === "tr" ? "tr-TR" : "en-US", {
    style: "currency",
    currency: pkg.currency,
    maximumFractionDigits: 0,
  }).format(pkg.price);
}

/** Bir hizmetin güncel paketleri düz metin olarak (MCP get_service). Paket yoksa boş dizi. */
export async function packageLines(serviceSlug: string, lang: "en" | "tr"): Promise<string[]> {
  const packages = (await getPackages(lang)).filter((pkg) => pkg.serviceSlug === serviceSlug);
  if (!packages.length) return [];
  const tr = lang === "tr";
  const price = (pkg: PackageView) => {
    if (pkg.onRequest) return tr ? "teklifle" : "on request";
    const amount = `${formatPrice(pkg, lang)}${pkg.unit}`;
    if (!pkg.priceFrom) return amount;
    return tr ? `başlangıç ${amount}` : `from ${amount}`;
  };
  return [
    tr ? "Paketler ve fiyatlar (vergiler hariç):" : "Packages and prices (taxes excluded):",
    ...packages.map((pkg) => `- ${pkg.name}: ${price(pkg)} · ${pkg.duration}. ${pkg.summary}`),
  ];
}

export async function savePackage(row: PackageRow) {
  const database = await db();
  await ensureSchema(database);
  await insertStatement(database, { ...row, updated_at: new Date().toISOString() }).run();
}

export async function deletePackage(id: string) {
  const database = await db();
  await ensureSchema(database);
  await database.prepare("DELETE FROM packages WHERE id = ?").bind(id).run();
}

export const packageColumns = COLUMNS;
