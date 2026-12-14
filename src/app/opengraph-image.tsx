import brand from "@/launchframe.config";
import { renderLaunchImage } from "@/launchframe/server";

// This site's own social image — rendered by LaunchFrame at build time.
export const alt = `${brand.name} — ${brand.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return renderLaunchImage({ brand, template: "spotlight", format: "og" });
}
