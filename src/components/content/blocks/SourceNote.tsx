import * as React from "react";

export interface SourceEntry {
  label: string;
  url: string;
  publisher?: string | null;
  accessedAt?: string | null;
}

export interface SourceNoteProps {
  title?: string;
  sources: SourceEntry[];
}

/**
 * Any external factual claim needs a source or explicit owner verification
 * (ARCHITECTURE.md §19, rule 14).
 */
export function SourceNote({ title = "Sumber", sources }: SourceNoteProps) {
  if (sources.length === 0) return null;

  return (
    <section className="my-8 border-t border-border pt-6">
      <h3 className="mb-5 font-mono text-3xs font-medium uppercase tracking-label text-text-muted">
        {title}
      </h3>
      <ol className="content-ruled-list list-none text-sm text-text-secondary">
        {sources.map((source) => (
          <li key={source.url} className="px-5 py-4 leading-relaxed">
            <a
              href={source.url}
              rel="nofollow noopener noreferrer"
              target="_blank"
              className="font-medium text-text underline underline-offset-4 hover:text-accent"
            >
              {source.label}
            </a>
            {source.publisher && <span className="text-text-secondary"> — {source.publisher}</span>}
            {source.accessedAt && (
              <span className="text-text-secondary"> (diakses {source.accessedAt})</span>
            )}
          </li>
        ))}
      </ol>
    </section>
  );
}


