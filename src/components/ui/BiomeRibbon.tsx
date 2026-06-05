"use client";

import { motion } from "framer-motion";
import { useLocale } from "@/contexts/LocaleContext";

export function BiomeRibbon() {
  const { locale } = useLocale();

  const yungas =
    locale === "es" ? "Yungas · verde y silencio" : "Yungas · green & still";
  const quebrada =
    locale === "es"
      ? "Quebrada · naranja y carnaval"
      : "Quebrada · orange & carnival";
  const distance = locale === "es" ? "14.55 mi" : "14.55 mi";

  return (
    <motion.div
      className="mx-auto mb-12 flex max-w-2xl flex-wrap items-center justify-center gap-3 md:gap-4"
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <span className="rounded-full border border-yungas-light/30 bg-yungas/15 px-4 py-1.5 text-[10px] uppercase tracking-[0.25em] text-yungas-mist">
        {yungas}
      </span>
      <span className="flex items-center gap-2 text-[10px] uppercase tracking-[0.35em] text-muted/60">
        <span className="h-px w-6 bg-gradient-to-r from-yungas-mist to-quebrada-light" />
        {distance}
        <span className="h-px w-6 bg-gradient-to-r from-quebrada-light to-gold" />
      </span>
      <span className="rounded-full border border-quebrada-light/30 bg-quebrada/10 px-4 py-1.5 text-[10px] uppercase tracking-[0.25em] text-quebrada-light">
        {quebrada}
      </span>
    </motion.div>
  );
}
