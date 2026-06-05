"use client";

import { motion } from "framer-motion";
import { useMounted } from "@/hooks/useMounted";
import { seededRange } from "@/lib/seeded-random";

type Firefly = {
  id: number;
  x: number;
  y: number;
  size: number;
  duration: number;
  delay: number;
};

function createFireflies(count: number): Firefly[] {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    x: seededRange(i * 4 + 200, 0, 100),
    y: seededRange(i * 4 + 201, 0, 100),
    size: seededRange(i * 4 + 202, 2, 5, 1),
    duration: seededRange(i * 4 + 203, 3, 7, 1),
    delay: seededRange(i * 4 + 204, 0, 5, 1),
  }));
}

export function Fireflies({ count = 25 }: { count?: number }) {
  const mounted = useMounted();
  if (!mounted) return null;

  const fireflies = createFireflies(count);

  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden>
      {fireflies.map((f) => (
        <motion.div
          key={f.id}
          className="absolute rounded-full"
          style={{
            left: `${f.x}%`,
            top: `${f.y}%`,
            width: f.size,
            height: f.size,
            background: "rgba(201, 160, 74, 0.9)",
            boxShadow: `0 0 ${f.size * 4}px rgba(201, 160, 74, 0.6), 0 0 ${f.size * 8}px rgba(90, 143, 90, 0.3)`,
          }}
          animate={{
            opacity: [0.1, 0.9, 0.2, 0.8, 0.1],
            scale: [0.8, 1.3, 1, 1.2, 0.8],
            x: [0, 12, -8, 15, 0],
            y: [0, -18, -8, -22, 0],
          }}
          transition={{
            duration: f.duration,
            delay: f.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
