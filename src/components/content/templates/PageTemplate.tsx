import * as React from "react";
import {
  ContentHeroSection,
  ContentLayout,
  FactList,
  TagList,
} from "@/components/content/content-shell";
import { FAQList } from "@/components/content/blocks/FAQList";
import { ContentCTA } from "@/components/content/blocks/CTA";
import { ChildContentGrid } from "@/components/content/child-content-grid";
import { ConsultationChannels } from "@/components/content/blocks/ConsultationChannels";
import { GENERIC_WHATSAPP_PREFILL } from "@/lib/contact/whatsapp";
import { SectionShell } from "@/components/ds/layout/SectionShell";
import type { ContentItem, PageItem } from "@/schemas/content-types";

export interface PageTemplateProps {
  item: PageItem;
  children: React.ReactNode;
  hubChildren?: ContentItem[];
  hubChildrenTitle?: string;
}

export function PageTemplate({
  item,
  children,
  hubChildren,
  hubChildrenTitle,
}: PageTemplateProps) {
  const isContact = item.page.kind === "contact" || item.page.kind === "consultation";
  const rail = (
    <>
      <FactList
        title="Tentang halaman"
        entries={[
          { label: "Jenis", value: item.page.kind },
          { label: "Waktu baca", value: `${item.readingMinutes} menit` },
          { label: "Diperbarui", value: item.updatedAt },
        ]}
      />
      <TagList label="Topik" items={item.tags} />
      {isContact && (
        <ConsultationChannels
          whatsappMessage={
            item.conversion.primaryCta.whatsappMessage ?? GENERIC_WHATSAPP_PREFILL
          }
        />
      )}
    </>
  );

  return (
    <div className="bg-bg">
      <ContentHeroSection item={item} />

      <SectionShell ground="light" rhythm="open" seam>
        <ContentLayout rail={rail}>{children}</ContentLayout>
      </SectionShell>

      {item.page.kind === "hub" && hubChildren && hubChildren.length > 0 && (
        <SectionShell ground="alt" rhythm="standard">
          <ChildContentGrid
            title={hubChildrenTitle ?? "Halaman terkait"}
            items={hubChildren}
          />
        </SectionShell>
      )}

      {item.faq.length > 0 && (
        <SectionShell ground="light" rhythm="standard">
          <div className="content-editorial-grid">
            <div>
              <span className="arka-label">FAQ</span>
              <h2 className="mt-6 font-display text-[length:var(--step-h3)] font-semibold leading-snug tracking-snug">
                Pertanyaan umum
              </h2>
            </div>
            <FAQList items={item.faq} />
          </div>
        </SectionShell>
      )}

      <SectionShell ground="deep" rhythm="tight" seam width="text">
        <ContentCTA item={item} />
      </SectionShell>
    </div>
  );
}
