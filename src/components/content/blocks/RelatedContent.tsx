import * as React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { collectionForType } from "@/config/collections";
import { byId } from "@/lib/content/queries";
import { compactContentRecord } from "@/lib/content/presentation";
import type { ContentItem } from "@/schemas/content-types";

export interface RelatedContentProps {
  title?: string;
  items?: ContentItem[];
  ids?: string[];
}

export function RelatedContent({
  title = "Konten terkait",
  items,
  ids,
}: RelatedContentProps) {
  const resolved =
    items ??
    (ids ?? [])
      .map((id) => byId(id))
      .filter((item): item is ContentItem => Boolean(item) && item!.isIndexable);

  if (resolved.length === 0) return null;

  return (
    <nav aria-label={title}>
      <div className="content-editorial-grid mb-[var(--rhythm-block)]">
        <div>
          <span className="arka-label">LANJUTKAN MEMBACA</span>
          <h2 className="mt-6 max-w-[var(--measure-title)] font-display text-[length:var(--step-h2)] font-semibold leading-tight tracking-tight text-text">
            {title}
          </h2>
        </div>
        <p className="arka-lede">
          Halaman berikut terhubung melalui layanan, sektor, wilayah, atau keputusan proyek yang sama.
        </p>
      </div>
      <ul className="content-index-grid list-none p-0">
        {resolved.map((item) => (
          <li key={item.id}>
            <Link
              href={item.route}
              className="group flex h-full min-h-52 flex-col border-0 p-7 text-inherit no-underline transition-colors hover:bg-surface-alt sm:p-9"
            >
              <span className="flex justify-between gap-5 font-mono text-3xs uppercase tracking-label text-text-accent">
                <span>{collectionForType(item.type).label}</span>
                <span className="text-text-muted">{compactContentRecord(item)}</span>
              </span>
              <span className="mt-6 block max-w-[var(--measure-card)] font-display text-[length:var(--step-h4)] font-semibold leading-snug tracking-snug text-text">
                {item.title}
              </span>
              <span className="mt-3 block max-w-[var(--measure-card)] text-sm leading-relaxed text-text-secondary">
                {item.excerpt}
              </span>
            <span className="mt-auto pt-7 text-text-accent" aria-hidden="true">
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
