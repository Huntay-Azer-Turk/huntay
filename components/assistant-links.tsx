import { ClaudeLink } from "@/components/claude-link";
import { siteConfig } from "@/lib/site";
import { buttonPrimary, buttonSecondary } from "@/lib/ui";
import { getTranslations } from "next-intl/server";

/** ChatGPT ve Claude uygulamalarımızı açan düğmeler (ana sayfa, /book, /assistant). */
export async function AssistantLinks({ className = "" }: { className?: string }) {
  const t = await getTranslations("Assistants");

  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      <a href={siteConfig.chatgptAppUrl} target="_blank" rel="noopener noreferrer" className={buttonPrimary}>
        {t("openInChatgpt")}
      </a>
      <ClaudeLink className={buttonSecondary}>{t("openInClaude")}</ClaudeLink>
    </div>
  );
}
