import * as React from "react";
import {
  ContentBreadcrumbs,
  ContentHero,
  DraftBadge,
  FactList,
} from "@/components/content/content-shell";
import { SourceNote } from "@/components/content/blocks/SourceNote";
import { RelatedContent } from "@/components/content/blocks/RelatedContent";
import { ContentCTA } from "@/components/content/blocks/CTA";
import type { ContentItem, ProjectItem } from "@/schemas/content-types";
import { SectionShell } from "@/components/ds/layout/SectionShell";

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
  return (
    <main className="bg-bg">
      <SectionShell width="text" rhythm="standard" style={{ paddingTop: 'clamp(100px, 12vw, 120px)' }}>
        <DraftBadge item={item} />
        <ContentBreadcrumbs trail={item.breadcrumb} />
        <ContentHero item={item} />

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
          <section className="my-10">
            <h2 className="mb-6 font-display text-2xl font-bold text-text">
              Hasil yang terukur
            </h2>
            <ul className="space-y-4">
              {item.project.outcomes.map((outcome) => (
                <li key={outcome} className="flex gap-4 text-text-secondary">
                  <span
                    aria-hidden="true"
                    className="mt-2 flex-none h-1.5 w-1.5 rounded-full bg-accent"
                  />
                  <span className="leading-relaxed">{outcome}</span>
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
        <SourceNote sources={item.sources} />
      </SectionShell>

      <SectionShell width="full" ground="alt">
        <div className="max-w-[var(--container-text)] mx-auto">
          <ContentCTA item={item} />
        </div>
      </SectionShell>

      <SectionShell width="text" rhythm="standard" seam>
        <RelatedContent items={related} title="Layanan yang dipakai di proyek ini" />
      </SectionShell>
    </main>
  );
}

