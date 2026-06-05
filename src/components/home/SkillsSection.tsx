"use client";

import { motion } from "framer-motion";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { useLocale } from "@/contexts/LocaleContext";

export function SkillsSection() {
  const { t } = useLocale();

  return (
    <section className="relative py-20 px-6 md:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow={t.skills.eyebrow}
          title={
            <>
              {t.skills.title}{" "}
              <span className="text-gradient-forest italic">
                {t.skills.titleAccent}
              </span>
            </>
          }
          description={t.skills.description}
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {t.skillGroups.map((group, i) => (
            <motion.div
              key={group.category}
              className="card-shine glass-moss rounded-2xl p-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ y: -4 }}
            >
              <h3 className="font-display text-lg text-yungas-mist">
                {group.category}
              </h3>
              <ul className="mt-4 space-y-2">
                {group.skills.map((skill, j) => (
                  <motion.li
                    key={skill}
                    className="flex items-center gap-2 text-sm text-muted"
                    initial={{ opacity: 0, x: -8 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 + j * 0.04 }}
                  >
                    <span className="h-1 w-1 shrink-0 rounded-full bg-fern/60" />
                    {skill}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
