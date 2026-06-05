"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Mail, Sparkles } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { useLocale } from "@/contexts/LocaleContext";
import { BRAND } from "@/lib/brand";

const CURRENT_YEAR = 2026;

export function ContactSection() {
  const { t } = useLocale();

  return (
    <section id="contact" className="relative py-28 px-6 md:py-36">
      <div className="mx-auto max-w-4xl">
        <SectionHeader
          eyebrow={t.contact.eyebrow}
          title={
            <>
              {t.contact.title}{" "}
              <span className="text-gradient-forest italic">
                {t.contact.titleAccent}
              </span>
            </>
          }
          description={t.contact.description}
        />

        <motion.div
          className="flex flex-col items-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
        >
          <motion.a
            href={`mailto:${BRAND.email}`}
            className="card-shine group glass-moss inline-flex items-center gap-4 rounded-2xl border border-fern/15 px-8 py-5 transition-all hover:border-fern/35"
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-fern/10">
              <Mail className="h-5 w-5 text-fern" />
            </div>
            <div className="text-left">
              <p className="text-xs uppercase tracking-[0.2em] text-muted">
                {t.contact.writeTo}
              </p>
              <p className="text-lg text-foreground">{BRAND.email}</p>
            </div>
            <ArrowUpRight className="h-4 w-4 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </motion.a>

          <p className="mt-5 text-xs text-muted/45">{t.contact.emailNote}</p>
        </motion.div>
      </div>

      <footer className="mx-auto mt-28 max-w-7xl border-t border-fern/10 pt-10 text-center">
        <motion.div
          className="flex items-center justify-center gap-2 text-muted/40"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <Sparkles className="h-3.5 w-3.5 text-gold/50" />
          <span className="text-[10px] uppercase tracking-[0.4em]">
            {t.contact.footerEyebrow}
          </span>
          <Sparkles className="h-3.5 w-3.5 text-gold/50" />
        </motion.div>
        <p className="mt-4 font-display text-xl italic text-muted/70">
          {BRAND.fullName}
        </p>
        <p className="mt-2 text-xs text-muted/40">
          © {CURRENT_YEAR} — {t.contact.footerCredit}
        </p>
      </footer>
    </section>
  );
}
