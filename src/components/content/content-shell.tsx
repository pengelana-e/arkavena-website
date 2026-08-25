// @ts-nocheck
import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronRight } from "lucide-react";
import type { BreadcrumbEntry, ContentItem } from "@/schemas/content-types";

export function ContentBreadcrumbs({ trail }: { trail: BreadcrumbEntry[] }) {
  if (trail.length === 0) return null;

  return (
    <nav aria-label="Breadcrumb" className="mb-8">
      <ol className="flex flex-wrap items-center gap-2 text-sm text-text-secondary">
        {trail.map((entry, index) => {
          const isLast = index === trail.length - 1;
          return (
            <React.Fragment key={entry.path}>
              {index > 0 && (
                <li aria-hidden="true">
                  <ChevronRight className="h-4 w-4" />
                </li>
              )}
              <li>
                {isLast ? (
                  <span className="font-medium text-text" aria-current="page">
                    {entry.name}
                  </span>
                ) : (
                  <Link href={entry.path} className="transition-colors hover:text-accent">
                    {entry.name}
                  </Link>
                )}
              </li>
            </React.Fragment>
          );
        })}
      </ol>
    </nav>
  );
}

export function DraftBadge({ item }: { item: ContentItem }) {
  if (item.status === "published") return null;

  return (
    <p className="mb-6 inline-flex items-center gap-2 rounded bg-signal-risk/10 px-4 py-1.5 font-mono text-xs font-bold uppercase tracking-wider text-signal-risk">
      Draft Preview · status {item.status} · noindex
    </p>
  );
}

import { SectionIntro } from '@/components/ds/layout/SectionIntro';
import { ImageSlot } from '@/components/ds/media/ImageSlot';

export function ContentHero({ item }: { item: ContentItem }) {
  return (
    <header className="mb-12">
      <SectionIntro 
        eyebrow={item.hero.eyebrow}
        title={item.hero.heading}
        lede={item.hero.summary}
        size="h1"
      />
      <div className="mt-10 rounded-lg overflow-hidden">
        <ImageSlot
          name="HERO_PROJECT_IMAGE"
          src={item.hero.image}
          alt={item.hero.imageAlt}
          ratio="16:9"
          ratioMobile="4:3"
          chrome="none"
          overlay="soft"
        />
      </div>
    </header>
  );
}

export function FactList({
  title,
  entries,
}: {
  title: string;
  entries: { label: string; value: React.ReactNode }[];
}) {
  const visible = entries.filter((entry) => entry.value);
  if (visible.length === 0) return null;

  return (
    <section className="my-10 rounded-lg border border-border bg-surface p-8">
      <h2 className="mb-6 font-display text-xl font-bold text-text">
        {title}
      </h2>
      <dl className="grid gap-6 sm:grid-cols-2">
        {visible.map((entry) => (
          <div key={entry.label}>
            <dt className="text-2xs font-bold font-mono uppercase tracking-label text-text-secondary">
              {entry.label}
            </dt>
            <dd className="mt-2 text-text font-medium">{entry.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export function TagList({ items, label }: { items: readonly string[]; label: string }) {
  if (items.length === 0) return null;
  return (
    <div>
      <p className="text-2xs font-bold font-mono uppercase tracking-label text-text-secondary">{label}</p>
      <ul className="mt-3 flex flex-wrap gap-2">
        {items.map((entry) => (
          <li
            key={entry}
            className="rounded-md border border-border bg-surface px-4 py-1.5 text-sm font-medium text-text-secondary"
          >
            {entry}
          </li>
        ))}
      </ul>
    </div>
  );
}
