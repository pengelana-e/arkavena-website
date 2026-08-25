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
    <section className="my-8 rounded-lg border border-border bg-bg p-5">
      <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-text-secondary">
        {title}
      </h3>
      <ol className="space-y-2 text-sm text-text-secondary">
        {sources.map((source) => (
          <li key={source.url}>
            <a
              href={source.url}
              rel="nofollow noopener noreferrer"
              target="_blank"
              className="font-medium text-text underline underline-offset-2 hover:text-accent"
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


