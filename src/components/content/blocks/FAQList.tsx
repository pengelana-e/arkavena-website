import * as React from "react";
import { FaqAccordion } from "@/components/home/faq-accordion";

export interface FaqEntry {
  question: string;
  answer: string;
}

export interface FAQListProps {
  title?: string;
  items: FaqEntry[];
}

export function FAQList({ title = "Pertanyaan umum", items }: FAQListProps) {
  if (items.length === 0) return null;

  return (
    <section className="my-8">
      <h2 className="mb-7 max-w-[var(--measure-title)] font-display text-[length:var(--step-h3)] font-semibold leading-snug tracking-snug text-text">
        {title}
      </h2>
      <FaqAccordion faqs={items} />
    </section>
  );
}
