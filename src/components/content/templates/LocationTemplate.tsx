import * as React from "react";
import {
  ContentHeroSection,
  ContentLayout,
  FactList,
} from "@/components/content/content-shell";
import { FAQList } from "@/components/content/blocks/FAQList";
import { SourceNote } from "@/components/content/blocks/SourceNote";
import { RelatedContent } from "@/components/content/blocks/RelatedContent";
import { ContentCTA } from "@/components/content/blocks/CTA";
import { Checklist } from "@/components/content/blocks/Checklist";
import { SectionShell } from "@/components/ds/layout/SectionShell";
import type { ContentItem, LocationItem } from "@/schemas/content-types";

export function LocationTemplate({
  item,
  related,
  children,
}: {
  item: LocationItem;
  related: ContentItem[];
  children: React.ReactNode;
}) {
  const rail = (
    <>
      <FactList
        title="Cakupan area"
        entries={[
          { label: "Kota", value: item.location.city },
          { label: "Provinsi", value: item.location.province },
          { label: "Negara", value: item.location.country },
          { label: "Area dilayani", value: item.location.areaServedLabel },
        ]}
      />
      {item.location.localChallenges.length > 0 && (
        <Checklist
          title="Kondisi lokal"
          items={item.location.localChallenges}
        />
      )}
      {item.location.logisticsNotes.length > 0 && (
        <Checklist title="Catatan logistik" items={item.location.logisticsNotes} />
      )}
    </>
  );

  return (
    <div className="bg-bg">
      <ContentHeroSection item={item} />

      <SectionShell ground="light" rhythm="open" seam>
        <ContentLayout rail={rail} variant="commercial">{children}</ContentLayout>
      </SectionShell>

      {(item.faq.length > 0 || item.sources.length > 0) && (
        <SectionShell ground="alt" rhythm="standard">
          <div className="content-editorial-grid">
            <div>
              <span className="arka-label">DOKUMENTASI</span>
              <h2 className="mt-6 font-display text-[length:var(--step-h3)] font-semibold leading-snug tracking-snug">
                Pertanyaan dan sumber lokal
              </h2>
            </div>
            <div>
              <FAQList items={item.faq} />
              <SourceNote sources={item.sources} />
            </div>
          </div>
        </SectionShell>
      )}

      <SectionShell ground="deep" rhythm="tight" seam width="text">
        <ContentCTA item={item} />
      </SectionShell>

      <SectionShell ground="light" rhythm="standard" seam>
        <RelatedContent items={related} title="Layanan di area ini" />
      </SectionShell>
    </div>
  );
}
