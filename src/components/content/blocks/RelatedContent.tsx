import * as React from "react";
import Link from "next/link";
import { collectionForType } from "@/config/collections";
import { byId } from "@/lib/content/queries";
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
    <nav aria-label={title} className="my-12">
      <h2 className="mb-6 font-display text-2xl font-bold text-text">
        {title}
      </h2>
      <ul className="grid gap-6 sm:grid-cols-2">
        {resolved.map((item) => (
          <li key={item.id}>
            <Link
              href={item.route}
              className="block h-full border border-border bg-surface p-6 transition-colors hover:border-accent group"
            >
              <span className="text-2xs font-mono uppercase tracking-label text-accent font-bold">
                {collectionForType(item.type).label}
              </span>
              <span className="mt-3 block font-display text-lg font-bold text-text group-hover:text-accent transition-colors">
                {item.title}
              </span>
              <span className="mt-2 block text-sm leading-relaxed text-text-secondary line-clamp-3">
                {item.excerpt}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
