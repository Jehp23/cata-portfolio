"use client";

import { useMemo, useState } from "react";
import { ProjectCard } from "@/components/home/ProjectCard";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { useLocale } from "@/contexts/LocaleContext";
import { getProjects } from "@/lib/projects";

export function WorkGrid() {
  const { locale, t } = useLocale();
  const projects = useMemo(() => getProjects(locale), [locale]);
  const otherProjects = projects.filter((p) => !p.featured);
  const [expandedSlug, setExpandedSlug] = useState<string | null>(null);

  const workLabels = {
    expand: t.work.expand,
    collapse: t.work.collapse,
    highlights: t.work.highlights,
    previews: t.work.previews,
    tools: t.work.tools,
    roles: t.work.roles,
    characters: t.work.characters,
  };

  return (
    <section id="work" className="relative py-28 px-6 md:py-36">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow={t.work.eyebrow}
          title={t.work.title}
          description={t.work.description}
          align="left"
        />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {otherProjects.map((project, i) => (
            <ProjectCard
              key={project.slug}
              project={project}
              index={i}
              isExpanded={expandedSlug === project.slug}
              onToggle={() =>
                setExpandedSlug((current) =>
                  current === project.slug ? null : project.slug
                )
              }
              labels={workLabels}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
