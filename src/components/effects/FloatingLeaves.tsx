"use client";

import { motion } from "framer-motion";
import { useMounted } from "@/hooks/useMounted";
import { seededPick, seededRange } from "@/lib/seeded-random";

function LeafSvg({ color, size }: { color: string; size: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      style={{ color }}
      aria-hidden
    >
      <path
        d="M12 2C8 6 4 10 4 16c0 3 2 5 4 5 2 0 3-1 4-3 1 2 2 3 4 3 2 0 4-2 4-5 0-6-4-10-8-14z"
        fill="currentColor"
        opacity="0.7"
      />
      <path
        d="M12 2v20"
        stroke="currentColor"
        strokeWidth="0.5"
        opacity="0.4"
      />
    </svg>
  );
}

type Leaf = {
  id: number;
  x: number;
  size: number;
  color: string;
  duration: number;
  delay: number;
  sway: number;
};

const LEAF_COLORS = [
  "rgba(74, 143, 110, 0.6)",
  "rgba(90, 143, 90, 0.5)",
  "rgba(212, 135, 154, 0.45)",
  "rgba(201, 160, 74, 0.4)",
  "rgba(142, 196, 168, 0.5)",
] as const;

function createLeaves(count: number): Leaf[] {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    x: seededRange(i * 5 + 1, 0, 100),
    size: seededRange(i * 5 + 2, 10, 24, 0),
    color: seededPick(i * 5 + 3, LEAF_COLORS),
    duration: seededRange(i * 5 + 4, 12, 27, 1),
    delay: seededRange(i * 5 + 5, 0, 10, 1),
    sway: seededRange(i * 5 + 6, -30, 30),
  }));
}

export function FloatingLeaves({ count = 18 }: { count?: number }) {
  const mounted = useMounted();
  if (!mounted) return null;

  const leaves = createLeaves(count);

  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden>
      {leaves.map((leaf) => (
        <motion.div
          key={leaf.id}
          className="absolute -top-8"
          style={{ left: `${leaf.x}%` }}
          animate={{
            y: ["0vh", "110vh"],
            x: [0, leaf.sway, -leaf.sway / 2, leaf.sway],
            rotate: [0, 180, 360],
            opacity: [0, 0.7, 0.5, 0],
          }}
          transition={{
            duration: leaf.duration,
            delay: leaf.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          <LeafSvg color={leaf.color} size={leaf.size} />
        </motion.div>
      ))}
    </div>
  );
}
