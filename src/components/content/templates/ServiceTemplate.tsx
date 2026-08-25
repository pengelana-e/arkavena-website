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
import type { ContentItem, ServiceItem } from "@/schemas/content-types";
import { SectionShell } from "@/components/ds/layout/SectionShell";

const PRICING_LABELS: Record<string, string> = {
  consultation: "Ditentukan setelah konsultasi dan survei",
  quote: "Penawaran per proyek",
  fixed: "Harga tetap sesuai paket",
};

export function ServiceTemplate({
  item,
  related,
  children,
}: {
  item: ServiceItem;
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
          title="Ringkasan layanan"
          entries={[
            { label: "Jenis layanan", value: item.service.serviceType },
            {
              label: "Model penetapan biaya",
              value: PRICING_LABELS[item.service.pricingMode],
            },
          ]}
        />

        <div className="my-8 grid gap-6 sm:grid-cols-2">
          <TagList label="Untuk siapa" items={item.service.audience} />
          <TagList label="Area layanan" items={item.service.areaServed} />
        </div>

        {item.service.deliverables.length > 0 && (
          <section className="my-10">
            <h2 className="mb-6 font-display text-2xl font-bold text-text">
              Yang Anda terima
            </h2>
            <ul className="space-y-4">
              {item.service.deliverables.map((deliverable) => (
                <li key={deliverable} className="flex gap-4 text-text-secondary">
                  <span
                    aria-hidden="true"
                    className="mt-1 flex-none flex h-5 w-5 items-center justify-center rounded-sm bg-accent/10 text-accent font-bold"
                  >✓</span>
                  <span className="leading-relaxed">{deliverable}</span>
                </li>
              ))}
            </ul>
          </section>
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
        <RelatedContent items={related} title="Layanan dan panduan terkait" />
      </SectionShell>
    </main>
  );
}
