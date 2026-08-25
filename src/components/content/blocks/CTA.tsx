import * as React from "react";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { buildWhatsAppUrl } from "@/lib/contact/whatsapp";
import type { ContentItem } from "@/schemas/content-types";
import { Button } from "@/components/ui/button";
import { SectionShell } from "@/components/ds/layout/SectionShell";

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

function CTAButton({
  link,
  variant = "primary"
}: {
  link: CTALink;
  variant?: "primary" | "secondary" | "inverse";
}) {
  const btn = (
    <Button variant={variant} size="lg" className="w-full sm:w-auto">
      {link.label}
    </Button>
  );

  if (link.external) {
    return (
      <a href={link.href} target="_blank" rel="noopener noreferrer" className="block sm:inline-block w-full sm:w-auto">
        {btn}
      </a>
    );
  }

  return (
    <Link href={link.href} className="block sm:inline-block w-full sm:w-auto">
      {btn}
    </Link>
  );
}

export function CTA({ heading, body, primary, secondary }: CTAProps) {
  return (
    <div className="my-12">
      <SectionShell ground="dark" seam rhythm="standard" innerStyle={{ borderRadius: 'var(--radius-lg)' }}>
        {heading && (
          <h2 className="font-display text-2xl font-bold text-text-inverse mb-3">
            {heading}
          </h2>
        )}
        {body && <p className="max-w-2xl text-text-inverse-secondary leading-relaxed">{body}</p>}
        <div className="mt-8 flex flex-col sm:flex-row gap-4">
          <CTAButton link={primary} />
          {secondary && (
            <CTAButton link={secondary} variant="secondary" />
          )}
        </div>
      </SectionShell>
    </div>
  );
}

export function ContentCTA({ item }: { item: ContentItem }) {
  const whatsAppUrl = buildWhatsAppUrl({
    number: siteConfig.whatsApp,
    message: item.conversion.primaryCta.whatsappMessage,
  });

  const primary: CTALink = whatsAppUrl
    ? { label: item.conversion.primaryCta.label, href: whatsAppUrl, external: true }
    : item.conversion.primaryCta;

  return (
    <CTA
      heading="Bahas kebutuhan proyek Anda"
      body="Diskusikan ruang lingkup, target biaya, dan jadwal sebelum pekerjaan dimulai."
      primary={primary}
      secondary={item.conversion.secondaryCta}
    />
  );
}

