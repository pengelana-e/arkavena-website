import * as React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { ImageSlot } from "@/components/ds/media/ImageSlot";
import { SectionShell } from "@/components/ds/layout/SectionShell";
import type { BreadcrumbEntry, ContentItem } from "@/schemas/content-types";

export function ContentBreadcrumbs({
  trail,
  inverse = false,
}: {
  trail: BreadcrumbEntry[];
  inverse?: boolean;
}) {
  if (trail.length === 0) return null;

  return (
    <nav aria-label="Breadcrumb" className="mb-8">
      <ol
        className={`flex flex-wrap items-center gap-2 font-mono text-2xs tracking-meta ${
          inverse ? "text-text-inverse-secondary" : "text-text-muted"
        }`}
      >
        {trail.map((entry, index) => {
          const isLast = index === trail.length - 1;
          return (
            <React.Fragment key={entry.path}>
              {index > 0 && (
                <li aria-hidden="true" className="opacity-60">
                  <ChevronRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                </li>
              )}
              <li>
                {isLast ? (
                  <span
                    className={inverse ? "text-text-inverse" : "text-text"}
                    aria-current="page"
                  >
                    {entry.name}
                  </span>
                ) : (
                  <Link
                    href={entry.path}
                    className="border-0 text-inherit transition-colors hover:text-accent"
                  >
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
    <p className="mb-6 inline-flex border-l-2 border-[var(--signal-risk)] bg-[var(--signal-risk-soft)] px-4 py-2 font-mono text-2xs uppercase tracking-label text-[var(--signal-risk)]">
      Draft preview · status {item.status} · noindex
    </p>
  );
}

/**
 * Shared hero for every MDX-backed route. The 7/5 split keeps real imagery in
 * the page architecture instead of attaching it below a narrow article title.
 */
export function ContentHero({ item }: { item: ContentItem }) {
  return (
    <header className="content-hero-grid">
      <div className="content-hero-copy">
        <span className="arka-label text-[var(--gold-400)]">
          {item.hero.eyebrow}
        </span>
        <h1 className="mt-7 max-w-[var(--measure-title)] font-display text-[length:var(--step-h1)] font-semibold leading-tight tracking-tight text-text-inverse">
          {item.hero.heading}
        </h1>
        <p className="mt-7 max-w-[var(--measure-lede)] text-[length:var(--step-lede)] leading-normal text-text-inverse-secondary">
          {item.hero.summary}
        </p>
        <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 border-t border-border-inverse pt-5 font-mono text-2xs tracking-meta text-text-inverse-muted">
          <span>{item.collection.toUpperCase()}</span>
          <span>{item.readingMinutes} menit baca</span>
          {item.updatedAt && <span>Diperbarui {item.updatedAt}</span>}
        </div>
      </div>
      <div className="content-hero-media">
        <ImageSlot
          name={`${item.type.toUpperCase()}_HERO_IMAGE`}
          src={item.hero.image}
          alt={item.hero.imageAlt}
          ratio="4:3"
          ratioMobile="4:3"
          chrome="none"
          overlay="soft"
          tone="dark"
          intent={undefined}
          children={null}
        />
      </div>
    </header>
  );
}

export function ContentHeroSection({ item }: { item: ContentItem }) {
  return (
    <SectionShell
      ground="dark"
      rhythm="open"
      grid
      innerStyle={{ paddingTop: "calc(var(--rhythm-section-open) + 72px)" }}
    >
      <DraftBadge item={item} />
      <ContentBreadcrumbs trail={item.breadcrumb} inverse />
      <ContentHero item={item} />
    </SectionShell>
  );
}

export function ContentLayout({
  rail,
  children,
}: {
  rail?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="content-editorial-grid">
      <aside className="content-rail" aria-label="Ringkasan halaman">
        <div className="content-rail-stack">
          {rail ?? (
            <p className="arka-meta border-t border-border pt-5 leading-relaxed">
              Konten teknis ARKAVENA · disusun untuk membantu keputusan pemilik proyek.
            </p>
          )}
        </div>
      </aside>
      <article className="mdx-body">{children}</article>
    </div>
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
    <section>
      <p className="arka-label mb-5">{title}</p>
      <dl className="content-ruled-grid">
        {visible.map((entry) => (
          <div key={entry.label}>
            <dt className="font-mono text-3xs uppercase tracking-label text-text-muted">
              {entry.label}
            </dt>
            <dd className="mt-3 font-display text-base font-medium leading-snug text-text">
              {entry.value}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export function TagList({ items, label }: { items: readonly string[]; label: string }) {
  if (items.length === 0) return null;

  return (
    <section>
      <p className="arka-label mb-5">{label}</p>
      <ul className="content-ruled-list">
        {items.map((entry) => (
          <li
            key={entry}
            className="border-l-2 border-l-transparent px-5 py-3.5 text-sm leading-relaxed text-text-secondary"
          >
            {entry}
          </li>
        ))}
      </ul>
    </section>
  );
}
