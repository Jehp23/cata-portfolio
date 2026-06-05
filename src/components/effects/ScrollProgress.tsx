"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { useMounted } from "@/hooks/useMounted";

export function ScrollProgress() {
  const mounted = useMounted();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  if (!mounted) return null;

  return (
    <motion.div
      className="fixed top-0 right-0 left-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-yungas-mist via-fern to-gold"
      style={{ scaleX }}
      aria-hidden
    />
  );
}
