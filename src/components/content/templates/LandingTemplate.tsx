import * as React from "react";
import { FAQList } from "@/components/content/blocks/FAQList";
import { FactList, ContentLayout, DraftBadge } from "@/components/content/content-shell";
import { LandingCTA } from "@/components/landing/LandingCTA";
import { LandingLeadForm } from "@/components/landing/LandingLeadForm";
import { LandingViewTracker } from "@/components/landing/LandingViewTracker";
import { routeForContent } from "@/config/collections";
import { SectionShell } from "@/components/ds/layout/SectionShell";
import { SectionIntro } from "@/components/ds/layout/SectionIntro";
import { ImageSlot } from "@/components/ds/media/ImageSlot";
import { conversionSystem } from "@/config/conversion";
import type { LandingItem } from "@/schemas/content-types";

export function LandingTemplate({
  item,
  children,
}: {
  item: LandingItem;
  children: React.ReactNode;
}) {
  const pagePath = routeForContent("landing", item.slug);

  return (
    <div className="bg-bg">
      <LandingViewTracker campaign={item.landing.campaign} pagePath={pagePath} />

      <SectionShell ground="dark" rhythm="open" grid>
        <DraftBadge item={item} />
        <div className="content-hero-grid">
          <div className="content-hero-copy">
            <span className="arka-label text-[var(--gold-400)]">{item.hero.eyebrow}</span>
            <h1 className="mt-7 max-w-[var(--measure-title)] font-display text-[length:var(--step-h1)] font-semibold leading-tight tracking-tight text-text-inverse">
              {item.hero.heading}
            </h1>
            <p className="mt-7 max-w-[var(--measure-lede)] text-[length:var(--step-lede)] leading-normal text-text-inverse-secondary">
              {item.hero.summary}
            </p>
            <div className="mt-9">
              <LandingCTA
                campaign={item.landing.campaign}
                pagePath={pagePath}
                label={conversionSystem.consultation.label}
                href={conversionSystem.consultation.href}
                whatsappMessage={item.conversion.primaryCta.whatsappMessage}
              />
            </div>
          </div>
          <div className="content-hero-media">
            <ImageSlot
              name="LANDING_HERO_IMAGE"
              src={item.hero.image}
              alt={item.hero.imageAlt}
              ratio="4:3"
              ratioMobile="4:3"
              overlay="soft"
              chrome="none"
              intent={undefined}
            >
              {null}
            </ImageSlot>
          </div>
        </div>
      </SectionShell>

      <SectionShell ground="light" rhythm="open" seam>
        <ContentLayout
          rail={
            <FactList
              title="Kampanye"
              entries={[
                { label: "Kebutuhan", value: item.hero.eyebrow },
                { label: "Waktu baca", value: `${item.readingMinutes} menit` },
                { label: "Area", value: "Surabaya dan sekitarnya" },
              ]}
            />
          }
          variant="commercial"
        >
          {children}
        </ContentLayout>
      </SectionShell>

      <SectionShell ground="alt" rhythm="standard">
        <div className="content-editorial-grid">
          <SectionIntro
            eyebrow="KONSULTASI PROYEK"
            title={conversionSystem.consultation.label}
            lede="Sampaikan kondisi proyek Anda. Informasi ini membantu kami menyiapkan percakapan yang lebih terarah."
          />
          <LandingLeadForm
            campaign={item.landing.campaign}
            pagePath={pagePath}
            thankYouPath={item.landing.thankYouPath}
            whatsappMessage={item.conversion.primaryCta.whatsappMessage}
          />
        </div>
      </SectionShell>

      {item.faq.length > 0 && (
        <SectionShell ground="light" rhythm="standard">
          <div className="content-editorial-grid">
            <SectionIntro eyebrow="FAQ" title="Pertanyaan umum" lede={undefined} size="h3" />
            <FAQList items={item.faq} />
          </div>
        </SectionShell>
      )}
    </div>
  );
}
