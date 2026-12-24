import { ClickToPlayVideo } from "@/components/interactive/click-to-play-video";
import type { DemoVideo } from "@/data/assistant-demo";
import { getTranslations } from "next-intl/server";

/** Asistan tanıtım videosu (ana sayfa ve /assistant). */
export async function AssistantDemo({ video, className = "" }: { video: DemoVideo; className?: string }) {
  const t = await getTranslations("Assistants");

  return (
    <div className={`mx-auto w-full max-w-[300px] sm:max-w-[340px] ${className}`}>
      <ClickToPlayVideo video={video} label={t("videoLabel")} playLabel={t("videoPlay")} />
    </div>
  );
}
