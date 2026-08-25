import * as React from "react";
import {
  ContentBreadcrumbs,
  ContentHero,
  DraftBadge,
} from "@/components/content/content-shell";
import { FAQList } from "@/components/content/blocks/FAQList";
import { ContentCTA } from "@/components/content/blocks/CTA";
import { ChildContentGrid } from "@/components/content/child-content-grid";
import { ConsultationChannels } from "@/components/content/blocks/ConsultationChannels";
import { GENERIC_WHATSAPP_PREFILL } from "@/lib/contact/whatsapp";
import type { ContentItem, PageItem } from "@/schemas/content-types";
import { SectionShell } from "@/components/ds/layout/SectionShell";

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

      {(item.page.kind === "contact" || item.page.kind === "consultation") && (
        <SectionShell width="text" rhythm="standard">
          <ConsultationChannels
            whatsappMessage={
              item.conversion.primaryCta.whatsappMessage ?? GENERIC_WHATSAPP_PREFILL
            }
          />
        </SectionShell>
      )}

      {item.page.kind === "hub" && hubChildren && (
        <SectionShell width="full" rhythm="standard">
          <div className="max-w-[var(--container-text)] mx-auto">
            <ChildContentGrid
              title={hubChildrenTitle ?? "Halaman terkait"}
              items={hubChildren}
            />
          </div>
        </SectionShell>
      )}

      <SectionShell width="text" rhythm="standard">
        <FAQList items={item.faq} />
      </SectionShell>

      <SectionShell width="full" ground="alt">
        <div className="max-w-[var(--container-text)] mx-auto">
          <ContentCTA item={item} />
        </div>
      </SectionShell>
    </main>
  );
}
