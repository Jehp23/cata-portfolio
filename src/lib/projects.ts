import type { Locale } from "@/i18n/types";
import { getDictionary } from "@/i18n";
import {
  getProjectImage,
  getProjectPreviews,
  type ProjectPreviewImage,
} from "@/lib/images";

export type ProjectCharacter = {
  name: string;
  meaning?: string;
  description: string;
};

export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  longDescription?: string;
  tags: string[];
  accent: "yungas" | "quebrada" | "lapacho" | "larimar" | "gold";
  featured?: boolean;
  status?: string;
  year?: string;
  location?: string;
  roles?: string[];
  tools?: string[];
  characters?: ProjectCharacter[];
  highlights?: string[];
  previewCaptions?: string[];
  previews?: ProjectPreviewImage[];
  image?: string;
};

const PROJECT_META = [
  {
    slug: "tukuy",
    title: "Tukuy",
    tags: ["Animation", "Direction", "Visual Dev", "Argentina", "SCAD"],
    accent: "yungas" as const,
    featured: true,
    year: "2024–2026",
    tools: ["Photoshop", "After Effects", "Miro"],
  },
  {
    slug: "whos-intan",
    title: "Who's Intan?",
    tags: ["Story", "Environment", "Maya", "Malaysia", "Worldbuilding"],
    accent: "larimar" as const,
    year: "2023–2024",
    tools: ["Autodesk Maya", "Photoshop"],
  },
  {
    slug: "larimar",
    title: "Larimar",
    tags: ["Folklore", "Character Design", "Worldbuilding", "Caribbean"],
    accent: "larimar" as const,
    year: "2023",
  },
  {
    slug: "amapola",
    title: "Amapola",
    tags: ["Character Design", "3D", "Dreams", "Props"],
    accent: "lapacho" as const,
    year: "2023–2024",
    tools: ["Autodesk Maya", "Photoshop"],
  },
  {
    slug: "amble",
    title: "Amble",
    tags: ["Art Direction", "3D Pipeline", "Storyboards", "Maya"],
    accent: "quebrada" as const,
    year: "2024",
    tools: ["Autodesk Maya", "ZBrush", "Premiere"],
  },
  {
    slug: "amigos-imaginarios",
    title: "Amigos Imaginarios",
    tags: ["Photography", "Illustration", "Collaboration"],
    accent: "lapacho" as const,
    year: "2022–2024",
  },
  {
    slug: "personal-works",
    title: "Personal Works",
    tags: ["Short Films", "Illustration", "Writing", "Personal"],
    accent: "gold" as const,
    year: "2023–2024",
    tools: ["Autodesk Maya", "Substance", "Premiere"],
  },
];

export function getProjects(locale: Locale): Project[] {
  const copy = getDictionary(locale).projects;

  return PROJECT_META.map((meta) => {
    const localized = copy[meta.slug];
    if (!localized) {
      throw new Error(`Missing project copy for slug: ${meta.slug}`);
    }
    return {
      ...meta,
      ...localized,
      image: getProjectImage(meta.slug),
      previews: getProjectPreviews(meta.slug),
    };
  });
}

/** @deprecated Use getProjects(locale) inside client components */
export const projects = getProjects("en");
