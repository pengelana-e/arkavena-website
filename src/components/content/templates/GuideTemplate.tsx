import * as React from "react";
import {
  ContentBreadcrumbs,
  ContentHero,
  DraftBadge,
} from "@/components/content/content-shell";
import { FAQList } from "@/components/content/blocks/FAQList";
import { SourceNote } from "@/components/content/blocks/SourceNote";
import { RelatedContent } from "@/components/content/blocks/RelatedContent";
import { ContentCTA } from "@/components/content/blocks/CTA";
import type { ContentItem, GuideItem } from "@/schemas/content-types";
import { SectionShell } from "@/components/ds/layout/SectionShell";

export function GuideTemplate({
  item,
  related,
  children,
}: {
  item: GuideItem;
  related: ContentItem[];
  children: React.ReactNode;
}) {
  return (
    <main className="bg-bg">
      <SectionShell width="text" rhythm="standard" style={{ paddingTop: 'clamp(100px, 12vw, 120px)' }}>
        <DraftBadge item={item} />
        <ContentBreadcrumbs trail={item.breadcrumb} />
        <ContentHero item={item} />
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
        <RelatedContent items={related} title="Panduan dan layanan terkait" />
      </SectionShell>
    </main>
  );
}
