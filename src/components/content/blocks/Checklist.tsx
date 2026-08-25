import * as React from "react";

export interface ChecklistProps {
  title?: string;
  items: string[];
}

export function Checklist({ title, items }: ChecklistProps) {
  if (items.length === 0) return null;

  return (
    <section className="my-6 rounded-lg border border-border bg-white p-6">
      {title && (
        <h3 className="mb-4 font-display text-lg font-semibold text-text">
          {title}
        </h3>
      )}
      <ul className="space-y-3">
        {items.map((item) => (
          <li key={item} className="flex gap-3 text-text-secondary">
            <span
              aria-hidden="true"
              className="mt-1 inline-block h-4 w-4 shrink-0 rounded-sm border-2 border-accent"
            />
            <span className="leading-relaxed">{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}


