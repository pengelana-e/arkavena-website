import Link from "next/link";
import { ArrowRight, Check, MessageCircle } from "lucide-react";
import { SectionShell } from "@/components/ds/layout/SectionShell";
import { ImageSlot } from "@/components/ds/media/ImageSlot";
import { FaqAccordion } from "@/components/home/faq-accordion";
import { siteConfig } from "@/config/site";
import { buildWhatsAppUrl, GENERIC_WHATSAPP_PREFILL } from "@/lib/contact/whatsapp";

interface Item { title: string; description: string }
interface Step extends Item { step: string }
interface Faq { question: string; answer: string }

export interface DivisionHubTemplateProps {
  eyebrow: string; heading: string; summary: string; image: string; imageAlt: string;
  problemTitle: string; problemLead: string[]; problems: Item[];
  philosophyTitle: string; philosophyBody: string[];
  servicesLead: string; services: Item[]; processTitle: string; process: Step[];
  distinctions: string[]; industries?: string[]; costChain?: string[];
  caseStudyTitle: string; caseStudyBody: string; faqs: Faq[];
  ctaTitle: string; ctaBody: string; ctaLabel: string;
}

export function DivisionHubTemplate(props: DivisionHubTemplateProps) {
  const whatsAppUrl = buildWhatsAppUrl({ number: siteConfig.whatsApp, message: GENERIC_WHATSAPP_PREFILL });
  return (
    <div className="bg-bg">
      <SectionShell ground="dark" rhythm="open" grid innerStyle={{ paddingTop: "calc(var(--rhythm-section-open) + 72px)" }}>
        <div className="content-hero-grid">
          <div className="content-hero-copy">
            <span className="font-mono text-2xs font-medium tracking-meta text-text-accent">{props.eyebrow}</span>
            <h1 className="mt-7 max-w-[var(--measure-title)] font-display text-[length:var(--step-h1)] font-semibold leading-tight tracking-tight text-text-inverse">{props.heading}</h1>
            <p className="mt-7 max-w-[var(--measure-lede)] text-[length:var(--step-lede)] leading-normal text-text-inverse-secondary">{props.summary}</p>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <Link href="/assessment" className="inline-flex min-h-[54px] items-center justify-center gap-3 rounded-sm bg-[var(--btn-primary-bg)] px-[30px] py-4 font-display text-lg font-medium text-[var(--btn-primary-fg)] no-underline">Diskusikan proyek Anda <ArrowRight className="h-[18px] w-[18px]" strokeWidth={1.5}/></Link>
              <Link href="#cara-kerja" className="inline-flex min-h-[54px] items-center justify-center rounded-sm border border-[var(--btn-inverse-border)] px-[30px] py-4 font-display text-lg font-medium text-[var(--btn-inverse-fg)] no-underline">Lihat cara kerja</Link>
            </div>
          </div>
          <div className="content-hero-media"><ImageSlot name="DIVISION_HERO" src={props.image} alt={props.imageAlt} ratio="4:3" ratioMobile="4:3" overlay="soft" chrome="none" intent={undefined} children={null}/></div>
        </div>
      </SectionShell>

      <SectionShell ground="deep" rhythm="standard" seam>
        <div className="content-editorial-grid">
          <div><span className="font-mono text-2xs tracking-meta text-text-accent">RISIKO PROYEK</span><h2 className="mt-6 font-display text-[length:var(--step-h2)] font-semibold leading-tight tracking-tight text-text-inverse">{props.problemTitle}</h2><div className="mt-7 space-y-4 text-text-inverse-secondary">{props.problemLead.map((line) => <p key={line}>{line}</p>)}</div></div>
          <div className="content-ruled-grid border-border-inverse md:grid-cols-2">{props.problems.map((item,index) => <article key={item.title} className="border-border-inverse p-7"><span className="font-mono text-3xs tracking-meta text-text-accent">{String(index+1).padStart(2,"0")}</span><h3 className="mt-5 font-display text-[length:var(--step-h4)] font-medium text-text-inverse">{item.title}</h3><p className="mt-3 text-sm leading-relaxed text-text-inverse-secondary">{item.description}</p></article>)}</div>
        </div>
      </SectionShell>

      <SectionShell ground="light" rhythm="open" seam><div className="content-editorial-grid"><div><span className="font-mono text-2xs tracking-meta text-text-accent">PENDEKATAN</span><h2 className="mt-6 font-display text-[length:var(--step-h2)] font-semibold leading-tight tracking-tight text-text">{props.philosophyTitle}</h2></div><div className="space-y-6 text-[length:var(--step-lede)] leading-normal text-text-secondary">{props.philosophyBody.map((line) => <p key={line}>{line}</p>)}</div></div></SectionShell>

      <SectionShell ground="alt" rhythm="standard" seam><div className="content-editorial-grid"><div><span className="font-mono text-2xs tracking-meta text-text-accent">LAYANAN</span><h2 className="mt-6 font-display text-[length:var(--step-h2)] font-semibold leading-tight tracking-tight text-text">{props.servicesLead}</h2></div><div className="content-ruled-list bg-surface">{props.services.map((item) => <article key={item.title} className="p-7"><h3 className="font-display text-[length:var(--step-h4)] font-medium text-text">{item.title}</h3><p className="mt-3 text-sm leading-relaxed text-text-secondary">{item.description}</p></article>)}</div></div></SectionShell>

      <SectionShell id="cara-kerja" ground="dark" rhythm="open" grid><div className="mb-12 max-w-[var(--measure-title)]"><span className="font-mono text-2xs tracking-meta text-text-accent">CARA KERJA</span><h2 className="mt-6 font-display text-[length:var(--step-h2)] font-semibold leading-tight tracking-tight text-text-inverse">{props.processTitle}</h2></div><div className="content-ruled-grid border-border-inverse md:grid-cols-2 lg:grid-cols-3">{props.process.map((item) => <article key={item.step} className="p-7"><span className="font-mono text-3xs tracking-meta text-text-accent">STEP {item.step}</span><h3 className="mt-5 font-display text-[length:var(--step-h4)] font-medium text-text-inverse">{item.title}</h3><p className="mt-3 text-sm leading-relaxed text-text-inverse-secondary">{item.description}</p></article>)}</div></SectionShell>

      <SectionShell ground="light" rhythm="standard" seam><div className="content-editorial-grid"><div><span className="font-mono text-2xs tracking-meta text-text-accent">PERBEDAAN</span><h2 className="mt-6 font-display text-[length:var(--step-h2)] font-semibold text-text">Mengapa pendekatan ini berbeda</h2></div><div className="content-ruled-list">{props.distinctions.map((item) => <div key={item} className="flex gap-4 py-5"><Check className="mt-1 h-4 w-4 flex-none text-text-accent" strokeWidth={1.5}/><p className="leading-relaxed text-text-secondary">{item}</p></div>)}</div></div></SectionShell>

      {(props.industries || props.costChain) && <SectionShell ground="alt" rhythm="standard" seam><div className="content-editorial-grid"><div><span className="font-mono text-2xs tracking-meta text-text-accent">CAKUPAN</span><h2 className="mt-6 font-display text-[length:var(--step-h2)] font-semibold text-text">Bangunan dan risiko yang kami kelola</h2></div><div>{props.industries && <div className="flex flex-wrap gap-2">{props.industries.map((industry) => <span key={industry} className="border border-border bg-surface px-4 py-2 font-mono text-3xs tracking-meta text-text-secondary">{industry}</span>)}</div>}{props.costChain && <ol className="mt-8 content-ruled-list bg-surface">{props.costChain.map((item,index) => <li key={item} className="flex items-center gap-5 px-6 py-4"><span className="font-mono text-3xs text-text-accent">{String(index+1).padStart(2,"0")}</span><span className="font-medium text-text">{item}</span></li>)}</ol>}</div></div></SectionShell>}

      <SectionShell ground="light" rhythm="standard" seam><div className="content-editorial-grid"><div><span className="font-mono text-2xs tracking-meta text-text-accent">STUDI KASUS</span><h2 className="mt-6 font-display text-[length:var(--step-h2)] font-semibold text-text">{props.caseStudyTitle}</h2></div><div><p className="text-[length:var(--step-lede)] leading-normal text-text-secondary">{props.caseStudyBody}</p><Link href="/portfolio" className="mt-7 inline-flex items-center gap-3 font-medium text-text no-underline">Lihat rekam jejak <ArrowRight className="h-4 w-4 text-text-accent"/></Link></div></div></SectionShell>

      <SectionShell ground="alt" rhythm="standard" seam width="text"><span className="font-mono text-2xs tracking-meta text-text-accent">FAQ</span><h2 className="mt-6 mb-10 font-display text-[length:var(--step-h2)] font-semibold text-text">Pertanyaan umum</h2><FaqAccordion faqs={props.faqs}/></SectionShell>

      <SectionShell ground="dark" rhythm="open" grid width="text" innerStyle={{textAlign:"center"}}><span className="font-mono text-2xs tracking-meta text-text-accent">DISKUSI PROYEK</span><h2 className="mx-auto mt-6 max-w-[var(--measure-title)] font-display text-[length:var(--step-h2)] font-semibold leading-tight text-text-inverse">{props.ctaTitle}</h2><p className="mx-auto mt-7 max-w-[var(--measure-lede)] text-[length:var(--step-lede)] text-text-inverse-secondary">{props.ctaBody}</p><div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row"><Link href="/assessment" className="inline-flex min-h-[54px] items-center justify-center rounded-sm bg-[var(--btn-primary-bg)] px-[30px] py-4 font-display text-lg font-medium text-[var(--btn-primary-fg)] no-underline">{props.ctaLabel}</Link><Link href={whatsAppUrl ?? "/konsultasi-proyek"} target={whatsAppUrl ? "_blank":undefined} className="inline-flex min-h-[54px] items-center justify-center gap-3 rounded-sm border border-[var(--btn-inverse-border)] px-[30px] py-4 font-display text-lg font-medium text-[var(--btn-inverse-fg)] no-underline"><MessageCircle className="h-[18px] w-[18px]"/>Chat via WhatsApp</Link></div></SectionShell>
    </div>
  );
}
