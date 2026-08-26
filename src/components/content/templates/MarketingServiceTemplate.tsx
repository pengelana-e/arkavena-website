import Link from "next/link";
import { Check } from "lucide-react";
import { SectionShell } from "@/components/ds/layout/SectionShell";
import { SectionIntro } from "@/components/ds/layout/SectionIntro";
import { ImageSlot } from "@/components/ds/media/ImageSlot";
import { FeatureItem } from "@/components/ds/surfaces/FeatureItem";
import { RuledGrid } from "@/components/ds/surfaces/RuledGrid";
import { StatBlock } from "@/components/ds/surfaces/StatBlock";
import { ActionLink } from "@/components/content/blocks/CTA";
import { conversionSystem } from "@/config/conversion";
import { siteConfig } from "@/config/site";
import { buildWhatsAppUrl, GENERIC_WHATSAPP_PREFILL } from "@/lib/contact/whatsapp";

export interface MarketingServiceItem {
  title: string;
  description: string;
  icon?: string;
}

export interface MarketingServiceTemplateProps {
  category: string;
  categoryHref: string;
  eyebrow: string;
  heading: string;
  summary: string;
  image: string;
  imageAlt: string;
  scope: MarketingServiceItem[];
  differenceTitle: string;
  differences: MarketingServiceItem[];
  ctaTitle: string;
  ctaBody: string;
  ctaLabel: string;
}

export function MarketingServiceTemplate({
  category,
  categoryHref,
  eyebrow,
  heading,
  summary,
  image,
  imageAlt,
  scope,
  differenceTitle,
  differences,
  ctaTitle,
  ctaBody,
}: MarketingServiceTemplateProps) {
  const whatsAppUrl = buildWhatsAppUrl({
    number: siteConfig.whatsApp,
    message: GENERIC_WHATSAPP_PREFILL,
  });

  return (
    <div className="bg-bg">
      <SectionShell
        ground="dark"
        rhythm="open"
        grid
        innerStyle={{ paddingTop: "calc(var(--rhythm-section-open) + 72px)" }}
      >
        <div className="content-hero-grid">
          <div className="content-hero-copy">
            <div className="flex flex-wrap items-center gap-2 font-mono text-2xs tracking-meta text-text-inverse-secondary">
              <Link href={categoryHref} className="border-0 text-inherit hover:text-[var(--gold-400)]">
                {category}
              </Link>
              <span aria-hidden="true">/</span>
              <span>{eyebrow}</span>
            </div>
            <h1 className="mt-7 max-w-[var(--measure-title)] font-display text-[length:var(--step-h1)] font-semibold leading-tight tracking-tight text-text-inverse">
              {heading}
            </h1>
            <p className="mt-7 max-w-[var(--measure-lede)] text-[length:var(--step-lede)] leading-normal text-text-inverse-secondary">
              {summary}
            </p>
            <div className="mt-9">
              <ActionLink link={conversionSystem.consultation} />
            </div>
          </div>
          <div className="content-hero-media">
            <ImageSlot
              name="SERVICE_PROJECT_IMAGE"
              src={image}
              alt={imageAlt}
              ratio="4:3"
              ratioMobile="4:3"
              overlay="soft"
              chrome="none"
              intent={undefined}
            >
              {null}
            </ImageSlot>
          </div>
        </div>
      </SectionShell>

      <SectionShell ground="deep" rhythm="tight">
        <div className="grid grid-cols-2 gap-[var(--rhythm-stack)] md:grid-cols-4">
          <StatBlock figure="ScopeLock" caption="Ruang lingkup dikunci" style={{}} />
          <StatBlock figure="Change Order" caption="Perubahan disetujui" style={{}} />
          <StatBlock figure="ProjectView" caption="Progres tercatat" style={{}} />
          <StatBlock figure="Surabaya+" caption="Sidoarjo & Gresik" style={{}} />
        </div>
      </SectionShell>

      <SectionShell ground="light" rhythm="open" seam>
        <div className="content-editorial-grid">
          <SectionIntro
            eyebrow="RUANG LINGKUP"
            title="Ruang lingkup pekerjaan"
            lede="Setiap bagian pekerjaan dirinci dan disepakati sebagai satu sistem sebelum pelaksanaan dimulai."
          />
          <RuledGrid columns={2} minCell={260} padding="var(--space-8)">
            {scope.map((item) => (
              <FeatureItem
                key={item.title}
                icon={item.icon ?? "ruler"}
                title={item.title}
                body={item.description}
                style={{}}
              />
            ))}
          </RuledGrid>
        </div>
      </SectionShell>

      <SectionShell ground="alt" rhythm="standard">
        <div className="content-editorial-grid">
          <SectionIntro
            eyebrow="PENGENDALIAN"
            title={differenceTitle}
            lede="Perbedaannya terletak pada cara keputusan, risiko, dan hasil pemeriksaan dicatat selama pekerjaan berlangsung."
          />
          <div className="content-ruled-list bg-surface">
            {differences.map((item) => (
              <div key={item.title} className="flex gap-5 p-7">
                <span className="flex h-9 w-9 flex-none items-center justify-center border border-border text-text-accent">
                  <Check className="h-4 w-4" strokeWidth={1.5} />
                </span>
                <div>
                  <h3 className="font-display text-[length:var(--step-h4)] font-medium leading-snug tracking-snug text-text">
                    {item.title}
                  </h3>
                  <p className="mt-3 max-w-[var(--measure-card)] text-sm leading-relaxed text-text-secondary">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </SectionShell>

      <SectionShell ground="dark" rhythm="open" seam grid width="text" innerStyle={{ textAlign: "center" }}>
        <SectionIntro
          align="center"
          eyebrow="DISKUSI PROYEK"
          title={ctaTitle}
          lede={ctaBody}
        />
        <p className="mx-auto mt-8 max-w-[var(--measure-body)] border-t border-border-inverse pt-6 text-sm text-text-inverse-secondary">
          Setiap perubahan pekerjaan dibahas, dicatat, dan disetujui tertulis sebelum dikerjakan — sehingga biaya akhir tidak menjadi kejutan di akhir proyek.
        </p>
        <div className="arka-cta-row mt-9 flex flex-wrap justify-center gap-4">
          <ActionLink link={conversionSystem.consultation} />
          {whatsAppUrl && (
            <ActionLink
              inverse
              link={{ label: conversionSystem.whatsapp.label, href: whatsAppUrl, external: true }}
            />
          )}
        </div>
      </SectionShell>
    </div>
  );
}
