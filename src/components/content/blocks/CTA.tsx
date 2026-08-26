import * as React from "react";
import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/config/site";
import { conversionSystem } from "@/config/conversion";
import { buildWhatsAppUrl } from "@/lib/contact/whatsapp";
import type { ContentItem } from "@/schemas/content-types";

export interface CTALink {
  label: string;
  href: string;
  external?: boolean;
}

export interface CTAProps {
  heading?: string;
  body?: string;
  primary: CTALink;
  secondary?: CTALink | null;
}

const ACTION_BASE =
  "inline-flex min-h-[54px] w-full items-center justify-center gap-3 rounded-sm border px-[30px] py-4 font-display text-lg font-medium leading-tight no-underline transition-colors sm:w-auto";

export function ActionLink({ link, inverse = false }: { link: CTALink; inverse?: boolean }) {
  const className = `${ACTION_BASE} ${
    inverse
      ? "border-[var(--btn-inverse-border)] bg-transparent text-[var(--btn-inverse-fg)] hover:border-[var(--btn-inverse-border-hover)] hover:bg-[var(--btn-inverse-bg-hover)]"
      : "border-transparent bg-[var(--btn-primary-bg)] text-[var(--btn-primary-fg)] hover:bg-[var(--btn-primary-bg-hover)] active:bg-[var(--btn-primary-bg-active)]"
  }`;

  if (link.external) {
    return (
      <a href={link.href} target="_blank" rel="noopener noreferrer" className={className}>
        {inverse && <MessageCircle className="h-[18px] w-[18px]" strokeWidth={1.5} />}
        {link.label}
      </a>
    );
  }

  return (
    <Link href={link.href} className={className}>
      {link.label}
    </Link>
  );
}

export function CTA({ heading, body, primary, secondary }: CTAProps) {
  return (
    <section
      data-theme="inverse"
      className="my-10 border-y border-border-inverse bg-[var(--bg-inverse)] px-6 py-10 text-center sm:px-10 sm:py-14"
    >
      <div className="mx-auto max-w-[var(--container-text)]">
        <span className="arka-label text-[var(--gold-400)]">LANGKAH BERIKUTNYA</span>
        {heading && (
          <h2 className="mx-auto mt-6 max-w-[var(--measure-title)] font-display text-[length:var(--step-h2)] font-semibold leading-tight tracking-tight text-text-inverse">
            {heading}
          </h2>
        )}
        {body && (
          <p className="mx-auto mt-6 max-w-[var(--measure-lede)] text-[length:var(--step-lede)] leading-normal text-text-inverse-secondary">
            {body}
          </p>
        )}
        <div className="arka-cta-row mt-9 flex flex-wrap justify-center gap-4">
          <ActionLink link={primary} />
          {secondary && <ActionLink link={secondary} inverse />}
        </div>
      </div>
    </section>
  );
}

export function ContentCTA({ item }: { item: ContentItem }) {
  const whatsAppUrl = buildWhatsAppUrl({
    number: siteConfig.whatsApp,
    message: item.conversion.primaryCta.whatsappMessage,
  });

  const primary: CTALink = {
    ...conversionSystem.consultation,
  };

  const secondary: CTALink | null = whatsAppUrl
    ? { label: conversionSystem.whatsapp.label, href: whatsAppUrl, external: true }
    : item.conversion.secondaryCta;

  return (
    <CTA
      heading="Mulai dari kondisi proyek Anda sekarang"
      body="Ceritakan tujuan, lokasi, dan kondisi awal proyek. Kami akan membantu menentukan percakapan dan langkah berikutnya yang relevan."
      primary={primary}
      secondary={secondary}
    />
  );
}
