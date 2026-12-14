import brand from "@/launchframe.config";
import { renderLaunchImage } from "@/launchframe/server";

export const alt = `${brand.name} — ${brand.title}`;
export const size = { width: 1200, height: 675 };
export const contentType = "image/png";

export default async function Image() {
  return renderLaunchImage({ brand, template: "spotlight", format: "x" });
}
