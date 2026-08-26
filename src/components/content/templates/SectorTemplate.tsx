import * as React from "react";
import {
  ContentHeroSection,
  ContentLayout,
  FactList,
  TagList,
} from "@/components/content/content-shell";
import { FAQList } from "@/components/content/blocks/FAQList";
import { SourceNote } from "@/components/content/blocks/SourceNote";
import { RelatedContent } from "@/components/content/blocks/RelatedContent";
import { ContentCTA } from "@/components/content/blocks/CTA";
import { Callout } from "@/components/content/blocks/Callout";
import { SectionShell } from "@/components/ds/layout/SectionShell";
import type { ContentItem, SectorItem } from "@/schemas/content-types";

export function SectorTemplate({
  item,
  related,
  children,
}: {
  item: SectorItem;
  related: ContentItem[];
  children: React.ReactNode;
}) {
  const rail = (
    <>
      <FactList
        title="Profil sektor"
        entries={[{ label: "Jenis bangunan", value: item.sector.buildingType }]}
      />
      <TagList label="Kasus penggunaan utama" items={item.sector.primaryUseCases} />
      {item.sector.commonRisks.length > 0 && (
        <Callout tone="risk" title="Risiko yang sering muncul">
          <ul className="space-y-2">
            {item.sector.commonRisks.map((risk) => (
              <li key={risk}>{risk}</li>
            ))}
          </ul>
        </Callout>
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
                Pertanyaan dan sumber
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
        <RelatedContent items={related} title="Layanan yang relevan untuk sektor ini" />
      </SectionShell>
    </div>
  );
}
