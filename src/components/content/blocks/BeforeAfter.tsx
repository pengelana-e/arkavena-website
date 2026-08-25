import * as React from "react";
import Image from "next/image";

export interface BeforeAfterProps {
  before: { src: string; alt: string };
  after: { src: string; alt: string };
  caption?: string;
}

/**
 * Deliberately a static side-by-side comparison rather than an interactive
 * slider — MDX content stays server-rendered and free of client components.
 */
export function BeforeAfter({ before, after, caption }: BeforeAfterProps) {
  return (
    <figure className="my-10">
      <div className="grid border border-border sm:grid-cols-2 sm:divide-x sm:divide-border">
        {[
          { label: "Sebelum", image: before },
          { label: "Sesudah", image: after },
        ].map(({ label, image }) => (
          <div
            key={label}
            className="overflow-hidden border-b border-border bg-surface last:border-b-0 sm:border-b-0"
          >
            <div className="relative aspect-[4/3]">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(min-width: 640px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <p className="px-5 py-3 font-mono text-3xs font-medium uppercase tracking-label text-text-muted">
              {label}
            </p>
          </div>
        ))}
      </div>
      {caption && (
        <figcaption className="mt-3 font-mono text-2xs tracking-meta text-text-muted">{caption}</figcaption>
      )}
    </figure>
  );
}



