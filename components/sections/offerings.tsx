import { currentPackages, packageGroups } from "@/data/packages/current";
import { Link } from "@/i18n/navigation";
import { ArrowRight } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import Image from "next/image";

const packageById = new Map(currentPackages.map((pkg) => [pkg.id, pkg]));

/** Ana sayfa: üç paket grubu görselleriyle. Fiyat burada yazmaz; güncel fiyat /packages sayfasında. */
export async function Offerings() {
  const locale = (await getLocale()) as "en" | "tr";
  const t = await getTranslations("PackageGroups");

  return (
    <section id="offerings" className="scroll-mt-16 border-b border-border py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="text-3xl font-semibold tracking-tight text-foreground">{t("homeTitle")}</h2>
        <p className="mt-2 max-w-3xl text-muted-foreground">{t("homeSubtitle")}</p>
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {packageGroups.map((group) => (
            <article key={group.id} className="flex flex-col overflow-hidden rounded-2xl border border-border bg-card">
              <Image
                src={group.image}
                alt=""
                width={1600}
                height={900}
                sizes="(min-width: 1024px) 380px, 100vw"
                className="aspect-video w-full object-cover"
              />
              <div className="flex flex-1 flex-col p-6">
                <p className="font-mono text-xs uppercase tracking-widest text-accent">{t(`${group.id}.eyebrow`)}</p>
                <h3 className="mt-2 text-xl font-semibold text-foreground">{t(`${group.id}.title`)}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{t(`${group.id}.text`)}</p>
                <ul className="mt-5 space-y-2 text-sm">
                  {group.packageIds.map((id) => (
                    <li key={id}>
                      <Link href={`/packages#${id}`} className="text-foreground transition hover:text-accent">
                        {packageById.get(id)?.[locale === "tr" ? "name_tr" : "name_en"]}
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link
                  href={`/packages#${group.id}`}
                  className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-medium text-accent hover:underline"
                >
                  {t("homeLink")}
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
