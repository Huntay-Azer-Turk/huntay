import { siteConfig } from "@/lib/site";
import { getTranslations } from "next-intl/server";

const buttonBase =
  "inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition hover:opacity-90";

/**
 * ChatGPT ve Claude uygulamalarımızı açan düğmeler (ana sayfa, /book, /assistant).
 * Renkler markaları hatırlatır; logo bilerek yok: OpenAI eklenti duyurularında logo yerine yazı istiyor
 * (openai.com/brand), Anthropic logo kullanımı için izin istiyor.
 */
export async function AssistantLinks({ className = "" }: { className?: string }) {
  const t = await getTranslations("Assistants");
  const links = [
    { href: siteConfig.chatgptAppUrl, label: t("openInChatgpt"), color: "bg-foreground text-background" },
    { href: siteConfig.claudeAppUrl, label: t("openInClaude"), color: "bg-[#d97757] text-[#141413]" },
  ];

  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      {links.map((link) => (
        <a
          key={link.href}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          className={`${buttonBase} ${link.color}`}
        >
          {link.label}
        </a>
      ))}
    </div>
  );
}
