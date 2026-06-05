/** Placeholder images sourced from Adobe Portfolio — replace with high-res assets later. */
export const PROJECT_IMAGES: Record<string, string> = {
  tukuy: "/images/projects/tukuy.jpg",
  "whos-intan": "/images/projects/whos-intan.jpg",
  larimar: "/images/projects/larimar.jpg",
  amapola: "/images/projects/amapola.jpg",
  amble: "/images/projects/amble.jpg",
  "amigos-imaginarios": "/images/projects/amigos-imaginarios.jpg",
  "personal-works": "/images/projects/personal-works.jpg",
};

const PREVIEW_FILES: Record<string, string[]> = {
  tukuy: ["preview-1.jpg", "preview-2.jpg", "preview-3.jpg"],
  amapola: ["preview-1.jpg", "preview-2.jpg", "preview-3.jpg"],
  "whos-intan": ["preview-1.jpg", "preview-2.jpg", "preview-3.jpg"],
  larimar: ["preview-1.jpg", "preview-2.jpg", "preview-3.jpg"],
  amble: ["preview-1.jpg", "preview-2.jpg"],
  "amigos-imaginarios": ["preview-1.jpg"],
  "personal-works": ["preview-1.jpg", "preview-2.jpg"],
};

/** Focal point hints for nicer crops */
export const IMAGE_FOCUS: Record<string, string> = {
  tukuy: "center 30%",
  amapola: "center 20%",
  "whos-intan": "center center",
  larimar: "center 35%",
  amble: "center center",
  "personal-works": "center 25%",
  "amigos-imaginarios": "center 40%",
};

const PREVIEW_FOCUS: Record<string, string[]> = {
  tukuy: ["center 20%", "center 40%", "center 60%"],
  amapola: ["center top", "center center", "center 70%"],
  "whos-intan": ["left center", "center center", "right center"],
  larimar: ["center 25%", "center center", "center 75%"],
  amble: ["center 30%", "center 60%"],
  "amigos-imaginarios": ["center center"],
  "personal-works": ["center 20%", "center 70%"],
};

export type ProjectAccent =
  | "yungas"
  | "quebrada"
  | "lapacho"
  | "larimar"
  | "gold";

export type ProjectPreviewImage = {
  src: string;
  focus: string;
};

export function getProjectImage(slug: string): string | undefined {
  return PROJECT_IMAGES[slug];
}

export function getImageFocus(slug: string): string {
  return IMAGE_FOCUS[slug] ?? "center center";
}

export function getProjectPreviews(slug: string): ProjectPreviewImage[] {
  const files = PREVIEW_FILES[slug];
  if (!files?.length) return [];

  const focuses = PREVIEW_FOCUS[slug] ?? [];

  return files.map((file, i) => ({
    src: `/images/projects/${slug}/${file}`,
    focus: focuses[i] ?? "center center",
  }));
}
