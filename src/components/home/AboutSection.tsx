"use client";

import { motion } from "framer-motion";
import { Award, BookOpen, Globe, Leaf, Palette } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { useLocale } from "@/contexts/LocaleContext";
import { awards, education } from "@/lib/awards";
import { BRAND } from "@/lib/brand";

const TRAIT_ICONS = [BookOpen, Globe, Palette, Leaf] as const;
const TRAIT_COLORS = [
  "text-lapacho-light",
  "text-yungas-mist",
  "text-fern",
  "text-gold",
] as const;

export function AboutSection() {
  const { t } = useLocale();

  return (
    <section id="about" className="relative py-28 px-6 md:py-36">
      <div className="mx-auto max-w-7xl">
        <div className="grid items-start gap-16 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeader
              eyebrow={t.about.eyebrow}
              title={
                <>
                  {t.about.titlePrefix}{" "}
                  <span className="text-gradient-forest italic">
                    {BRAND.firstName}
                  </span>
                  {t.about.titleSuffix}
                </>
              }
              align="left"
            />

            <div className="space-y-5 text-base leading-relaxed text-muted md:text-lg">
              <p>{t.about.bio1}</p>
              <p>{t.about.bio2}</p>
              <p>{t.about.bio3}</p>
            </div>

            <div className="mt-10 space-y-4">
              <motion.div
                className="glass-moss inline-block rounded-2xl px-6 py-4"
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <p className="section-eyebrow !text-[0.6rem]">
                  {t.about.education}
                </p>
                <p className="mt-2 font-display text-xl">{education.school}</p>
                <p className="mt-1 text-sm text-muted">{t.education.focus}</p>
              </motion.div>

              {awards.map((award, i) => (
                <motion.div
                  key={award.title}
                  className="flex items-center gap-4 rounded-2xl border border-gold/20 bg-gold/5 px-6 py-4"
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Award className="h-5 w-5 shrink-0 text-gold" />
                  <div>
                    <p className="text-sm font-medium text-gold">
                      {award.title} — {award.institution}
                    </p>
                    <p className="text-xs text-muted">
                      {award.project} · {award.year}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {t.traits.map((trait, i) => {
              const Icon = TRAIT_ICONS[i];
              return (
                <motion.div
                  key={trait.title}
                  className="card-shine glass-moss rounded-2xl p-6"
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  whileHover={{ y: -5 }}
                >
                  <Icon className={`mb-4 h-5 w-5 ${TRAIT_COLORS[i]}`} />
                  <h3 className="font-display text-xl">{trait.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {trait.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
