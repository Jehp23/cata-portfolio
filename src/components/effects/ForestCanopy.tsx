"use client";

import { motion } from "framer-motion";

export function ForestCanopy() {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden">
      <motion.div
        className="absolute -inset-[50%] animate-aurora opacity-70"
        style={{
          background: `
            radial-gradient(ellipse at 15% 60%, rgba(30, 74, 53, 0.55) 0%, transparent 45%),
            radial-gradient(ellipse at 75% 25%, rgba(90, 143, 90, 0.25) 0%, transparent 40%),
            radial-gradient(ellipse at 50% 85%, rgba(61, 92, 58, 0.35) 0%, transparent 50%),
            radial-gradient(ellipse at 85% 70%, rgba(212, 135, 154, 0.15) 0%, transparent 35%),
            radial-gradient(ellipse at 92% 15%, rgba(184, 78, 26, 0.12) 0%, transparent 32%),
            radial-gradient(ellipse at 30% 20%, rgba(201, 160, 74, 0.1) 0%, transparent 30%)
          `,
        }}
        animate={{
          rotate: [0, 2, -1, 0],
          scale: [1, 1.03, 1.01, 1],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `repeating-linear-gradient(
            90deg,
            transparent,
            transparent 80px,
            rgba(74, 143, 110, 0.3) 80px,
            rgba(74, 143, 110, 0.3) 81px
          )`,
        }}
      />

      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 100%, rgba(15, 26, 18, 0.8) 0%, transparent 60%), radial-gradient(ellipse at center, transparent 0%, #0a0f0d 80%)",
        }}
      />

      <div
        className="absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }}
      />
    </div>
  );
}
