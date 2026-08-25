import * as React from "react";
import {
  ContentBreadcrumbs,
  ContentHero,
  DraftBadge,
  FactList,
} from "@/components/content/content-shell";
import { FAQList } from "@/components/content/blocks/FAQList";
import { SourceNote } from "@/components/content/blocks/SourceNote";
import { RelatedContent } from "@/components/content/blocks/RelatedContent";
import { ContentCTA } from "@/components/content/blocks/CTA";
import { Checklist } from "@/components/content/blocks/Checklist";
import type { ContentItem, LocationItem } from "@/schemas/content-types";
import { SectionShell } from "@/components/ds/layout/SectionShell";

export function LocationTemplate({
  item,
  related,
  children,
}: {
  item: LocationItem;
  related: ContentItem[];
  children: React.ReactNode;
}) {
  return (
    <main className="bg-bg">
      <SectionShell width="text" rhythm="standard" style={{ paddingTop: 'clamp(100px, 12vw, 120px)' }}>
        <DraftBadge item={item} />
        <ContentBreadcrumbs trail={item.breadcrumb} />
        <ContentHero item={item} />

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
          <div className="my-8">
            <Checklist
              title="Kondisi lokal yang memengaruhi pelaksanaan"
              items={item.location.localChallenges}
            />
          </div>
        )}

        {item.location.logisticsNotes.length > 0 && (
          <div className="my-8">
            <Checklist title="Catatan logistik" items={item.location.logisticsNotes} />
          </div>
        )}
      </SectionShell>

      <SectionShell width="text" rhythm="tight" seam>
        <div className="mdx-body">{children}</div>
      </SectionShell>

      <SectionShell width="text" rhythm="standard">
        <FAQList items={item.faq} />
        <SourceNote sources={item.sources} />
      </SectionShell>

      <SectionShell width="full" ground="alt">
        <div className="max-w-[var(--container-text)] mx-auto">
          <ContentCTA item={item} />
        </div>
      </SectionShell>

      <SectionShell width="text" rhythm="standard" seam>
        <RelatedContent items={related} title="Layanan di area ini" />
      </SectionShell>
    </main>
  );
}
