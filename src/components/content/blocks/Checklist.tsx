import * as React from "react";
import { Check } from "lucide-react";

export interface ChecklistProps {
  title?: string;
  items: string[];
}

export function Checklist({ title, items }: ChecklistProps) {
  if (items.length === 0) return null;

  return (
    <section className="my-8">
      {title && (
        <h3 className="mb-5 font-display text-[length:var(--step-h4)] font-medium leading-snug tracking-snug text-text">
          {title}
        </h3>
      )}
      <ul className="content-ruled-list">
        {items.map((item) => (
          <li key={item} className="flex gap-4 px-5 py-4 text-text-secondary">
            <span className="mt-0.5 flex h-5 w-5 flex-none items-center justify-center border border-border text-text-accent">
              <Check className="h-3 w-3" strokeWidth={1.5} />
            </span>
            <span className="leading-relaxed text-sm">{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
