import { siteConfig } from "@/lib/site";
import { buttonPrimary, buttonSecondary } from "@/lib/ui";
import { getTranslations } from "next-intl/server";

/** ChatGPT ve Claude dizinlerindeki uygulama sayfalarına giden düğmeler (ana sayfa, /book, /assistant). */
export async function AssistantLinks({ className = "" }: { className?: string }) {
  const t = await getTranslations("Assistants");
  const links = [
    { href: siteConfig.chatgptAppUrl, label: t("openInChatgpt"), style: buttonPrimary },
    { href: siteConfig.claudeAppUrl, label: t("openInClaude"), style: buttonSecondary },
  ];

  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      {links.map((link) => (
        <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className={link.style}>
          {link.label}
        </a>
      ))}
    </div>
  );
}
