import * as React from "react";
import { Check } from "lucide-react";

export interface ChecklistProps {
  title?: string;
  items: string[];
}

export function Checklist({ title, items }: ChecklistProps) {
  if (items.length === 0) return null;

  return (
    <section className="my-8 rounded-sm bg-surface p-6 border border-border">
      {title && (
        <h3 className="mb-5 font-display text-lg font-semibold text-text">
          {title}
        </h3>
      )}
      <ul className="space-y-4">
        {items.map((item) => (
          <li key={item} className="flex gap-4 text-text-secondary">
            <span className="flex-none mt-0.5 flex h-5 w-5 items-center justify-center rounded-sm bg-accent/10 text-accent">
              <Check className="h-3 w-3" strokeWidth={3} />
            </span>
            <span className="leading-relaxed text-sm">{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
