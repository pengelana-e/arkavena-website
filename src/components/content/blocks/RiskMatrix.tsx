import * as React from "react";
import { cn } from "@/lib/utils";

export type RiskLevel = "rendah" | "sedang" | "tinggi";

export interface RiskEntry {
  risk: string;
  likelihood: RiskLevel;
  impact: RiskLevel;
  mitigation: string;
}

const LEVEL_STYLES: Record<RiskLevel, string> = {
  rendah: "bg-[var(--signal-ok)]/10 text-[var(--signal-ok)]",
  sedang: "bg-[var(--signal-hold)]/10 text-[var(--signal-hold)]",
  tinggi: "bg-[var(--signal-risk)]/10 text-[var(--signal-risk)]",
};

function LevelTag({ level }: { level: RiskLevel }) {
  return (
    <span
      className={cn(
        "inline-flex rounded-xs px-2.5 py-1 font-mono text-3xs font-medium uppercase tracking-meta",
        LEVEL_STYLES[level]
      )}
    >
      {level}
    </span>
  );
}

export interface RiskMatrixProps {
  caption?: string;
  entries: RiskEntry[];
}

export function RiskMatrix({ caption, entries }: RiskMatrixProps) {
  if (entries.length === 0) return null;

  return (
    <figure className="my-8">
      <div className="overflow-x-auto border border-border bg-surface">
        <table className="w-full min-w-[600px] border-collapse text-left text-sm">
          {caption && <caption className="sr-only">{caption}</caption>}
          <thead className="bg-surface-sunken text-text-muted">
            <tr>
              {['Risiko', 'Kemungkinan', 'Dampak', 'Pengendalian'].map((label) => (
                <th key={label} scope="col" className="px-5 py-3 font-mono text-3xs font-medium uppercase tracking-label">{label}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {entries.map((entry) => (
              <tr key={entry.risk} className="border-t border-border text-text-secondary">
                <th scope="row" className="px-5 py-4 font-medium text-text">
                  {entry.risk}
                </th>
                <td className="px-5 py-4">
                  <LevelTag level={entry.likelihood} />
                </td>
                <td className="px-5 py-4">
                  <LevelTag level={entry.impact} />
                </td>
                <td className="px-5 py-4 leading-relaxed">{entry.mitigation}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {caption && (
        <figcaption className="mt-3 font-mono text-2xs leading-relaxed tracking-meta text-text-muted">{caption}</figcaption>
      )}
    </figure>
  );
}



