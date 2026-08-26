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
import { SectionIntro } from "@/components/ds/layout/SectionIntro";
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
    </>
  );

  return (
    <div className="bg-bg">
      <ContentHeroSection item={item} />

      <SectionShell ground="light" rhythm="tight" seam>
        <div className="content-editorial-grid">
          <SectionIntro
            eyebrow="HASIL KERJA"
            title="Yang Anda pegang selama proyek berjalan"
            lede="Bukan hanya pekerjaan fisik. Setiap layanan memiliki keluaran yang dapat diperiksa dan dipakai untuk mengambil keputusan."
            size="h3"
          />
          <ul className="content-index-grid list-none p-0">
            {item.service.deliverables.slice(0, 4).map((deliverable) => (
              <li key={deliverable} className="flex min-h-36 gap-4 p-6 sm:p-7">
                <span className="mt-0.5 flex h-6 w-6 flex-none items-center justify-center border border-border text-text-accent">
                  <Check className="h-3.5 w-3.5" strokeWidth={1.5} />
                </span>
                <span className="font-display text-base font-medium leading-snug text-text">
                  {deliverable}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </SectionShell>

      <SectionShell ground="alt" rhythm="standard">
        <ContentLayout rail={rail} variant="commercial">{children}</ContentLayout>
      </SectionShell>

      {(item.faq.length > 0 || item.sources.length > 0) && (
        <SectionShell ground="light" rhythm="standard">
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
