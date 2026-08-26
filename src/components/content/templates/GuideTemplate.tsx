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
import { SectionShell } from "@/components/ds/layout/SectionShell";
import type { ContentItem, GuideItem } from "@/schemas/content-types";

export function GuideTemplate({
  item,
  related,
  children,
}: {
  item: GuideItem;
  related: ContentItem[];
  children: React.ReactNode;
}) {
  const rail = (
    <>
      <FactList
        title="Catatan editorial"
        entries={[
          { label: "Waktu baca", value: `${item.readingMinutes} menit` },
          { label: "Diterbitkan", value: item.publishedAt },
          { label: "Diperbarui", value: item.updatedAt },
          { label: "Penelaah", value: item.reviewedBy },
        ]}
      />
      <TagList label="Topik" items={item.tags} />
    </>
  );

  return (
    <div className="bg-bg">
      <ContentHeroSection item={item} />

      <SectionShell ground="light" rhythm="open" seam>
        <ContentLayout rail={rail} variant="guide">{children}</ContentLayout>
      </SectionShell>

      {(item.faq.length > 0 || item.sources.length > 0) && (
        <SectionShell ground="alt" rhythm="standard">
          <div className="content-editorial-grid">
            <div>
              <span className="arka-label">REFERENSI</span>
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
        <RelatedContent items={related} title="Panduan dan layanan terkait" />
      </SectionShell>
    </div>
  );
}
