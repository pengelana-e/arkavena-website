import * as React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { ImageSlot } from "@/components/ds/media/ImageSlot";
import { SectionShell } from "@/components/ds/layout/SectionShell";
import { ActionLink } from "@/components/content/blocks/CTA";
import { conversionSystem } from "@/config/conversion";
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

type HeroRecord = { label: string; value: React.ReactNode };
type HeroPresentation = { src: string; alt: string };

const PROJECT_STATUS: Record<string, string> = {
  planned: "Direncanakan",
  ongoing: "Berjalan",
  completed: "Selesai",
  maintained: "Dalam perawatan",
};

function heroPresentation(item: ContentItem): HeroPresentation {
  if (!item.hero.image.includes("/images/placeholders/")) {
    return { src: item.hero.image, alt: item.hero.imageAlt };
  }

  const context = `${item.title} ${item.hero.eyebrow}`.toLowerCase();
  if (/(gudang|pabrik|industri)/.test(context)) {
    return {
      src: "/images/hero_facility_industri_v4.jpg",
      alt: "Konteks bangunan industri untuk pembahasan perencanaan dan pengendalian pekerjaan",
    };
  }
  if (/sekolah/.test(context)) {
    return {
      src: "/images/school_facility_v5.jpg",
      alt: "Konteks fasilitas pendidikan untuk pembahasan kebutuhan bangunan sekolah",
    };
  }
  return {
    src: "/images/commercial_building_v5.jpg",
    alt: "Konteks bangunan komersial untuk pembahasan perencanaan dan pengendalian proyek",
  };
}

function heroRecords(item: ContentItem): HeroRecord[] {
  switch (item.type) {
    case "service":
      return [
        { label: "Layanan", value: item.service.serviceType },
        { label: "Untuk", value: item.service.audience[0] },
        { label: "Area", value: item.service.areaServed[0] },
      ];
    case "guide":
      return [
        { label: "Jenis dokumen", value: item.article.articleType === "pillar" ? "Panduan utama" : "Panduan" },
        { label: "Waktu baca", value: `${item.readingMinutes} menit` },
        { label: "Diperbarui", value: item.updatedAt },
      ];
    case "sector":
      return [
        { label: "Jenis bangunan", value: item.sector.buildingType },
        { label: "Kebutuhan utama", value: item.sector.primaryUseCases[0] },
        { label: "Fokus awal", value: item.sector.commonRisks[0] },
      ];
    case "location":
      return [
        { label: "Area", value: item.location.areaServedLabel },
        { label: "Provinsi", value: item.location.province },
        {
          label: "Status informasi",
          value: item.location.localFactsVerified ? "Fakta lokal terverifikasi" : "Menunggu verifikasi",
        },
      ];
    case "project":
      return [
        { label: "Lokasi", value: item.project.location },
        { label: "Tahun", value: item.project.year },
        { label: "Status", value: PROJECT_STATUS[item.project.status] ?? item.project.status },
      ];
    default:
      return [
        { label: "Dokumen", value: item.hero.eyebrow },
        { label: "Diperbarui", value: item.updatedAt },
      ];
  }
}

function ContentHeroActions({ item }: { item: ContentItem }) {
  if (!(["service", "sector", "location"] as ContentItem["type"][]).includes(item.type)) {
    return null;
  }

  return (
    <div className="arka-cta-row content-hero-actions">
      <ActionLink
        link={conversionSystem.consultation}
      />
      <ActionLink
        inverse
        link={conversionSystem.process}
      />
    </div>
  );
}

/**
 * Shared content hero with meaningful family-specific records. Commercial
 * pages surface a next action; guides retain editorial metadata; project data
 * is presented as a record rather than decorative numbering.
 */
export function ContentHero({ item }: { item: ContentItem }) {
  const editorial = item.type === "guide";
  const records = heroRecords(item).filter((record) => record.value);
  const hero = heroPresentation(item);

  return (
    <header className={editorial ? "content-hero content-hero--editorial" : "content-hero"}>
      <div className="content-hero-grid">
        <div className="content-hero-copy">
          <span className="arka-label text-[var(--gold-400)]">
            {item.hero.eyebrow}
          </span>
          <h1 className="content-hero-title">
            {item.hero.heading}
          </h1>
          <p className="content-hero-lede">
            {item.hero.summary}
          </p>
          <ContentHeroActions item={item} />
        </div>
        <figure className="content-hero-media">
          <ImageSlot
            name={`${item.type.toUpperCase()}_HERO_IMAGE`}
            src={hero.src}
            alt={hero.alt}
            ratio={editorial ? "3:2" : "4:3"}
            ratioMobile="3:2"
            chrome="none"
            overlay="soft"
            tone="dark"
            intent={undefined}
          >
            {null}
          </ImageSlot>
          <figcaption className="content-image-caption">
            <span>{hero.alt}</span>
          </figcaption>
        </figure>
      </div>
      <dl
        className="content-hero-records"
        aria-label="Ringkasan halaman"
        style={{ gridTemplateColumns: `repeat(${Math.min(records.length, 3)}, minmax(0, 1fr))` }}
      >
        {records.map((record) => (
          <div key={record.label}>
            <dt>{record.label}</dt>
            <dd>{record.value}</dd>
          </div>
        ))}
      </dl>
    </header>
  );
}

export function ContentHeroSection({ item }: { item: ContentItem }) {
  return (
    <SectionShell
      ground="dark"
      rhythm="open"
      grid={item.type !== "guide"}
      innerStyle={{ paddingTop: "calc(var(--rhythm-section-tight) + 72px)" }}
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
  variant = "default",
}: {
  rail?: React.ReactNode;
  children: React.ReactNode;
  variant?: "default" | "commercial" | "guide" | "proof";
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
      <article className={`mdx-body mdx-body--${variant}`}>{children}</article>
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
