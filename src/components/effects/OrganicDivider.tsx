"use client";

import { motion } from "framer-motion";

type OrganicDividerProps = {
  flip?: boolean;
};

export function OrganicDivider({ flip = false }: OrganicDividerProps) {
  return (
    <div
      className={`relative h-20 w-full overflow-hidden md:h-24 ${flip ? "rotate-180" : ""}`}
      aria-hidden
    >
      <svg
        className="absolute bottom-0 w-full"
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
        fill="none"
      >
        <motion.path
          d="M0,50 C240,75 480,25 720,50 C960,75 1200,30 1440,55 L1440,80 L0,80 Z"
          fill="rgba(15, 26, 18, 0.5)"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        />
        <motion.path
          d="M0,60 C360,40 720,70 1080,45 C1260,35 1380,55 1440,48"
          stroke="rgba(90, 143, 90, 0.15)"
          strokeWidth="1"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
        />
        {Array.from({ length: 9 }).map((_, i) => (
          <motion.circle
            key={i}
            cx={80 + i * 160}
            cy={38 + (i % 2) * 12}
            r="2"
            fill="rgba(201, 160, 74, 0.25)"
            animate={{ opacity: [0.2, 0.7, 0.2] }}
            transition={{
              duration: 2.5 + i * 0.3,
              repeat: Infinity,
              delay: i * 0.2,
            }}
          />
        ))}
      </svg>
    </div>
  );
}
