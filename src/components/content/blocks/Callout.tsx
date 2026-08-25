import * as React from "react";
import { Callout as DSCallout } from "@/components/ds/status/Callout";

export type CalloutTone = "info" | "warning" | "risk" | "success";

const TONES: Record<CalloutTone, { status: "info" | "hold" | "risk" | "ok"; label: string }> = {
  info: { status: "info", label: "Catatan" },
  warning: { status: "hold", label: "Perhatian" },
  risk: { status: "risk", label: "Risiko" },
  success: { status: "ok", label: "Rekomendasi" },
};

export interface CalloutProps {
  tone?: CalloutTone;
  title?: string;
  children: React.ReactNode;
}

export function Callout({ tone = "info", title, children }: CalloutProps) {
  const preset = TONES[tone];
  
  return (
    <div className="my-8">
      <DSCallout status={preset.status} title={title ?? preset.label}>
        {children}
      </DSCallout>
    </div>
  );
}
