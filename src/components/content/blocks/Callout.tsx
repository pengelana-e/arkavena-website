import * as React from "react";
import { cn } from "@/lib/utils";

export type CalloutTone = "info" | "warning" | "risk" | "success";

const TONES: Record<CalloutTone, { wrapper: string; label: string }> = {
  info: { wrapper: "border-inverse/20 bg-inverse/5", label: "Catatan" },
  warning: { wrapper: "border-[var(--signal-hold)]/30 bg-[var(--signal-hold)]/8", label: "Perhatian" },
  risk: { wrapper: "border-[var(--signal-risk)]/30 bg-[var(--signal-risk)]/8", label: "Risiko" },
  success: { wrapper: "border-[var(--signal-ok)]/30 bg-[var(--signal-ok)]/8", label: "Rekomendasi" },
};

export interface CalloutProps {
  tone?: CalloutTone;
  title?: string;
  children: React.ReactNode;
}

export function Callout({ tone = "info", title, children }: CalloutProps) {
  const preset = TONES[tone];

  return (
    <aside
      className={cn(
        "my-6 rounded-lg border-l-4 px-5 py-4 text-text-secondary",
        preset.wrapper
      )}
    >
      <p className="mb-1 text-xs font-bold uppercase tracking-wider text-text-secondary">
        {title ?? preset.label}
      </p>
      <div className="space-y-2 text-base leading-relaxed">{children}</div>
    </aside>
  );
}


