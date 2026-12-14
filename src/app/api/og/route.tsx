/**
 * Dynamic image endpoint.
 *
 *   /api/og?template=spotlight&format=og&title=Hello%20world
 *
 * Any Brand field can be overridden via query string (title, subtitle, badge, url, name, logo,
 * accent, background, foreground, muted, statValue, statLabel, quote, author).
 * Unset fields fall back to src/launchframe.config.ts.
 */
import type { NextRequest } from "next/server";
import brand from "@/launchframe.config";
import { renderLaunchImage } from "@/launchframe/server";
import type { Brand } from "@/launchframe/types";

const TEXT_KEYS = ["name", "logo", "title", "subtitle", "badge", "url", "statValue", "statLabel", "quote", "author"] as const;
const COLOR_KEYS = ["background", "foreground", "muted", "accent"] as const;
const HEX = /^#?[0-9a-f]{3}([0-9a-f]{3})?$/i;

export async function GET(request: NextRequest) {
  const q = request.nextUrl.searchParams;
  const b: Brand = { ...brand };

  for (const key of TEXT_KEYS) {
    const v = q.get(key);
    if (v !== null) b[key] = v.slice(0, 160);
  }
  for (const key of COLOR_KEYS) {
    const v = q.get(key);
    if (v && HEX.test(v)) b[key] = v.startsWith("#") ? v : `#${v}`;
  }

  try {
    return await renderLaunchImage({ brand: b, template: q.get("template") ?? undefined, format: q.get("format") ?? undefined });
  } catch (err) {
    console.error("[launchframe] render failed", err);
    return new Response("Failed to generate image", { status: 500 });
  }
}
