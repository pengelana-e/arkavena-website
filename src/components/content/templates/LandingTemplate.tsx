import * as React from "react";
import { DraftBadge } from "@/components/content/content-shell";
import { FAQList } from "@/components/content/blocks/FAQList";
import { LandingCTA } from "@/components/landing/LandingCTA";
import { LandingLeadForm } from "@/components/landing/LandingLeadForm";
import { LandingViewTracker } from "@/components/landing/LandingViewTracker";
import { routeForContent } from "@/config/collections";
import type { LandingItem } from "@/schemas/content-types";
import { SectionShell } from "@/components/ds/layout/SectionShell";
import { SectionIntro } from "@/components/ds/layout/SectionIntro";

export function LandingTemplate({
  item,
  children,
}: {
  item: LandingItem;
  children: React.ReactNode;
}) {
  const pagePath = routeForContent("landing", item.slug);

  return (
    <main className="bg-bg">
      <LandingViewTracker campaign={item.landing.campaign} pagePath={pagePath} />
      
      <SectionShell width="text" rhythm="standard" style={{ paddingTop: 'clamp(100px, 12vw, 120px)' }}>
        <DraftBadge item={item} />

        <header className="mb-12">
          <SectionIntro
            eyebrow={item.hero.eyebrow}
            title={item.hero.heading}
            lede={item.hero.summary}
            size="h1"
          />
          <div className="mt-8">
            <LandingCTA
              campaign={item.landing.campaign}
              pagePath={pagePath}
              label={item.conversion.primaryCta.label}
              href={item.conversion.primaryCta.href}
              whatsappMessage={item.conversion.primaryCta.whatsappMessage}
            />
          </div>
        </header>
      </SectionShell>

      <SectionShell width="text" rhythm="tight" seam>
        <div className="mdx-body">{children}</div>
      </SectionShell>

      <SectionShell width="text" rhythm="standard">
        <FAQList items={item.faq} />
      </SectionShell>

      <SectionShell width="text" rhythm="standard" ground="alt" innerStyle={{ borderRadius: 'var(--radius-lg)' }}>
        <h2 className="mb-6 font-display text-2xl font-bold text-text">
          {item.conversion.primaryCta.label}
        </h2>
        <LandingLeadForm
          campaign={item.landing.campaign}
          pagePath={pagePath}
          thankYouPath={item.landing.thankYouPath}
          whatsappMessage={item.conversion.primaryCta.whatsappMessage}
        />
      </SectionShell>
    </main>
  );
}
