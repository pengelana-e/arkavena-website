import * as React from "react";
import { Check } from "lucide-react";
import {
  ContentHeroSection,
  ContentLayout,
  FactList,
} from "@/components/content/content-shell";
import { SourceNote } from "@/components/content/blocks/SourceNote";
import { RelatedContent } from "@/components/content/blocks/RelatedContent";
import { ContentCTA } from "@/components/content/blocks/CTA";
import { SectionShell } from "@/components/ds/layout/SectionShell";
import type { ContentItem, ProjectItem } from "@/schemas/content-types";

const STATUS_LABELS: Record<string, string> = {
  planned: "Direncanakan",
  ongoing: "Berjalan",
  completed: "Selesai",
  maintained: "Dalam perawatan",
};

const BUDGET_LABELS: Record<string, string> = {
  confidential: "Tidak dipublikasikan",
  range: "Rentang nilai",
  exact: "Nilai pasti",
};

export function ProjectTemplate({
  item,
  related,
  children,
}: {
  item: ProjectItem;
  related: ContentItem[];
  children: React.ReactNode;
}) {
  const rail = (
    <>
      <FactList
        title="Data proyek"
        entries={[
          { label: "Proyek", value: item.project.disclosureName },
          { label: "Lokasi", value: item.project.location },
          { label: "Tahun", value: item.project.year },
          { label: "Status", value: STATUS_LABELS[item.project.status] },
          {
            label: "Luas",
            value: item.project.areaM2 ? `${item.project.areaM2} m²` : null,
          },
          {
            label: "Nilai kontrak",
            value: BUDGET_LABELS[item.project.budgetDisclosure],
          },
        ]}
      />
      {item.project.outcomes.length > 0 && (
        <section>
          <p className="arka-label mb-5">Hasil yang terukur</p>
          <ul className="content-ruled-list">
            {item.project.outcomes.map((outcome) => (
              <li key={outcome} className="flex gap-4 px-5 py-4 text-sm leading-relaxed text-text-secondary">
                <Check className="mt-0.5 h-4 w-4 flex-none text-text-accent" strokeWidth={1.5} />
                <span>{outcome}</span>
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
        <ContentLayout rail={rail} variant="proof">{children}</ContentLayout>
      </SectionShell>

      {item.sources.length > 0 && (
        <SectionShell ground="alt" rhythm="tight" width="text">
          <SourceNote sources={item.sources} />
        </SectionShell>
      )}

      <SectionShell ground="deep" rhythm="tight" seam width="text">
        <ContentCTA item={item} />
      </SectionShell>

      <SectionShell ground="light" rhythm="standard" seam>
        <RelatedContent items={related} title="Layanan yang dipakai di proyek ini" />
      </SectionShell>
    </div>
  );
}
