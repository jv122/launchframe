import type { ReactElement } from "react";
import { alpha } from "./templates";
import type { Brand, Frame } from "./types";

/** True only on the public demo deployment (set NEXT_PUBLIC_DEMO_WATERMARK=1). Off in your copy. */
export const DEMO_WATERMARK = process.env.NEXT_PUBLIC_DEMO_WATERMARK === "1";

/** Wraps a rendered template with a small corner label. Satori-safe. */
export function withWatermark(el: ReactElement, b: Brand, f: Frame): ReactElement {
  return (
    <div style={{ display: "flex", position: "relative", width: f.width, height: f.height }}>
      {el}
      <div
        style={{
          position: "absolute",
          right: Math.round(16 * f.s),
          bottom: Math.round(14 * f.s),
          display: "flex",
          padding: `${Math.round(6 * f.s)}px ${Math.round(12 * f.s)}px`,
          borderRadius: 999,
          backgroundColor: alpha(b.background, 0.85),
          border: `1px solid ${alpha(b.foreground, 0.2)}`,
          color: b.foreground,
          fontFamily: "Inter",
          fontSize: Math.max(11, Math.round(16 * f.s)),
          fontWeight: 600,
        }}
      >
        made with LaunchFrame
      </div>
    </div>
  );
}
