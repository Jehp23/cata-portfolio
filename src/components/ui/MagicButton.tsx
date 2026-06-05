"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

type MagicButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "ghost";
};

export function MagicButton({
  href,
  children,
  variant = "primary",
}: MagicButtonProps) {
  if (variant === "ghost") {
    return (
      <motion.a
        href={href}
        className="btn-ghost rounded-full border border-fern/25 px-8 py-3.5 text-sm uppercase tracking-[0.2em] text-muted transition-all hover:border-fern/50 hover:text-foreground"
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.a
      href={href}
      className="btn-magic group relative overflow-hidden rounded-full px-8 py-3.5 text-sm uppercase tracking-[0.2em]"
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
    >
      <span className="absolute inset-0 bg-gradient-to-r from-yungas via-fern to-moss" />
      <span className="btn-magic-shimmer absolute inset-0" />
      <span className="relative font-medium text-white">{children}</span>
    </motion.a>
  );
}
