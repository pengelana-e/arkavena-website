// @ts-nocheck
import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import type { BreadcrumbEntry, ContentItem } from "@/schemas/content-types";

/**
 * Breadcrumb trail for content routes. Deliberately emits no JSON-LD — the
 * BreadcrumbList node is part of the page graph built by schema-builders.
 */
export function ContentBreadcrumbs({ trail }: { trail: BreadcrumbEntry[] }) {
  // Homepage has no breadcrumb (ARCHITECTURE.md Batch 01 §14).
  if (trail.length === 0) return null;

  return (
    <nav aria-label="Breadcrumb" className="mb-6">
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

/**
 * Marker so unpublished content can never be mistaken for a live, verified
 * page. Batch 05 defect fix: this used to hide itself on production
 * deployments (`VERCEL_ENV === "production"`), on the assumption that draft
 * content would only ever be reached through a Vercel Preview URL. That
 * assumption breaks once a batch merges review-status pages to `main` and
 * deploys them to production directly-accessible-but-noindex (as opposed to
 * indexed/published) — the badge must render in every environment whenever
 * the page is not published, so a draft is never visually indistinguishable
 * from an approved page.
 */
export function DraftBadge({ item }: { item: ContentItem }) {
  if (item.status === "published") return null;

  return (
    <p className="mb-6 inline-flex items-center gap-2 rounded-tag bg-[var(--signal-risk-soft)] px-4 py-1.5 font-mono text-3xs font-bold uppercase tracking-label text-[var(--signal-risk)]">
      Draft Preview · status {item.status} · noindex
    </p>
  );
}

import { SectionIntro } from '@/components/ds/layout/SectionIntro';
import { ImageSlot } from '@/components/ds/media/ImageSlot';

export function ContentHero({ item }: { item: ContentItem }) {
  return (
    <header className="mb-10">
      <SectionIntro 
        eyebrow={item.hero.eyebrow}
        title={item.hero.heading}
        lede={item.hero.summary}
        size="h1"
      />
      <div className="mt-8 rounded-md overflow-hidden">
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

/** Key/value strip used by templates to surface collection-specific facts. */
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
    <section className="my-8 rounded-sm border border-border bg-surface p-6">
      <h2 className="mb-4 font-display text-lg font-semibold text-text">
        {title}
      </h2>
      <dl className="grid gap-4 sm:grid-cols-2">
        {visible.map((entry) => (
          <div key={entry.label}>
            <dt className="text-3xs font-bold font-mono uppercase tracking-label text-text-secondary">
              {entry.label}
            </dt>
            <dd className="mt-1 text-text">{entry.value}</dd>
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
      <p className="text-3xs font-bold font-mono uppercase tracking-label text-text-secondary">{label}</p>
      <ul className="mt-2 flex flex-wrap gap-2">
        {items.map((entry) => (
          <li
            key={entry}
            className="rounded-tag border border-border bg-surface px-3 py-1 text-sm text-text-secondary"
          >
            {entry}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ContentLayout({ children }: { children: React.ReactNode }) {
  return (
    // pt-24/lg:pt-28 clears the fixed header (~64-72px tall depending on
    // breakpoint) with margin to spare — without this, the header overlapped
    // the breadcrumb and hero on every content page (audit finding C5).
    <Container className="pt-24 pb-12 lg:pt-28 lg:pb-16">
      <article className="mx-auto w-full max-w-3xl">{children}</article>
    </Container>
  );
}


