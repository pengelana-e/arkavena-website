import type { ReactNode } from "react";
import { SectionShell } from "@/components/ds/layout/SectionShell";

export function LegalPageTemplate({
  title,
  summary,
  updatedAt,
  children,
}: {
  title: string;
  summary: string;
  updatedAt: string;
  children: ReactNode;
}) {
  return (
    <div className="bg-bg">
      <SectionShell
        ground="dark"
        rhythm="open"
        grid
        innerStyle={{ paddingTop: "calc(var(--rhythm-section-open) + 72px)" }}
      >
        <div className="content-editorial-grid">
          <div>
            <span className="arka-label text-[var(--gold-400)]">DOKUMEN LEGAL</span>
            <h1 className="mt-7 max-w-[var(--measure-title)] font-display text-[length:var(--step-h1)] font-semibold leading-tight tracking-tight text-text-inverse">
              {title}
            </h1>
          </div>
          <p className="max-w-[var(--measure-lede)] text-[length:var(--step-lede)] leading-normal text-text-inverse-secondary">
            {summary}
          </p>
        </div>
        <dl className="content-hero-records" aria-label="Informasi dokumen" style={{ gridTemplateColumns: "minmax(0, 1fr)" }}>
          <div><dt>Terakhir diperbarui</dt><dd>{updatedAt}</dd></div>
        </dl>
      </SectionShell>

      <SectionShell ground="light" rhythm="open" seam>
        <div className="content-editorial-grid items-start">
          <aside className="content-rail">
            <div className="content-rail-stack">
              <p className="arka-label">TENTANG DOKUMEN</p>
              <p className="border-t border-border pt-5 text-sm leading-relaxed text-text-secondary">
                Dokumen ini menjelaskan ketentuan penggunaan situs dan pengelolaan informasi oleh ARKAVENA.
              </p>
            </div>
          </aside>
          <article className="legal-body">{children}</article>
        </div>
      </SectionShell>
    </div>
  );
}
