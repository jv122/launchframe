import type { Format, FormatId, Frame } from "./types";

export const FORMATS: Format[] = [
  { id: "og", label: "Open Graph", width: 1200, height: 630, use: "og:image — Facebook, Slack, Discord, iMessage" },
  { id: "x", label: "X / Twitter", width: 1200, height: 675, use: "twitter:image, in-feed posts" },
  { id: "linkedin", label: "LinkedIn", width: 1200, height: 627, use: "Link share + post image" },
  { id: "github", label: "GitHub social", width: 1280, height: 640, use: "Repo → Settings → Social preview" },
  { id: "producthunt", label: "Product Hunt", width: 1270, height: 760, use: "Gallery image (first slot)" },
  { id: "readme", label: "README banner", width: 1280, height: 320, use: "Top of README.md" },
  { id: "square", label: "Square", width: 1080, height: 1080, use: "Instagram, LinkedIn carousel, Threads" },
  { id: "story", label: "Story", width: 1080, height: 1920, use: "Stories, Reels/Shorts cover" },
];

export function getFormat(id: string | null | undefined): Format {
  return FORMATS.find((f) => f.id === id) ?? FORMATS[0];
}

export function isFormatId(id: string): id is FormatId {
  return FORMATS.some((f) => f.id === id);
}

/** Computes layout helpers so one template design adapts to every canvas. */
export function makeFrame(width: number, height: number): Frame {
  const ratio = width / height;
  const wide = ratio > 2.6;
  const tall = ratio <= 1.05;
  // Scale relative to a 1200x630 design, bounded by the short side.
  const s = wide
    ? Math.min(width / 1200, height / 400)
    : tall
      ? width / (ratio < 0.7 ? 720 : 900)
      : Math.min(width / 1200, height / 630);
  const pad = Math.round((wide ? 48 : tall ? 88 : 72) * Math.max(s, 0.6));
  return { width, height, s, wide, tall, pad };
}
