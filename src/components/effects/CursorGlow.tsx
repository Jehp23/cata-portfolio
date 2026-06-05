"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect } from "react";
import { useMounted } from "@/hooks/useMounted";

export function CursorGlow() {
  const mounted = useMounted();
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 150, damping: 25 });
  const springY = useSpring(mouseY, { stiffness: 150, damping: 25 });

  useEffect(() => {
    if (!mounted) return;
    const handleMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, [mounted, mouseX, mouseY]);

  if (!mounted) return null;

  return (
    <motion.div
      className="pointer-events-none fixed z-50 hidden mix-blend-screen md:block"
      style={{
        x: springX,
        y: springY,
        translateX: "-50%",
        translateY: "-50%",
      }}
      aria-hidden
    >
      <div
        className="h-56 w-56 rounded-full opacity-15"
        style={{
          background:
            "radial-gradient(circle, rgba(90, 143, 90, 0.5) 0%, rgba(201, 160, 74, 0.15) 40%, transparent 70%)",
        }}
      />
    </motion.div>
  );
}
