"use client";

import React from "react";
import { MessageCircle } from "lucide-react";
import { analytics } from "@/lib/analytics";
import { siteConfig } from "@/config/site";
import { buildWhatsAppUrl, GENERIC_WHATSAPP_PREFILL } from "@/lib/contact/whatsapp";
import { conversionSystem } from "@/config/conversion";

export function WhatsAppFloatingButton() {
  const whatsappUrl = buildWhatsAppUrl({
    number: siteConfig.whatsApp,
    message: GENERIC_WHATSAPP_PREFILL,
  });

  // No configured number, no button — never a dummy or fallback number
  // (ARCHITECTURE.md Batch 01 §8.6).
  if (!whatsappUrl) return null;

  const handleClick = () => {
    analytics.trackEvent('whatsapp_click', { location: 'floating_button' });
  };

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
      aria-label="Hubungi ARKAVENA via WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex min-h-12 items-center gap-2.5 rounded-tag border border-border-inverse bg-primary px-4 py-3 text-text-inverse transition-colors hover:bg-[var(--navy-700)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] sm:bottom-8 sm:right-8 sm:px-5"
    >
      <MessageCircle className="h-5 w-5 shrink-0 text-[var(--gold-400)]" strokeWidth={1.5} />
      <span className="hidden font-display text-sm font-medium sm:inline-block">
        {conversionSystem.whatsapp.label}
      </span>
    </a>
  );
}

