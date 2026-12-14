import type { ReactElement } from "react";

/** One brand config drives every template and every format. */
export type Brand = {
  /** Product name, e.g. "LaunchFrame" */
  name: string;
  /** One or two characters (or an emoji) used as the logo mark */
  logo: string;
  /** Main headline on the image */
  title: string;
  /** Supporting line under the headline */
  subtitle: string;
  /** Small pill label, e.g. "v2.0", "New", "Open source" */
  badge: string;
  /** Domain shown on the image, e.g. "launchframe.dev" */
  url: string;
  /** Three short points (used by Release + Terminal templates) */
  points: [string, string, string];
  /** Big number for the Stat template, e.g. "12,400" */
  statValue: string;
  /** Label under the big number */
  statLabel: string;
  /** Quote for the Quote template */
  quote: string;
  /** Who said it */
  author: string;
  /** Colors (any CSS hex) */
  background: string;
  foreground: string;
  muted: string;
  accent: string;
};

export type FormatId =
  | "og"
  | "x"
  | "linkedin"
  | "github"
  | "producthunt"
  | "readme"
  | "square"
  | "story";

export type Format = {
  id: FormatId;
  label: string;
  width: number;
  height: number;
  /** Where this size is used */
  use: string;
};

/** Layout helpers computed from the format, handed to every template. */
export type Frame = {
  width: number;
  height: number;
  /** Uniform scale relative to a 1200x630 design */
  s: number;
  /** Very wide, short canvases (README banner) */
  wide: boolean;
  /** Portrait or square canvases */
  tall: boolean;
  /** Padding in px for this canvas */
  pad: number;
};

export type TemplateId =
  | "minimal"
  | "split"
  | "spotlight"
  | "grid"
  | "terminal"
  | "release"
  | "stat"
  | "quote";

export type Template = {
  id: TemplateId;
  name: string;
  description: string;
  render: (brand: Brand, frame: Frame) => ReactElement;
};
