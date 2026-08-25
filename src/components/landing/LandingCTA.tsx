"use client";

import { siteConfig } from "@/config/site";
import { buildWhatsAppUrl } from "@/lib/contact/whatsapp";
import { trackLandingEvent } from "@/lib/landing/analytics";

export interface LandingCTAProps {
  campaign: string;
  pagePath: string;
  label: string;
  href: string;
  whatsappMessage: string | null;
}

/**
 * Landing-page CTA button. When a WhatsApp number is configured, opens
 * WhatsApp with the page's prefilled message and fires `whatsapp_click`;
 * otherwise falls back to the frontmatter href and fires only `cta_click`
 * (ARCHITECTURE.md Batch 01 §11: the number always comes from business
 * config, never invented).
 */
export function LandingCTA({ campaign, pagePath, label, href, whatsappMessage }: LandingCTAProps) {
  const whatsAppUrl = buildWhatsAppUrl({
    number: siteConfig.whatsApp,
    message: whatsappMessage,
  });

  const finalHref = whatsAppUrl ?? href;
  const isWhatsApp = Boolean(whatsAppUrl);

  const handleClick = () => {
    trackLandingEvent("cta_click", { campaign, page_path: pagePath, cta_label: label });
    if (isWhatsApp) {
      trackLandingEvent("whatsapp_click", { campaign, page_path: pagePath });
    }
  };

  return (
    <a
      href={finalHref}
      target={isWhatsApp ? "_blank" : undefined}
      rel={isWhatsApp ? "noopener noreferrer" : undefined}
      onClick={handleClick}
      className="inline-flex min-h-[54px] w-full items-center justify-center rounded-sm border border-transparent bg-[var(--btn-primary-bg)] px-[30px] py-4 font-display text-lg font-medium leading-tight text-[var(--btn-primary-fg)] no-underline transition-colors hover:bg-[var(--btn-primary-bg-hover)] sm:w-auto"
    >
      {label}
    </a>
  );
}


