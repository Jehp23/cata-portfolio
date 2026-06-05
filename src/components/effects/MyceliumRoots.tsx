"use client";

import { motion } from "framer-motion";

const ROOT_PATHS = [
  "M0,40 Q30,20 60,35 T120,25 T180,40 T240,30 T300,45",
  "M0,60 Q50,45 100,55 T200,50 T300,65",
  "M0,80 Q40,65 80,75 Q120,85 160,70 T240,80 T300,75",
  "M150,0 Q140,30 155,60 Q170,90 145,120",
  "M80,0 Q95,40 75,80 Q60,110 85,140",
  "M220,0 Q210,35 230,70 Q245,100 215,130",
];

export function MyceliumRoots() {
  return (
    <div className="pointer-events-none absolute right-0 bottom-0 left-0 h-48 overflow-hidden opacity-40">
      <svg
        className="h-full w-full"
        viewBox="0 0 300 140"
        preserveAspectRatio="none"
        fill="none"
      >
        {ROOT_PATHS.map((d, i) => (
          <motion.path
            key={i}
            d={d}
            stroke="rgba(74, 143, 110, 0.5)"
            strokeWidth={0.5 + i * 0.15}
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{
              pathLength: 1,
              opacity: [0.15, 0.35, 0.15],
            }}
            transition={{
              pathLength: { duration: 3, delay: i * 0.3 },
              opacity: {
                duration: 4 + i,
                repeat: Infinity,
                delay: i * 0.5,
              },
            }}
          />
        ))}
        {Array.from({ length: 12 }).map((_, i) => (
          <motion.circle
            key={`node-${i}`}
            cx={20 + i * 24}
            cy={40 + (i % 3) * 20}
            r="1.5"
            fill="rgba(142, 196, 168, 0.6)"
            animate={{
              opacity: [0.2, 0.8, 0.2],
              r: [1, 2, 1],
            }}
            transition={{
              duration: 3,
              delay: i * 0.4,
              repeat: Infinity,
            }}
          />
        ))}
      </svg>
    </div>
  );
}
