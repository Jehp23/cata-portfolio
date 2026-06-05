"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, MapPin } from "lucide-react";
import { ProjectGallery } from "@/components/ui/ProjectGallery";
import { ProjectImage } from "@/components/ui/ProjectImage";
import type { Project } from "@/lib/projects";

const accentBorders = {
  yungas: "hover:border-yungas-light/40 data-[expanded=true]:border-yungas-light/35",
  quebrada:
    "hover:border-quebrada-light/40 data-[expanded=true]:border-quebrada-light/35",
  lapacho:
    "hover:border-lapacho-light/40 data-[expanded=true]:border-lapacho-light/35",
  larimar:
    "hover:border-larimar-light/40 data-[expanded=true]:border-larimar-light/35",
  gold: "hover:border-gold/40 data-[expanded=true]:border-gold/35",
};

const accentText = {
  yungas: "text-yungas-mist",
  quebrada: "text-quebrada-light",
  lapacho: "text-lapacho-light",
  larimar: "text-larimar-light",
  gold: "text-gold",
};

type WorkLabels = {
  expand: string;
  collapse: string;
  highlights: string;
  previews: string;
  tools: string;
  roles: string;
  characters: string;
};

type ProjectCardProps = {
  project: Project;
  index: number;
  isExpanded: boolean;
  onToggle: () => void;
  labels: WorkLabels;
};

export function ProjectCard({
  project,
  index,
  isExpanded,
  onToggle,
  labels,
}: ProjectCardProps) {
  return (
    <motion.article
      layout
      data-expanded={isExpanded}
      className={`card-shine group relative cursor-pointer overflow-hidden rounded-2xl border border-fern/10 bg-canopy/30 transition-colors duration-500 hover:-translate-y-2 hover:shadow-[0_24px_70px_rgba(74,143,110,0.14)] data-[expanded=true]:col-span-full data-[expanded=true]:translate-y-0 data-[expanded=true]:shadow-[0_28px_80px_rgba(74,143,110,0.16)] ${accentBorders[project.accent]}`}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ delay: index * 0.07, duration: 0.55 }}
      onClick={onToggle}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onToggle();
        }
      }}
      role="button"
      tabIndex={0}
      aria-expanded={isExpanded}
    >
      <div
        className={
          isExpanded
            ? "grid gap-0 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]"
            : "relative"
        }
      >
        <div className="relative">
          {project.image ? (
            <ProjectImage
              src={project.image}
              slug={project.slug}
              alt={`${project.title} — ${project.subtitle}`}
              accent={project.accent}
              variant="card"
              title={project.title}
              year={project.year}
            />
          ) : (
            <div className="relative aspect-[4/5] overflow-hidden rounded-xl">
              <div
                className="absolute inset-0"
                style={{
                  background: `linear-gradient(160deg, 
                    color-mix(in srgb, var(--${project.accent}) 22%, var(--canopy)) 0%, 
                    var(--background) 55%, 
                    color-mix(in srgb, var(--moss) 28%, var(--canopy)) 100%)`,
                }}
              />
            </div>
          )}

          <span className="pointer-events-none absolute top-7 left-7 z-20 font-display text-4xl font-light text-foreground/25 mix-blend-overlay">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>

        <div className="space-y-3 p-6">
          <div className="flex items-start justify-between gap-3">
            <div className="space-y-2">
              <p
                className={`text-[11px] uppercase tracking-[0.2em] ${accentText[project.accent]}`}
              >
                {project.subtitle}
              </p>
              {!isExpanded && (
                <p className="line-clamp-3 text-sm leading-relaxed text-muted">
                  {project.description}
                </p>
              )}
            </div>
            <motion.span
              animate={{ rotate: isExpanded ? 180 : 0 }}
              transition={{ duration: 0.3 }}
              className="mt-1 shrink-0 text-fern/60"
            >
              <ChevronDown className="h-4 w-4" />
            </motion.span>
          </div>

          {project.location && (
            <p className="flex items-center gap-1.5 text-xs text-muted/60">
              <MapPin className="h-3 w-3 shrink-0" />
              {project.location}
            </p>
          )}

          {!isExpanded && project.roles && (
            <div className="flex flex-wrap gap-1.5">
              {project.roles.slice(0, 2).map((role) => (
                <span
                  key={role}
                  className="rounded-full bg-fern/8 px-2.5 py-0.5 text-[10px] uppercase tracking-wider text-fern/70"
                >
                  {role}
                </span>
              ))}
            </div>
          )}

          <AnimatePresence initial={false}>
            {isExpanded && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.35 }}
                className="space-y-5 overflow-hidden"
                onClick={(e) => e.stopPropagation()}
              >
                <p className="text-sm leading-relaxed text-foreground/90">
                  {project.description}
                </p>
                {project.longDescription && (
                  <p className="text-sm leading-relaxed text-muted">
                    {project.longDescription}
                  </p>
                )}

                {project.previews && project.previews.length > 0 && (
                  <ProjectGallery
                    previews={project.previews}
                    captions={project.previewCaptions}
                    accent={project.accent}
                    label={labels.previews}
                  />
                )}

                {project.highlights && project.highlights.length > 0 && (
                  <div>
                    <p className="mb-2 text-[10px] uppercase tracking-[0.3em] text-fern/80">
                      {labels.highlights}
                    </p>
                    <ul className="space-y-1.5">
                      {project.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-sm text-muted"
                        >
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold/70" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {project.characters && project.characters.length > 0 && (
                  <div>
                    <p className="mb-2 text-[10px] uppercase tracking-[0.3em] text-fern/80">
                      {labels.characters}
                    </p>
                    <div className="grid gap-2 sm:grid-cols-2">
                      {project.characters.map((char) => (
                        <div
                          key={char.name}
                          className="rounded-xl border border-fern/10 bg-moss/10 px-3 py-2.5"
                        >
                          <p className="font-display text-lg text-lapacho-light">
                            {char.name}
                          </p>
                          {char.meaning && (
                            <p className="text-[10px] uppercase tracking-wider text-gold/70">
                              {char.meaning}
                            </p>
                          )}
                          <p className="mt-1 text-xs leading-relaxed text-muted">
                            {char.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {project.roles && project.roles.length > 0 && (
                  <div>
                    <p className="mb-2 text-[10px] uppercase tracking-[0.3em] text-fern/80">
                      {labels.roles}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {project.roles.map((role) => (
                        <span
                          key={role}
                          className="rounded-full border border-fern/15 px-2.5 py-0.5 text-[10px] uppercase tracking-wider text-fern/80"
                        >
                          {role}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {project.tools && project.tools.length > 0 && (
                  <div>
                    <p className="mb-2 text-[10px] uppercase tracking-[0.3em] text-fern/80">
                      {labels.tools}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {project.tools.map((tool) => (
                        <span
                          key={tool}
                          className="rounded-full bg-canopy/80 px-2.5 py-0.5 text-[10px] text-muted"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <p className="text-[10px] uppercase tracking-[0.25em] text-fern/50">
                  {isExpanded ? labels.collapse : labels.expand}
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          {!isExpanded && (
            <p className="text-[10px] uppercase tracking-[0.25em] text-fern/45">
              {labels.expand}
            </p>
          )}
        </div>
      </div>
    </motion.article>
  );
}
