import * as React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { collectionForType } from "@/config/collections";
import { compactContentRecord } from "@/lib/content/presentation";
import type { ContentItem } from "@/schemas/content-types";

export interface ChildContentGridProps {
  title: string;
  items: ContentItem[];
}

export function ChildContentGrid({ title, items }: ChildContentGridProps) {
  if (items.length === 0) return null;

  return (
    <section>
      <div className="content-editorial-grid mb-[var(--rhythm-block)]">
        <div>
          <span className="arka-label">REGISTER</span>
          <h2 className="mt-6 max-w-[var(--measure-title)] font-display text-[length:var(--step-h2)] font-semibold leading-tight tracking-tight text-text">
            {title}
          </h2>
        </div>
        <p className="arka-lede pt-1">
          Pilih halaman berdasarkan kebutuhan, jenis bangunan, wilayah, atau keputusan yang sedang Anda pertimbangkan.
        </p>
      </div>
      <ul className="content-index-grid list-none p-0">
        {items.map((item) => (
          <li key={item.id}>
            <Link
              href={item.route}
              className="group flex h-full min-h-56 flex-col border-0 p-7 text-inherit no-underline transition-colors hover:bg-surface-alt sm:p-9"
            >
              <span className="flex items-center justify-between gap-5 font-mono text-3xs uppercase tracking-label text-text-accent">
                <span>{collectionForType(item.type).label}</span>
                <span className="text-text-muted">{compactContentRecord(item)}</span>
              </span>
              <span className="mt-7 block max-w-[var(--measure-card)] font-display text-[length:var(--step-h4)] font-semibold leading-snug tracking-snug text-text">
                {item.title}
              </span>
              <span className="mt-4 block max-w-[var(--measure-card)] text-sm leading-relaxed text-text-secondary">
                {item.excerpt}
              </span>
              <span className="mt-auto flex items-center gap-2 pt-7 font-display text-sm font-medium text-text">
                Buka halaman
                <ArrowRight className="h-4 w-4 text-text-accent" strokeWidth={1.5} />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
