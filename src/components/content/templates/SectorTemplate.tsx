import * as React from "react";
import {
  ContentBreadcrumbs,
  ContentHero,
  DraftBadge,
  FactList,
  TagList,
} from "@/components/content/content-shell";
import { FAQList } from "@/components/content/blocks/FAQList";
import { SourceNote } from "@/components/content/blocks/SourceNote";
import { RelatedContent } from "@/components/content/blocks/RelatedContent";
import { ContentCTA } from "@/components/content/blocks/CTA";
import { Callout } from "@/components/content/blocks/Callout";
import type { ContentItem, SectorItem } from "@/schemas/content-types";
import { SectionShell } from "@/components/ds/layout/SectionShell";

export function SectorTemplate({
  item,
  related,
  children,
}: {
  item: SectorItem;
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
          title="Profil sektor"
          entries={[{ label: "Jenis bangunan", value: item.sector.buildingType }]}
        />

        <div className="my-8">
          <TagList label="Kasus penggunaan utama" items={item.sector.primaryUseCases} />
        </div>

        {item.sector.commonRisks.length > 0 && (
          <Callout tone="risk" title="Risiko yang sering muncul di sektor ini">
            <ul className="list-disc space-y-2 pl-5">
              {item.sector.commonRisks.map((risk) => (
                <li key={risk}>{risk}</li>
              ))}
            </ul>
          </Callout>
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
        <RelatedContent items={related} title="Layanan yang relevan untuk sektor ini" />
      </SectionShell>
    </main>
  );
}
