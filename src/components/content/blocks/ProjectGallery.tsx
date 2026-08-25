import * as React from "react";
import Image from "next/image";

export interface GalleryImage {
  src: string;
  alt: string;
  caption?: string;
}

export interface ProjectGalleryProps {
  title?: string;
  images: GalleryImage[];
}

export function ProjectGallery({ title, images }: ProjectGalleryProps) {
  if (images.length === 0) return null;

  return (
    <section className="my-10">
      {title && (
        <h3 className="mb-6 font-display text-[length:var(--step-h3)] font-semibold leading-snug tracking-snug text-text">
          {title}
        </h3>
      )}
      <div className="grid border border-border sm:grid-cols-2 sm:divide-x sm:divide-border">
        {images.map((image) => (
          <figure key={image.src} className="overflow-hidden border-b border-border bg-surface last:border-b-0 sm:border-b-0">
            <div className="relative aspect-[4/3]">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(min-width: 640px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            {image.caption && (
              <figcaption className="border-t border-border px-5 py-3 font-mono text-2xs leading-relaxed tracking-meta text-text-muted">
                {image.caption}
              </figcaption>
            )}
          </figure>
        ))}
      </div>
    </section>
  );
}



