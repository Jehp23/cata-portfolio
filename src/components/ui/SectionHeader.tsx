"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

type SectionHeaderProps = {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  align?: "center" | "left";
  children?: ReactNode;
};

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "center",
  children,
}: SectionHeaderProps) {
  const isCenter = align === "center";

  return (
    <motion.header
      className={`mb-16 ${isCenter ? "text-center" : "text-left"}`}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <div
        className={`mb-5 flex items-center gap-4 ${isCenter ? "justify-center" : ""}`}
      >
        <span className="h-px w-10 bg-gradient-to-r from-transparent to-fern/50" />
        <p className="section-eyebrow">{eyebrow}</p>
        <span className="h-px w-10 bg-gradient-to-l from-transparent to-fern/50" />
      </div>

      <h2 className="font-display text-4xl font-light leading-tight md:text-6xl lg:text-7xl">
        {title}
      </h2>

      {description && (
        <p
          className={`mt-5 max-w-2xl text-base leading-relaxed text-muted md:text-lg ${isCenter ? "mx-auto" : ""}`}
        >
          {description}
        </p>
      )}

      {children && (
        <div
          className={`mt-6 flex flex-wrap gap-3 ${isCenter ? "justify-center" : ""}`}
        >
          {children}
        </div>
      )}
    </motion.header>
  );
}
