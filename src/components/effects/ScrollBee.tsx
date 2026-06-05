"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useMounted } from "@/hooks/useMounted";

function BeeSvg() {
  return (
    <svg
      viewBox="0 0 56 56"
      className="h-11 w-11 drop-shadow-[0_4px_12px_rgba(201,160,74,0.35)] md:h-12 md:w-12"
      aria-hidden
    >
      <motion.g
        animate={{ scaleY: [1, 0.55, 1] }}
        transition={{ duration: 0.1, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "18px 22px" }}
      >
        <ellipse
          cx="16"
          cy="22"
          rx="11"
          ry="6.5"
          fill="var(--yungas-mist)"
          fillOpacity="0.28"
          transform="rotate(-18 16 22)"
        />
      </motion.g>
      <motion.g
        animate={{ scaleY: [0.55, 1, 0.55] }}
        transition={{ duration: 0.1, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "22px 20px" }}
      >
        <ellipse
          cx="22"
          cy="20"
          rx="12"
          ry="7"
          fill="var(--foreground)"
          fillOpacity="0.22"
          transform="rotate(-8 22 20)"
        />
      </motion.g>

      <ellipse cx="30" cy="28" rx="13" ry="9" fill="var(--gold)" />
      <path
        d="M22 28h16"
        stroke="var(--bark)"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M24 32h12"
        stroke="var(--bark)"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M26 24h10"
        stroke="var(--bark)"
        strokeWidth="2.2"
        strokeLinecap="round"
      />

      <circle cx="40" cy="26" r="6.5" fill="var(--bark)" />
      <circle cx="42.5" cy="25" r="1.2" fill="var(--foreground)" />
      <circle cx="38" cy="25.5" r="1" fill="var(--foreground)" fillOpacity="0.85" />

      <path
        d="M41 20 Q43 14 46 12"
        stroke="var(--bark)"
        strokeWidth="1.2"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M39 20 Q37 14 34 12"
        stroke="var(--bark)"
        strokeWidth="1.2"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="46" cy="12" r="1.2" fill="var(--gold)" />
      <circle cx="34" cy="12" r="1.2" fill="var(--gold)" />

      <path
        d="M18 30 Q10 34 8 40"
        stroke="var(--bark)"
        strokeWidth="1"
        strokeLinecap="round"
        fill="none"
        opacity="0.5"
      />
    </svg>
  );
}

export function ScrollBee() {
  const mounted = useMounted();
  const { scrollYProgress } = useScroll();

  const top = useTransform(scrollYProgress, [0, 1], ["14%", "84%"]);
  const left = useTransform(
    scrollYProgress,
    [0, 0.12, 0.28, 0.45, 0.62, 0.78, 1],
    ["91%", "85%", "92%", "86%", "93%", "87%", "90%"]
  );
  const rotate = useTransform(scrollYProgress, [0, 0.35, 0.7, 1], [-14, 6, -4, 10]);
  const scaleX = useTransform(
    scrollYProgress,
    [0, 0.25, 0.5, 0.75, 1],
    [1, -1, 1, -1, 1]
  );

  if (!mounted) return null;

  return (
    <motion.div
      className="pointer-events-none fixed z-40 hidden sm:block"
      style={{
        top,
        left,
        rotate,
        scaleX,
        x: "-50%",
        y: "-50%",
      }}
      aria-hidden
    >
      <motion.div
        animate={{ y: [0, -5, 1, -3, 0], x: [0, 2, -2, 1, 0] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
      >
        <BeeSvg />
        <motion.span
          className="absolute -top-1 -left-2 h-1.5 w-1.5 rounded-full bg-gold/60"
          animate={{ opacity: [0, 0.8, 0], scale: [0.5, 1, 0.5] }}
          transition={{ duration: 2.4, repeat: Infinity, delay: 0.3 }}
        />
        <motion.span
          className="absolute top-1 -right-1 h-1 w-1 rounded-full bg-yungas-mist/50"
          animate={{ opacity: [0, 0.6, 0], scale: [0.4, 0.9, 0.4] }}
          transition={{ duration: 2.8, repeat: Infinity, delay: 1.1 }}
        />
      </motion.div>
    </motion.div>
  );
}
