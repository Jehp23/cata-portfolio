"use client";

import Image from "next/image";
import type { ProjectPreviewImage } from "@/lib/images";
import type { ProjectAccent } from "@/lib/images";

const accentRing = {
  yungas: "ring-yungas-light/25",
  quebrada: "ring-quebrada-light/25",
  lapacho: "ring-lapacho-light/25",
  larimar: "ring-larimar-light/25",
  gold: "ring-gold/25",
};

type ProjectGalleryProps = {
  previews: ProjectPreviewImage[];
  captions?: string[];
  accent?: ProjectAccent;
  label: string;
};

export function ProjectGallery({
  previews,
  captions = [],
  accent = "yungas",
  label,
}: ProjectGalleryProps) {
  if (!previews.length) return null;

  return (
    <div>
      <p className="mb-3 text-[10px] uppercase tracking-[0.3em] text-fern/80">
        {label}
      </p>
      <div className="flex gap-3 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {previews.map((preview, i) => (
          <figure
            key={preview.src}
            className={`group/thumb relative w-36 shrink-0 overflow-hidden rounded-xl ring-1 ${accentRing[accent]} md:w-44`}
          >
            <div className="relative aspect-[4/3]">
              <Image
                src={preview.src}
                alt={captions[i] ?? `Preview ${i + 1}`}
                fill
                sizes="176px"
                className="object-cover transition-transform duration-500 group-hover/thumb:scale-105"
                style={{ objectPosition: preview.focus }}
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/50 to-transparent" />
            </div>
            {captions[i] && (
              <figcaption className="border-t border-fern/10 bg-canopy/60 px-2.5 py-2 text-[10px] leading-snug text-muted">
                {captions[i]}
              </figcaption>
            )}
          </figure>
        ))}
      </div>
    </div>
  );
}
