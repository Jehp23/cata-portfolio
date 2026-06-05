"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArtFrame } from "@/components/ui/ArtFrame";
import type { ProjectAccent } from "@/lib/images";
import { getImageFocus } from "@/lib/images";

type ProjectImageProps = {
  src: string;
  alt: string;
  slug?: string;
  priority?: boolean;
  accent?: ProjectAccent;
  variant?: "featured" | "card";
  title?: string;
  year?: string;
};

export function ProjectImage({
  src,
  alt,
  slug = "",
  priority = false,
  accent = "yungas",
  variant = "card",
  title,
  year,
}: ProjectImageProps) {
  const isFeatured = variant === "featured";
  const objectPosition = getImageFocus(slug);

  return (
    <ArtFrame accent={accent} variant={variant} className="h-full w-full">
      <div className={`relative w-full ${isFeatured ? "aspect-[4/5]" : "aspect-[4/5]"}`}>
        <motion.div
          className="absolute inset-0"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <Image
            src={src}
            alt={alt}
            fill
            priority={priority}
            sizes={
              isFeatured
                ? "(max-width: 768px) 100vw, 50vw"
                : "(max-width: 768px) 100vw, 33vw"
            }
            className="object-cover saturate-[1.05] contrast-[1.02]"
            style={{ objectPosition }}
          />
        </motion.div>

        {/* Vignette + bioma */}
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background via-background/25 to-yungas/10"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-quebrada/15"
          aria-hidden
        />
        <div className="vignette-soft pointer-events-none absolute inset-0" aria-hidden />

        {/* Grano sutil */}
        <div className="grain-overlay pointer-events-none absolute inset-0 opacity-[0.35]" aria-hidden />

        {title && (
          <div className="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-background/95 via-background/70 to-transparent px-5 pt-16 pb-5">
            <p className="font-display text-2xl font-light italic text-foreground md:text-3xl">
              {title}
            </p>
            {year && (
              <p className="mt-1 text-[10px] uppercase tracking-[0.3em] text-muted/60">
                {year}
              </p>
            )}
          </div>
        )}
      </div>
    </ArtFrame>
  );
}
