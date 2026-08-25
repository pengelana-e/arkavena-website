import * as React from "react";
import { Check } from "lucide-react";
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
import type { ContentItem, ServiceItem } from "@/schemas/content-types";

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
  const rail = (
    <>
      <FactList
        title="Ringkasan layanan"
        entries={[
          { label: "Jenis layanan", value: item.service.serviceType },
          {
            label: "Model biaya",
            value: PRICING_LABELS[item.service.pricingMode],
          },
        ]}
      />
      <TagList label="Untuk siapa" items={item.service.audience} />
      <TagList label="Area layanan" items={item.service.areaServed} />
      {item.service.deliverables.length > 0 && (
        <section>
          <p className="arka-label mb-5">Yang Anda terima</p>
          <ul className="content-ruled-list">
            {item.service.deliverables.map((deliverable) => (
              <li key={deliverable} className="flex gap-4 px-5 py-4 text-sm leading-relaxed text-text-secondary">
                <Check className="mt-0.5 h-4 w-4 flex-none text-text-accent" strokeWidth={1.5} />
                <span>{deliverable}</span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );

  return (
    <div className="bg-bg">
      <ContentHeroSection item={item} />

      <SectionShell ground="light" rhythm="open" seam>
        <ContentLayout rail={rail}>{children}</ContentLayout>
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
        <RelatedContent items={related} title="Layanan dan panduan terkait" />
      </SectionShell>
    </div>
  );
}
