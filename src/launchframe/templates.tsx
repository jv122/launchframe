/**
 * LaunchFrame templates.
 *
 * Every template is plain JSX with inline styles, written against the Satori CSS subset
 * (flexbox only, every multi-child element has `display: flex`). The exact same element renders:
 *   - in the browser (studio preview + PNG export), and
 *   - on the server through `next/og` ImageResponse (route handlers, opengraph-image.tsx).
 */
import type { CSSProperties, ReactNode } from "react";
import type { Brand, Frame, Template, TemplateId } from "./types";

export const FONT_SANS = "Inter";
export const FONT_MONO = "JetBrains Mono";

/* ---------- helpers ---------- */

/** "#RRGGBB" + alpha -> "rgba(...)". Falls back to the input for non-hex colors. */
export function alpha(hex: string, a: number): string {
  const m = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(hex.trim());
  if (!m) return hex;
  let h = m[1];
  if (h.length === 3) h = h.split("").map((c) => c + c).join("");
  const n = parseInt(h, 16);
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${a})`;
}

/** Shrinks long headlines so they never overflow. */
function titleSize(text: string, f: Frame, base = 76): number {
  const len = text.length;
  const k = len > 60 ? 0.66 : len > 44 ? 0.76 : len > 30 ? 0.88 : 1;
  return Math.round(base * k * f.s);
}

const px = (n: number) => Math.round(n);

function Canvas({ b, f, children, style }: { b: Brand; f: Frame; children: ReactNode; style?: CSSProperties }) {
  return (
    <div
      style={{
        width: f.width,
        height: f.height,
        display: "flex",
        position: "relative",
        overflow: "hidden",
        backgroundColor: b.background,
        color: b.foreground,
        fontFamily: FONT_SANS,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

function Logo({ b, f, size = 56 }: { b: Brand; f: Frame; size?: number }) {
  const d = px(size * f.s);
  return (
    <div
      style={{
        width: d,
        height: d,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: px(d * 0.28),
        backgroundColor: b.accent,
        color: b.background,
        fontSize: px(d * 0.5),
        fontWeight: 800,
      }}
    >
      {b.logo}
    </div>
  );
}

function BrandRow({ b, f }: { b: Brand; f: Frame }) {
  return (
    <div style={{ display: "flex", alignItems: "center" }}>
      <Logo b={b} f={f} />
      <div style={{ display: "flex", marginLeft: px(18 * f.s), fontSize: px(30 * f.s), fontWeight: 600 }}>{b.name}</div>
    </div>
  );
}

function Badge({ b, f }: { b: Brand; f: Frame }) {
  if (!b.badge) return null;
  return (
    <div
      style={{
        display: "flex",
        alignSelf: "flex-start",
        padding: `${px(8 * f.s)}px ${px(18 * f.s)}px`,
        borderRadius: 999,
        border: `${Math.max(1, px(2 * f.s))}px solid ${alpha(b.accent, 0.5)}`,
        backgroundColor: alpha(b.accent, 0.12),
        color: b.accent,
        fontSize: px(22 * f.s),
        fontWeight: 600,
      }}
    >
      {b.badge}
    </div>
  );
}

function Url({ b, f }: { b: Brand; f: Frame }) {
  return <div style={{ display: "flex", fontSize: px(24 * f.s), color: b.muted }}>{b.url}</div>;
}

/* ---------- templates ---------- */

const minimal: Template = {
  id: "minimal",
  name: "Minimal",
  description: "Logo, headline, one line. Works for anything.",
  render: (b, f) => (
    <Canvas b={b} f={f} style={{ flexDirection: "column", justifyContent: "space-between", padding: f.pad }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <BrandRow b={b} f={f} />
        {f.wide ? <Url b={b} f={f} /> : <Badge b={b} f={f} />}
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div
          style={{
            display: "flex",
            fontSize: titleSize(b.title, f, f.wide ? 64 : 80),
            fontWeight: 800,
            lineHeight: 1.05,
            letterSpacing: "-0.03em",
            maxWidth: f.wide ? "100%" : "92%",
          }}
        >
          {b.title}
        </div>
        {f.wide ? null : (
          <div style={{ display: "flex", marginTop: px(24 * f.s), fontSize: px(32 * f.s), color: b.muted, lineHeight: 1.35, maxWidth: "85%" }}>
            {b.subtitle}
          </div>
        )}
      </div>
      {f.wide ? null : (
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <Url b={b} f={f} />
          <div style={{ display: "flex", width: px(120 * f.s), height: px(6 * f.s), borderRadius: 999, backgroundColor: b.accent }} />
        </div>
      )}
    </Canvas>
  ),
};

const split: Template = {
  id: "split",
  name: "Split",
  description: "Copy on the left, oversized mark on the right.",
  render: (b, f) => (
    <Canvas b={b} f={f} style={{ flexDirection: f.tall ? "column" : "row" }}>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: f.pad,
          width: f.tall ? "100%" : "62%",
          height: f.tall ? "60%" : "100%",
        }}
      >
        {f.wide ? null : <Badge b={b} f={f} />}
        <div
          style={{
            display: "flex",
            marginTop: f.wide ? 0 : px(28 * f.s),
            fontSize: titleSize(b.title, f, f.wide ? 56 : 68),
            fontWeight: 800,
            lineHeight: 1.05,
            letterSpacing: "-0.03em",
          }}
        >
          {b.title}
        </div>
        {f.wide ? null : (
          <div style={{ display: "flex", marginTop: px(22 * f.s), fontSize: px(28 * f.s), color: b.muted, lineHeight: 1.35 }}>{b.subtitle}</div>
        )}
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          flexGrow: 1,
          backgroundColor: b.accent,
          color: b.background,
        }}
      >
        <div style={{ display: "flex", fontSize: px((f.wide ? 120 : 200) * f.s), fontWeight: 800, lineHeight: 1 }}>{b.logo}</div>
        {f.wide ? null : (
          <div style={{ display: "flex", marginTop: px(20 * f.s), fontSize: px(30 * f.s), fontWeight: 600 }}>{b.name}</div>
        )}
      </div>
    </Canvas>
  ),
};

const spotlight: Template = {
  id: "spotlight",
  name: "Spotlight",
  description: "Centered headline with a soft accent glow.",
  render: (b, f) => (
    <Canvas
      b={b}
      f={f}
      style={{
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: f.pad,
        backgroundImage: `radial-gradient(circle at 50% ${f.tall ? "40%" : "0%"}, ${alpha(b.accent, 0.35)} 0%, ${alpha(b.accent, 0)} 60%)`,
      }}
    >
      {f.wide ? null : <Logo b={b} f={f} size={72} />}
      <div
        style={{
          display: "flex",
          marginTop: f.wide ? 0 : px(36 * f.s),
          fontSize: titleSize(b.title, f, f.wide ? 60 : 84),
          fontWeight: 800,
          lineHeight: 1.05,
          letterSpacing: "-0.035em",
          textAlign: "center",
          justifyContent: "center",
        }}
      >
        {b.title}
      </div>
      {f.wide ? null : (
        <div
          style={{
            display: "flex",
            marginTop: px(24 * f.s),
            fontSize: px(30 * f.s),
            color: b.muted,
            textAlign: "center",
            justifyContent: "center",
            maxWidth: "80%",
            lineHeight: 1.35,
          }}
        >
          {b.subtitle}
        </div>
      )}
      <div style={{ display: "flex", marginTop: px((f.wide ? 16 : 40) * f.s) }}>
        <Url b={b} f={f} />
      </div>
    </Canvas>
  ),
};

const grid: Template = {
  id: "grid",
  name: "Blueprint",
  description: "Dotted grid backdrop, engineering feel.",
  render: (b, f) => {
    const cell = px(32 * f.s);
    return (
      <Canvas
        b={b}
        f={f}
        style={{
          flexDirection: "column",
          justifyContent: "flex-end",
          padding: f.pad,
          backgroundImage: `radial-gradient(circle at 1px 1px, ${alpha(b.foreground, 0.18)} 1px, transparent 0)`,
          backgroundSize: `${cell}px ${cell}px`,
        }}
      >
        <div
          style={{
            position: "absolute",
            top: f.pad,
            left: f.pad,
            display: "flex",
            alignItems: "center",
          }}
        >
          <BrandRow b={b} f={f} />
        </div>
        <div
          style={{
            position: "absolute",
            top: f.pad,
            right: f.pad,
            display: "flex",
          }}
        >
          {f.wide ? null : <Badge b={b} f={f} />}
        </div>
        <div style={{ display: "flex", width: px(80 * f.s), height: px(8 * f.s), backgroundColor: b.accent, marginBottom: px(28 * f.s) }} />
        <div
          style={{
            display: "flex",
            fontSize: titleSize(b.title, f, f.wide ? 54 : 76),
            fontWeight: 800,
            lineHeight: 1.05,
            letterSpacing: "-0.03em",
            maxWidth: "90%",
          }}
        >
          {b.title}
        </div>
        {f.wide ? null : (
          <div style={{ display: "flex", marginTop: px(20 * f.s), fontSize: px(28 * f.s), color: b.muted, maxWidth: "80%", lineHeight: 1.35 }}>
            {b.subtitle}
          </div>
        )}
      </Canvas>
    );
  },
};

const terminal: Template = {
  id: "terminal",
  name: "Terminal",
  description: "CLI window — perfect for dev tools and libraries.",
  render: (b, f) => {
    const line = (prompt: string, text: string, color: string, key: number) => (
      <div key={key} style={{ display: "flex", marginTop: key === 0 ? 0 : px(14 * f.s) }}>
        <div style={{ display: "flex", color: b.accent, marginRight: px(16 * f.s) }}>{prompt}</div>
        <div style={{ display: "flex", color }}>{text}</div>
      </div>
    );
    const dot = (c: string) => (
      <div style={{ display: "flex", width: px(16 * f.s), height: px(16 * f.s), borderRadius: 999, backgroundColor: c, marginRight: px(10 * f.s) }} />
    );
    return (
      <Canvas b={b} f={f} style={{ flexDirection: "column", justifyContent: "center", padding: f.pad }}>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              fontSize: titleSize(b.title, f, f.wide ? 50 : 62),
              fontWeight: 800,
              letterSpacing: "-0.03em",
              lineHeight: 1.05,
            }}
          >
            {b.title}
          </div>
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            marginTop: px((f.wide ? 20 : 40) * f.s),
            borderRadius: px(18 * f.s),
            border: `${Math.max(1, px(2 * f.s))}px solid ${alpha(b.foreground, 0.12)}`,
            backgroundColor: alpha(b.foreground, 0.04),
            overflow: "hidden",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: `${px(16 * f.s)}px ${px(22 * f.s)}px`,
              borderBottom: `${Math.max(1, px(2 * f.s))}px solid ${alpha(b.foreground, 0.08)}`,
            }}
          >
            {dot("#FF5F57")}
            {dot("#FEBC2E")}
            {dot("#28C840")}
            <div style={{ display: "flex", marginLeft: px(12 * f.s), fontSize: px(20 * f.s), color: b.muted, fontFamily: FONT_MONO }}>{b.url}</div>
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              padding: `${px(26 * f.s)}px ${px(30 * f.s)}px`,
              fontFamily: FONT_MONO,
              fontSize: px(26 * f.s),
            }}
          >
            {f.wide
              ? [line("$", b.points[0], b.foreground, 0)]
              : [
                  line("$", b.points[0], b.foreground, 0),
                  line("›", b.points[1], b.muted, 1),
                  line("›", b.points[2], b.muted, 2),
                ]}
          </div>
        </div>
      </Canvas>
    );
  },
};

const release: Template = {
  id: "release",
  name: "Release",
  description: "Version announcement with three highlights.",
  render: (b, f) => (
    <Canvas b={b} f={f} style={{ flexDirection: "column", justifyContent: "space-between", padding: f.pad }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <BrandRow b={b} f={f} />
        <Badge b={b} f={f} />
      </div>
      <div style={{ display: "flex", flexDirection: f.wide ? "row" : "column", alignItems: f.wide ? "center" : "flex-start" }}>
        <div
          style={{
            display: "flex",
            fontSize: titleSize(b.title, f, f.wide ? 48 : 70),
            fontWeight: 800,
            letterSpacing: "-0.03em",
            lineHeight: 1.05,
          }}
        >
          {b.title}
        </div>
      </div>
      {f.wide ? null : (
        <div style={{ display: "flex", flexDirection: f.tall ? "column" : "row" }}>
          {b.points.map((p, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                alignItems: "center",
                marginRight: f.tall ? 0 : px(36 * f.s),
                marginTop: f.tall && i > 0 ? px(18 * f.s) : 0,
                fontSize: px(26 * f.s),
                color: b.muted,
              }}
            >
              <div
                style={{
                  display: "flex",
                  width: px(12 * f.s),
                  height: px(12 * f.s),
                  borderRadius: 999,
                  backgroundColor: b.accent,
                  marginRight: px(14 * f.s),
                }}
              />
              <div style={{ display: "flex" }}>{p}</div>
            </div>
          ))}
        </div>
      )}
    </Canvas>
  ),
};

const stat: Template = {
  id: "stat",
  name: "Milestone",
  description: "One big number. Revenue, users, stars, downloads.",
  render: (b, f) => (
    <Canvas b={b} f={f} style={{ flexDirection: "column", justifyContent: "center", padding: f.pad }}>
      <div style={{ position: "absolute", top: f.pad, left: f.pad, display: "flex" }}>
        <BrandRow b={b} f={f} />
      </div>
      <div
        style={{
          display: "flex",
          marginTop: f.wide ? px(30 * f.s) : 0,
          fontSize: px(Math.min((f.wide ? 120 : 190) * f.s, (f.width - 2 * f.pad) / Math.max(1, b.statValue.length * 0.62))),
          fontWeight: 800,
          letterSpacing: "-0.05em",
          lineHeight: 1,
          color: b.accent,
        }}
      >
        {b.statValue}
      </div>
      <div style={{ display: "flex", marginTop: px(16 * f.s), fontSize: px(36 * f.s), fontWeight: 600 }}>{b.statLabel}</div>
      {f.wide ? null : (
        <div style={{ position: "absolute", bottom: f.pad, left: f.pad, display: "flex" }}>
          <Url b={b} f={f} />
        </div>
      )}
    </Canvas>
  ),
};

const quote: Template = {
  id: "quote",
  name: "Testimonial",
  description: "Social proof card with a pull quote.",
  render: (b, f) => (
    <Canvas b={b} f={f} style={{ flexDirection: "column", justifyContent: "center", padding: f.pad }}>
      <div style={{ display: "flex", fontSize: px((f.wide ? 90 : 160) * f.s), lineHeight: 0.8, color: b.accent, fontWeight: 800, height: px((f.wide ? 50 : 90) * f.s) }}>
        “
      </div>
      <div
        style={{
          display: "flex",
          fontSize: titleSize(b.quote, f, f.wide ? 40 : 54),
          fontWeight: 600,
          lineHeight: 1.2,
          letterSpacing: "-0.02em",
          maxWidth: "94%",
        }}
      >
        {b.quote}
      </div>
      <div style={{ display: "flex", alignItems: "center", marginTop: px((f.wide ? 18 : 44) * f.s) }}>
        <Logo b={b} f={f} size={44} />
        <div style={{ display: "flex", marginLeft: px(16 * f.s), fontSize: px(26 * f.s), color: b.muted }}>{`${b.author} · ${b.name}`}</div>
      </div>
    </Canvas>
  ),
};

export const TEMPLATES: Template[] = [minimal, split, spotlight, grid, terminal, release, stat, quote];

export function getTemplate(id: string | null | undefined): Template {
  return TEMPLATES.find((t) => t.id === id) ?? TEMPLATES[0];
}

export function isTemplateId(id: string): id is TemplateId {
  return TEMPLATES.some((t) => t.id === id);
}
