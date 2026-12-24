"use client";

import { claudeMobileLink } from "@/lib/claude-app-link";
import { siteConfig } from "@/lib/site";
import type { MouseEvent, ReactNode } from "react";

/** Bilgisayarda Claude dizin sayfasını, telefonda Claude uygulamasını açar (lib/claude-app-link.ts). */
export function ClaudeLink({ className, children }: { className?: string; children: ReactNode }) {
  function openInApp(event: MouseEvent<HTMLAnchorElement>) {
    const mobileLink = claudeMobileLink(navigator.userAgent);
    if (!mobileLink) return;
    // Uygulama bağlantıları yeni sekmede değil, aynı sekmede ve gerçek dokunuşla açılmalı.
    event.currentTarget.removeAttribute("target");
    event.currentTarget.href = mobileLink;
  }

  return (
    <a href={siteConfig.claudeAppUrl} target="_blank" rel="noopener noreferrer" className={className} onClick={openInApp}>
      {children}
    </a>
  );
}
