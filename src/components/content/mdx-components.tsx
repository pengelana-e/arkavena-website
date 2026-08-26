// =========================================
// ARKAVENA — MDX Component Allowlist
// =========================================
// This map IS the allowlist (ARCHITECTURE.md §9.6 / §13 of the phase brief).
// Anything absent from ALLOWED_MDX_COMPONENTS is unavailable inside MDX, and
// scripts/validate-content.ts additionally rejects raw <script>, <iframe>,
// inline styles and hand-written JSON-LD in content bodies.

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import type { MDXComponents } from "mdx/types";

import type { AllowedMdxComponent } from "@/config/mdx-allowlist";
import { Callout } from "@/components/content/blocks/Callout";
import { Checklist } from "@/components/content/blocks/Checklist";
import { CostTable } from "@/components/content/blocks/CostTable";
import { ProcessSteps } from "@/components/content/blocks/ProcessSteps";
import { RiskMatrix } from "@/components/content/blocks/RiskMatrix";
import { FAQList } from "@/components/content/blocks/FAQList";
import { ProjectGallery } from "@/components/content/blocks/ProjectGallery";
import { BeforeAfter } from "@/components/content/blocks/BeforeAfter";
import { SourceNote } from "@/components/content/blocks/SourceNote";
import { RelatedContent } from "@/components/content/blocks/RelatedContent";
import { CTA } from "@/components/content/blocks/CTA";

const allowedBlocks: Record<AllowedMdxComponent, React.ComponentType<never>> = {
  Callout: Callout as React.ComponentType<never>,
  Checklist: Checklist as React.ComponentType<never>,
  CostTable: CostTable as React.ComponentType<never>,
  ProcessSteps: ProcessSteps as React.ComponentType<never>,
  RiskMatrix: RiskMatrix as React.ComponentType<never>,
  FAQList: FAQList as React.ComponentType<never>,
  ProjectGallery: ProjectGallery as React.ComponentType<never>,
  BeforeAfter: BeforeAfter as React.ComponentType<never>,
  SourceNote: SourceNote as React.ComponentType<never>,
  RelatedContent: RelatedContent as React.ComponentType<never>,
  CTA: CTA as React.ComponentType<never>,
};

type AnchorProps = React.ComponentPropsWithoutRef<"a">;

function MdxLink({ href = "", children, ...props }: AnchorProps) {
  if (href.startsWith("/")) {
    return (
      <Link
        href={href}
        className="font-medium text-text underline underline-offset-2 hover:text-accent"
      >
        {children}
      </Link>
    );
  }

  return (
    <a
      href={href}
      rel="nofollow noopener noreferrer"
      target="_blank"
      className="font-medium text-text underline underline-offset-2 hover:text-accent"
      {...props}
    >
      {children}
    </a>
  );
}

/** Typography for plain markdown output. */
const typography: MDXComponents = {
  h1: (props) => (
    <h1
      className="mb-5 mt-12 max-w-[var(--measure-title)] font-display text-[length:var(--step-h1)] font-semibold leading-tight tracking-tight text-text"
      {...props}
    />
  ),
  h2: (props) => (
    <h2
      className="mb-5 mt-14 max-w-[var(--measure-title)] font-display text-[length:var(--step-h2)] font-semibold leading-tight tracking-tight text-text"
      {...props}
    />
  ),
  h3: (props) => (
    <h3
      className="mb-3 mt-10 max-w-[var(--measure-card)] font-display text-[length:var(--step-h3)] font-semibold leading-snug tracking-snug text-text"
      {...props}
    />
  ),
  h4: (props) => (
    <h4 className="mb-3 mt-8 font-display text-[length:var(--step-h4)] font-medium leading-snug tracking-snug text-text" {...props} />
  ),
  p: (props) => (
    <p className="my-5 max-w-[var(--measure-body)] leading-relaxed text-text-secondary" {...props} />
  ),
  ul: (props) => (
    <ul className="my-6 list-disc space-y-3 pl-6 leading-relaxed text-text-secondary marker:text-text-accent" {...props} />
  ),
  ol: (props) => (
    <ol className="my-6 list-decimal space-y-3 pl-6 leading-relaxed text-text-secondary marker:font-mono marker:text-text-accent" {...props} />
  ),
  blockquote: (props) => (
    <blockquote
      className="my-8 border-l-2 border-accent bg-surface-alt px-6 py-5 text-[length:var(--step-lede)] leading-normal text-text-secondary"
      {...props}
    />
  ),
  code: (props) => (
    <code
      className="break-words rounded-xs bg-surface-sunken px-1.5 py-0.5 font-mono text-sm text-text"
      {...props}
    />
  ),
  pre: (props) => (
    <pre
      className="my-8 max-w-full overflow-x-auto border border-border bg-surface-sunken p-5 font-mono text-sm leading-relaxed text-text [&>code]:bg-transparent [&>code]:p-0"
      {...props}
    />
  ),
  table: (props) => (
    <div className="my-8 overflow-x-auto border border-border bg-surface">
      <table className="w-full border-collapse text-left text-sm" {...props} />
    </div>
  ),
  th: (props) => (
    <th className="border-b border-border bg-surface-sunken px-5 py-3 font-mono text-3xs font-medium uppercase tracking-label text-text-muted" {...props} />
  ),
  td: (props) => (
    <td className="border-b border-border px-5 py-4 text-text-secondary" {...props} />
  ),
  a: MdxLink,
  img: (props) => {
    const { src, alt } = props as React.ComponentPropsWithoutRef<"img">;
    if (typeof src !== "string") return null;
    return (
      <Image
        src={src}
        alt={alt ?? ""}
        width={1200}
        height={800}
        className="my-8 h-auto w-full"
      />
    );
  },
};

export const mdxComponents: MDXComponents = {
  ...typography,
  ...(allowedBlocks as unknown as MDXComponents),
};


