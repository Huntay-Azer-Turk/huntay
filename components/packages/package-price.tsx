import { formatPrice, type PackageView } from "@/lib/packages";
import { getTranslations } from "next-intl/server";

/** Paket fiyatı: sabit, "başlangıç fiyatı" ya da "teklifle". Paket kartı ve hizmet sayfası aynı gösterimi kullanır. */
export async function PackagePrice({ pkg, locale }: { pkg: PackageView; locale: "en" | "tr" }) {
  const t = await getTranslations({ locale, namespace: "PackagesPage" });

  if (pkg.onRequest) {
    return <p className="text-2xl font-semibold tracking-tight text-foreground">{t("onRequest")}</p>;
  }
  return (
    <p className="text-foreground">
      {pkg.priceFrom ? (
        <span className="mb-2 block text-xs uppercase tracking-wide text-muted-foreground">{t("from")} </span>
      ) : null}
      <span className="text-3xl font-semibold tracking-tight">{formatPrice(pkg, locale)}</span>
      {pkg.unit ? <span className="text-sm text-muted-foreground">{pkg.unit}</span> : null}
    </p>
  );
}
