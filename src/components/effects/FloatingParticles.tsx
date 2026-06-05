"use client";

import { motion } from "framer-motion";
import { useMounted } from "@/hooks/useMounted";
import { seededPick, seededRange } from "@/lib/seeded-random";

type Particle = {
  id: number;
  x: number;
  y: number;
  size: number;
  color: string;
  duration: number;
  delay: number;
};

const COLORS = [
  "rgba(232, 160, 180, 0.6)",
  "rgba(126, 200, 227, 0.5)",
  "rgba(212, 168, 83, 0.4)",
  "rgba(74, 143, 110, 0.5)",
  "rgba(245, 198, 214, 0.6)",
] as const;

function createParticles(count: number): Particle[] {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    x: seededRange(i * 5 + 300, 0, 100),
    y: seededRange(i * 5 + 301, 0, 100),
    size: seededRange(i * 5 + 302, 2, 6, 1),
    color: seededPick(i * 5 + 303, COLORS),
    duration: seededRange(i * 5 + 304, 6, 14, 1),
    delay: seededRange(i * 5 + 305, 0, 5, 1),
  }));
}

export function FloatingParticles({ count = 30 }: { count?: number }) {
  const mounted = useMounted();
  if (!mounted) return null;

  const particles = createParticles(count);

  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden>
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            background: p.color,
            boxShadow: `0 0 ${p.size * 3}px ${p.color}`,
          }}
          animate={{
            y: [0, -30, -10, -40, 0],
            x: [0, 15, -10, 20, 0],
            opacity: [0.2, 0.8, 0.4, 0.9, 0.2],
            scale: [1, 1.3, 0.9, 1.2, 1],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
