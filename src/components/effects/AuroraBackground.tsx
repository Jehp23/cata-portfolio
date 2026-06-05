"use client";

import { motion } from "framer-motion";

export function AuroraBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden">
      <motion.div
        className="absolute -inset-[50%] animate-aurora opacity-60"
        style={{
          background:
            "radial-gradient(ellipse at 20% 50%, rgba(45, 90, 71, 0.4) 0%, transparent 50%), radial-gradient(ellipse at 80% 20%, rgba(232, 160, 180, 0.35) 0%, transparent 50%), radial-gradient(ellipse at 60% 80%, rgba(61, 156, 206, 0.3) 0%, transparent 50%), radial-gradient(ellipse at 40% 30%, rgba(212, 98, 42, 0.2) 0%, transparent 50%)",
        }}
        animate={{
          rotate: [0, 5, -3, 0],
          scale: [1, 1.05, 1.02, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 0%, #080b12 75%)",
        }}
      />

      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }}
      />
    </div>
  );
}
