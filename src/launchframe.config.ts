/**
 * ─────────────────────────────────────────────────────────────
 *  LaunchFrame brand config — edit this one file.
 *  Every template, every format, the studio defaults and the
 *  /api/og route all read from here.
 * ─────────────────────────────────────────────────────────────
 */
import type { Brand } from "@/launchframe/types";

const brand: Brand = {
  name: "LaunchFrame",
  logo: "L",
  title: "Every launch image, from one config.",
  subtitle: "OG, X, GitHub, Product Hunt, LinkedIn and README banners — designed once, exported in seconds.",
  badge: "v1.0",
  url: "launchframe.dev",
  points: ["npx launchframe export", "8 formats, 8 templates", "Drop-in Next.js routes"],
  statValue: "8×8",
  statLabel: "templates × formats, one config",
  quote: "Shipped my Product Hunt gallery, OG tags and README banner in one sitting.",
  author: "Indie maker",

  background: "#0A0A0A",
  foreground: "#F5F5F5",
  muted: "#9A9A9A",
  accent: "#C2D3CD",
};

export default brand;
