/**
 * Server-only helper: renders any LaunchFrame template to a PNG Response via next/og.
 * Use it from a Route Handler or an opengraph-image.tsx / twitter-image.tsx file.
 */
import "server-only";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { getFormat, makeFrame } from "./formats";
import { FONT_MONO, FONT_SANS, getTemplate } from "./templates";
import type { Brand, FormatId, TemplateId } from "./types";
import { DEMO_WATERMARK, withWatermark } from "./watermark";

// Fonts are read once per server instance. .woff is supported by Satori (woff2 is NOT).
const fontDir = join(process.cwd(), "public", "fonts");
const fontsPromise = Promise.all([
  readFile(join(fontDir, "inter-latin-400-normal.woff")),
  readFile(join(fontDir, "inter-latin-600-normal.woff")),
  readFile(join(fontDir, "inter-latin-800-normal.woff")),
  readFile(join(fontDir, "jetbrains-mono-latin-400-normal.woff")),
]);

export type RenderOptions = {
  brand: Brand;
  template?: TemplateId | string;
  format?: FormatId | string;
  /** Extra response headers (Cache-Control is set for you). */
  headers?: Record<string, string>;
};

export async function renderLaunchImage({ brand, template, format, headers }: RenderOptions): Promise<ImageResponse> {
  const fmt = getFormat(format);
  const tpl = getTemplate(template);
  const frame = makeFrame(fmt.width, fmt.height);
  const [i400, i600, i800, mono] = await fontsPromise;

  let element = tpl.render(brand, frame);
  if (DEMO_WATERMARK) element = withWatermark(element, brand, frame);

  return new ImageResponse(element, {
    width: fmt.width,
    height: fmt.height,
    fonts: [
      { name: FONT_SANS, data: i400, weight: 400, style: "normal" },
      { name: FONT_SANS, data: i600, weight: 600, style: "normal" },
      { name: FONT_SANS, data: i800, weight: 800, style: "normal" },
      { name: FONT_MONO, data: mono, weight: 400, style: "normal" },
    ],
    headers: {
      // Crawlers re-fetch constantly: cache at the CDN for a day, serve stale for a week.
      "Cache-Control": "public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800",
      ...headers,
    },
  });
}
