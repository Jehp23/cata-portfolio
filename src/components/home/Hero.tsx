"use client";

import { motion } from "framer-motion";
import { Award, ChevronDown, Leaf, Sparkles } from "lucide-react";
import { MagicButton } from "@/components/ui/MagicButton";
import { useLocale } from "@/contexts/LocaleContext";
import { BRAND } from "@/lib/brand";

export function Hero() {
  const { t } = useLocale();

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 pt-24 pb-16"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="absolute inset-0 bg-gradient-to-b from-yungas/20 via-background to-background" />
        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-transparent to-quebrada/8" />
      </div>
      <motion.div
        className="absolute top-36 left-8 hidden text-fern/20 md:block"
        animate={{ rotate: [-5, 5, -5], y: [0, -10, 0] }}
        transition={{ duration: 6, repeat: Infinity }}
        aria-hidden
      >
        <Leaf className="h-16 w-16" />
      </motion.div>
      <motion.div
        className="absolute right-12 bottom-44 hidden text-lapacho/20 md:block"
        animate={{ rotate: [5, -5, 5], y: [0, 10, 0] }}
        transition={{ duration: 7, repeat: Infinity }}
        aria-hidden
      >
        <Leaf className="h-12 w-12 rotate-45" />
      </motion.div>
      <motion.div
        className="absolute top-1/3 right-[15%] hidden text-gold/15 lg:block"
        animate={{ opacity: [0.2, 0.6, 0.2], rotate: [0, 180, 360] }}
        transition={{ duration: 8, repeat: Infinity }}
        aria-hidden
      >
        <Sparkles className="h-6 w-6" />
      </motion.div>

      <div className="relative z-10 mx-auto max-w-5xl text-center">
        <motion.div
          className="mb-8 inline-flex items-center gap-2 rounded-full border border-gold/25 bg-gold/5 px-5 py-2.5 backdrop-blur-sm"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <Award className="h-4 w-4 text-gold" />
          <span className="text-xs uppercase tracking-[0.25em] text-gold">
            {t.hero.award}
          </span>
        </motion.div>

        <motion.p
          className="mb-6 text-sm uppercase tracking-[0.5em] text-fern"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.8 }}
        >
          {t.brand.role}
        </motion.p>

        <h1 className="font-display font-light leading-[0.92]">
          <motion.span
            className="block text-5xl md:text-7xl lg:text-8xl"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.7 }}
          >
            {BRAND.firstName}
          </motion.span>
          <motion.span
            className="mt-1 block text-4xl italic text-yungas-mist md:text-6xl lg:text-7xl"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.7 }}
          >
            {BRAND.lastName}
          </motion.span>
        </h1>

        <motion.p
          className="mt-4 text-[11px] uppercase tracking-[0.4em] text-muted/50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.75 }}
        >
          {BRAND.fullName}
        </motion.p>

        <motion.p
          className="mx-auto mt-8 max-w-xl text-lg leading-relaxed text-muted md:text-xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1, duration: 0.8 }}
        >
          {t.brand.tagline} {t.brand.heroExtra}
        </motion.p>

        <motion.div
          className="mt-12 flex flex-wrap items-center justify-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4, duration: 0.8 }}
        >
          <MagicButton href="#featured">{t.hero.exploreTukuy}</MagicButton>
          <MagicButton href="#work" variant="ghost">
            {t.hero.viewWork}
          </MagicButton>
        </motion.div>

        <motion.div
          className="mt-8 flex flex-wrap items-center justify-center gap-3 text-xs uppercase tracking-[0.3em] text-muted/70"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.7 }}
        >
          <span className="h-px w-8 bg-gradient-to-r from-transparent to-yungas-mist/50" />
          <span className="text-gradient-jujuy">{t.brand.origin}</span>
          <span className="h-px w-8 bg-gradient-to-l from-transparent to-quebrada-light/50" />
        </motion.div>
      </div>

      <motion.a
        href="#featured"
        className="absolute bottom-10 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-fern/50"
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 2.5, repeat: Infinity }}
        aria-label={t.hero.scrollAria}
      >
        <span className="text-[10px] uppercase tracking-[0.3em]">
          {t.hero.scroll}
        </span>
        <ChevronDown className="h-5 w-5" />
      </motion.a>
    </section>
  );
}
