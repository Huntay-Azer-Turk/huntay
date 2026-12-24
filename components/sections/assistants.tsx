import { AssistantLinks } from "@/components/assistant-links";
import { Link } from "@/i18n/navigation";
import { h2Class } from "@/lib/ui";
import { getTranslations } from "next-intl/server";

/** Ana sayfa: kendi MCP uygulamamız ChatGPT ve Claude dizinlerinde — hem randevu yolu hem yapılan işin canlı örneği. */
export async function Assistants() {
  const t = await getTranslations("Assistants");

  return (
    <section id="assistants" className="scroll-mt-16 border-b border-border py-20 sm:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-accent">{t("eyebrow")}</p>
          <h2 className={`${h2Class} mt-3 text-balance`}>{t("title")}</h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">{t("text")}</p>
          <AssistantLinks className="mt-8" />
          <Link href="/assistant" className="mt-5 inline-block text-sm font-medium text-accent hover:underline">
            {t("more")} →
          </Link>
        </div>
        <figure className="rounded-2xl border border-border bg-card p-5 sm:p-6">
          <figcaption className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            {t("chatLabel")}
          </figcaption>
          <div className="mt-5 space-y-4 text-sm leading-relaxed">
            <p className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-sm bg-accent px-4 py-3 text-[var(--color-on-accent)]">
              {t("chatQuestion")}
            </p>
            <p className="w-fit max-w-[90%] rounded-2xl rounded-bl-sm border border-border bg-background px-4 py-3 text-foreground">
              {t("chatAnswer")}
            </p>
          </div>
        </figure>
      </div>
    </section>
  );
}
