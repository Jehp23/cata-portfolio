"use client";

import type { ReactNode } from "react";
import type { ProjectAccent } from "@/lib/images";

const accentCorner = {
  yungas: "border-yungas-mist/50",
  quebrada: "border-quebrada-light/50",
  lapacho: "border-lapacho-light/50",
  larimar: "border-larimar-light/50",
  gold: "border-gold/50",
};

const accentGlow = {
  yungas: "shadow-[inset_0_0_60px_rgba(74,143,110,0.15)]",
  quebrada: "shadow-[inset_0_0_60px_rgba(232,149,107,0.12)]",
  lapacho: "shadow-[inset_0_0_60px_rgba(240,184,200,0.1)]",
  larimar: "shadow-[inset_0_0_60px_rgba(107,184,212,0.1)]",
  gold: "shadow-[inset_0_0_60px_rgba(201,160,74,0.1)]",
};

type ArtFrameProps = {
  children: ReactNode;
  accent?: ProjectAccent;
  variant?: "featured" | "card";
  className?: string;
};

export function ArtFrame({
  children,
  accent = "yungas",
  variant = "card",
  className = "",
}: ArtFrameProps) {
  const isFeatured = variant === "featured";

  return (
    <div
      className={`frame-jujeño relative ${isFeatured ? "p-3 md:p-4" : "p-2.5"} ${className}`}
    >
      {/* Esquinas: Yungas arriba-izq, Quebrada abajo-der */}
      <span
        className={`pointer-events-none absolute top-2 left-2 z-20 h-10 w-10 rounded-tl-xl border-t-2 border-l-2 ${accentCorner[accent]}`}
        aria-hidden
      />
      <span
        className="pointer-events-none absolute right-2 bottom-2 z-20 h-10 w-10 rounded-br-xl border-r-2 border-b-2 border-quebrada-light/45"
        aria-hidden
      />

      {isFeatured && (
        <span
          className="pointer-events-none absolute top-2 right-2 z-20 h-6 w-6 rounded-full bg-lapacho/20 blur-sm"
          aria-hidden
        />
      )}

      <div
        className={`pattern-aguayo relative overflow-hidden rounded-xl ring-1 ring-fern/15 ${accentGlow[accent]}`}
      >
        {children}
      </div>

      <div
        className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-yungas/8 via-transparent to-quebrada/10"
        aria-hidden
      />
    </div>
  );
}
