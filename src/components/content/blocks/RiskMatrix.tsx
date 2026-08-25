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
        "inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize",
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
      <div className="overflow-x-auto rounded-lg border border-border bg-surface">
        <table className="w-full min-w-[600px] border-collapse text-left text-sm">
          {caption && <caption className="sr-only">{caption}</caption>}
          <thead className="bg-inverse text-text-inverse">
            <tr>
              <th scope="col" className="px-4 py-3 font-semibold">Risiko</th>
              <th scope="col" className="px-4 py-3 font-semibold">Kemungkinan</th>
              <th scope="col" className="px-4 py-3 font-semibold">Dampak</th>
              <th scope="col" className="px-4 py-3 font-semibold">Pengendalian</th>
            </tr>
          </thead>
          <tbody>
            {entries.map((entry) => (
              <tr key={entry.risk} className="border-t border-border text-text-secondary">
                <th scope="row" className="px-4 py-3 font-medium text-text">
                  {entry.risk}
                </th>
                <td className="px-4 py-3">
                  <LevelTag level={entry.likelihood} />
                </td>
                <td className="px-4 py-3">
                  <LevelTag level={entry.impact} />
                </td>
                <td className="px-4 py-3 leading-relaxed">{entry.mitigation}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {caption && (
        <figcaption className="mt-2 text-sm text-text-secondary">{caption}</figcaption>
      )}
    </figure>
  );
}



