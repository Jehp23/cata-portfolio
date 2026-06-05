"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { Award, Music } from "lucide-react";
import { useMemo, useRef } from "react";
import { MyceliumRoots } from "@/components/effects/MyceliumRoots";
import { BiomeRibbon } from "@/components/ui/BiomeRibbon";
import { ProjectGallery } from "@/components/ui/ProjectGallery";
import { ProjectImage } from "@/components/ui/ProjectImage";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { useLocale } from "@/contexts/LocaleContext";
import { getProjects } from "@/lib/projects";

const accentGradients = {
  yungas: "from-yungas/40 via-yungas-light/20 to-transparent",
  quebrada: "from-quebrada/40 via-quebrada-light/20 to-transparent",
  lapacho: "from-lapacho/40 via-lapacho-light/20 to-transparent",
  larimar: "from-larimar/40 via-larimar-light/20 to-transparent",
  gold: "from-gold/40 via-gold/20 to-transparent",
};

export function FeaturedProject() {
  const ref = useRef<HTMLElement>(null);
  const { locale, t } = useLocale();
  const projects = useMemo(() => getProjects(locale), [locale]);
  const tukuy = projects.find((p) => p.featured)!;

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [60, -60]);

  return (
    <section id="featured" ref={ref} className="relative py-28 px-6 md:py-36">
      <MyceliumRoots />

      <div className="relative z-10 mx-auto max-w-7xl">
        <SectionHeader
          eyebrow={t.featured.eyebrow}
          title={<span className="italic">{tukuy.title}</span>}
        >
          {tukuy.status && (
            <span className="rounded-full border border-fern/20 bg-fern/5 px-4 py-1.5 text-xs text-yungas-mist">
              {tukuy.status}
            </span>
          )}
          <span className="flex items-center gap-1.5 rounded-full border border-gold/30 bg-gold/10 px-4 py-1.5 text-xs uppercase tracking-wider text-gold">
            <Award className="h-3.5 w-3.5" />
            {t.featured.award}
          </span>
        </SectionHeader>

        <BiomeRibbon />

        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <motion.div
            style={{ y }}
            className="relative pb-10"
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8 }}
          >
            <div
              className={`absolute -inset-6 rounded-3xl bg-gradient-to-br ${accentGradients[tukuy.accent]} blur-3xl opacity-80`}
            />
            <div className="card-shine relative glow-fern">
              {tukuy.image ? (
                <ProjectImage
                  src={tukuy.image}
                  slug={tukuy.slug}
                  alt={`${tukuy.title} — ${tukuy.subtitle}`}
                  priority
                  accent={tukuy.accent}
                  variant="featured"
                  title={tukuy.title}
                />
              ) : (
                <div className="aspect-[4/5] rounded-xl bg-gradient-to-br from-yungas/70 via-canopy to-quebrada/30" />
              )}

              <p className="absolute -bottom-8 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap text-[10px] uppercase tracking-[0.35em] text-yungas-mist/80">
                {t.featured.location}
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
            className="space-y-6"
          >
            <p className="text-sm uppercase tracking-[0.2em] text-yungas-mist">
              {tukuy.subtitle}
            </p>
            <p className="text-xl leading-relaxed text-foreground/90 md:text-2xl">
              {tukuy.description}
            </p>
            {tukuy.longDescription && (
              <p className="leading-relaxed text-muted">
                {tukuy.longDescription}
              </p>
            )}

            {tukuy.previews && tukuy.previews.length > 0 && (
              <ProjectGallery
                previews={tukuy.previews}
                captions={tukuy.previewCaptions}
                accent={tukuy.accent}
                label={t.work.previews}
              />
            )}

            <div className="flex flex-wrap gap-2 pt-1">
              {tukuy.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-fern/25 px-3.5 py-1 text-[11px] uppercase tracking-wider text-fern"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        </div>

        {tukuy.characters && (
          <div className="mt-24">
            <motion.h3
              className="mb-10 text-center font-display text-2xl italic text-yungas-mist md:text-3xl"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
            >
              {t.featured.charactersTitle}
            </motion.h3>
            <div className="grid gap-5 md:grid-cols-3">
              {tukuy.characters.map((char, i) => (
                <motion.div
                  key={char.name}
                  className="card-shine glass-moss rounded-2xl p-6"
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.12 }}
                  whileHover={{ y: -6 }}
                >
                  <h4 className="font-display text-2xl text-lapacho-light">
                    {char.name}
                  </h4>
                  {char.meaning && (
                    <p className="mt-1 text-[11px] uppercase tracking-wider text-gold/80">
                      {char.meaning}
                    </p>
                  )}
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {char.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        <div className="mt-14 grid gap-5 lg:grid-cols-2">
          <motion.div
            className="card-shine glass-moss rounded-2xl p-8"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h4 className="font-display text-xl text-fern">
              {t.featured.myceliumTitle}
            </h4>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              {t.featured.myceliumText}
            </p>
          </motion.div>

          <motion.div
            className="card-shine glass-moss rounded-2xl p-8"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08 }}
          >
            <h4 className="font-display text-xl text-fern">
              {t.featured.rolesTitle}
            </h4>
            <ul className="mt-4 space-y-2.5">
              {tukuy.roles?.map((role) => (
                <li
                  key={role}
                  className="flex items-start gap-2.5 text-sm text-muted"
                >
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-fern" />
                  {role}
                </li>
              ))}
            </ul>
            <div className="mt-6 flex items-center gap-2 border-t border-fern/10 pt-5 text-sm text-gold/80">
              <Music className="h-4 w-4 shrink-0" />
              {t.featured.soundtrack}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
