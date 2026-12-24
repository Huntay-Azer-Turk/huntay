import { PackageCard } from "@/components/packages/package-card";
import type { PackageGroup } from "@/data/packages/current";
import type { PackageView } from "@/lib/packages";
import { getTranslations } from "next-intl/server";
import Image from "next/image";

type Props = { group: PackageGroup; packages: PackageView[]; locale: "en" | "tr" };

/** Bir paket grubu: görsel, başlık ve kartlar. Gizlenen paketler listeden düşer; grup boşsa hiç çizilmez. */
export async function PackageGroupSection({ group, packages, locale }: Props) {
  if (packages.length === 0) return null;
  const t = await getTranslations({ locale, namespace: "PackageGroups" });

  return (
    <section id={group.id} className="scroll-mt-24">
      <div className="grid items-center gap-6 md:grid-cols-[3fr_2fr] md:gap-10">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-accent">{t(`${group.id}.eyebrow`)}</p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-foreground">{t(`${group.id}.title`)}</h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">{t(`${group.id}.text`)}</p>
        </div>
        <Image
          src={group.image}
          alt=""
          width={1600}
          height={900}
          sizes="(min-width: 768px) 420px, 100vw"
          className="aspect-video w-full rounded-2xl border border-border object-cover"
        />
      </div>
      <ul className={`mt-10 grid gap-6 ${packages.length > 1 ? "md:grid-cols-2 lg:grid-cols-3" : "max-w-xl"}`}>
        {packages.map((pkg, index) => (
          <PackageCard
            key={pkg.id}
            pkg={pkg}
            locale={locale}
            badge={group.sequential ? t("step", { number: index + 1 }) : undefined}
            highlighted={group.sequential && index === 0}
          />
        ))}
      </ul>
    </section>
  );
}
