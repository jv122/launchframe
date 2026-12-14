"use client";

import { getFontEmbedCSS, toBlob } from "html-to-image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import defaultBrand from "@/launchframe.config";
import { FORMATS, getFormat, makeFrame } from "@/launchframe/formats";
import { getTemplate, TEMPLATES } from "@/launchframe/templates";
import type { Brand, Format, FormatId, TemplateId } from "@/launchframe/types";
import { DEMO_WATERMARK, withWatermark } from "@/launchframe/watermark";

const PALETTES: { name: string; colors: Pick<Brand, "background" | "foreground" | "muted" | "accent"> }[] = [
  { name: "Sage", colors: { background: "#0A0A0A", foreground: "#F5F5F5", muted: "#9A9A9A", accent: "#C2D3CD" } },
  { name: "Paper", colors: { background: "#F6F4EF", foreground: "#141414", muted: "#6B6B6B", accent: "#1F3D36" } },
  { name: "Signal", colors: { background: "#0B0D12", foreground: "#EEF1F6", muted: "#8A93A6", accent: "#7AA2FF" } },
  { name: "Ember", colors: { background: "#120C0A", foreground: "#F7EFEA", muted: "#A6948A", accent: "#FF8A5B" } },
  { name: "Mono", colors: { background: "#FFFFFF", foreground: "#0A0A0A", muted: "#737373", accent: "#0A0A0A" } },
];

/* ---------- rendering ---------- */

function Artwork({ brand, templateId, format }: { brand: Brand; templateId: TemplateId; format: Format }) {
  const frame = makeFrame(format.width, format.height);
  const el = getTemplate(templateId).render(brand, frame);
  return DEMO_WATERMARK ? withWatermark(el, brand, frame) : el;
}

/** Renders the artwork at full pixel size, visually scaled to `displayWidth`. */
function Scaled({
  brand,
  templateId,
  format,
  displayWidth,
  nodeRef,
}: {
  brand: Brand;
  templateId: TemplateId;
  format: Format;
  displayWidth: number;
  nodeRef?: (el: HTMLDivElement | null) => void;
}) {
  const k = displayWidth / format.width;
  return (
    <div style={{ width: displayWidth, height: format.height * k, overflow: "hidden", position: "relative" }}>
      <div style={{ transform: `scale(${k})`, transformOrigin: "0 0", width: format.width, height: format.height }}>
        <div ref={nodeRef} style={{ width: format.width, height: format.height, display: "flex" }}>
          <Artwork brand={brand} templateId={templateId} format={format} />
        </div>
      </div>
    </div>
  );
}

/* ---------- export helpers ---------- */

let fontCSSCache: string | null = null;

async function nodeToPngBlob(node: HTMLElement, format: Format): Promise<Blob> {
  if (fontCSSCache === null) fontCSSCache = await getFontEmbedCSS(node);
  const blob = await toBlob(node, {
    width: format.width,
    height: format.height,
    pixelRatio: 1,
    fontEmbedCSS: fontCSSCache,
    cacheBust: true,
  });
  if (!blob) throw new Error("Export failed");
  return blob;
}

function download(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "") || "launch";

function configSnippet(b: Brand): string {
  return `import type { Brand } from "@/launchframe/types";

const brand: Brand = ${JSON.stringify(b, null, 2)};

export default brand;
`;
}

/* ---------- UI ---------- */

function Field({
  label,
  value,
  onChange,
  textarea,
  maxLength = 120,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  textarea?: boolean;
  maxLength?: number;
}) {
  const cls =
    "w-full rounded-md border border-line bg-ink px-3 py-2 text-sm text-fg placeholder:text-dim focus:border-sage focus:outline-none";
  return (
    <label className="block">
      <span className="mb-1 block text-xs text-dim">{label}</span>
      {textarea ? (
        <textarea className={`${cls} resize-none`} rows={3} value={value} maxLength={maxLength} onChange={(e) => onChange(e.target.value)} />
      ) : (
        <input className={cls} value={value} maxLength={maxLength} onChange={(e) => onChange(e.target.value)} />
      )}
    </label>
  );
}

function ColorField({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <label className="flex items-center gap-2 rounded-md border border-line bg-ink px-2 py-1.5">
      <input
        type="color"
        aria-label={label}
        value={/^#[0-9a-f]{6}$/i.test(value) ? value : "#000000"}
        onChange={(e) => onChange(e.target.value.toUpperCase())}
        className="h-6 w-6 shrink-0 cursor-pointer rounded border-0 bg-transparent p-0"
      />
      <span className="flex min-w-0 flex-col">
        <span className="text-[10px] uppercase tracking-wider text-dim">{label}</span>
        <span className="font-mono text-xs text-fg">{value}</span>
      </span>
    </label>
  );
}

function Chip({ active, onClick, children, title }: { active: boolean; onClick: () => void; children: React.ReactNode; title?: string }) {
  return (
    <button
      type="button"
      title={title}
      onClick={onClick}
      aria-pressed={active}
      className={`rounded-md border px-3 py-1.5 text-xs transition-colors ${
        active ? "border-sage bg-sage text-ink" : "border-line bg-card text-fg hover:border-dim"
      }`}
    >
      {children}
    </button>
  );
}

export default function Studio() {
  const [brand, setBrand] = useState<Brand>(defaultBrand);
  const [templateId, setTemplateId] = useState<TemplateId>("spotlight");
  const [formatId, setFormatId] = useState<FormatId>("og");
  const [busy, setBusy] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [stageWidth, setStageWidth] = useState(720);

  const stageRef = useRef<HTMLDivElement>(null);
  const mainNode = useRef<HTMLDivElement | null>(null);
  const thumbNodes = useRef<Partial<Record<FormatId, HTMLDivElement | null>>>({});

  const format = getFormat(formatId);
  const set = useCallback(<K extends keyof Brand>(key: K, v: Brand[K]) => setBrand((b) => ({ ...b, [key]: v })), []);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => setStageWidth(Math.floor(entry.contentRect.width)));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2600);
    return () => clearTimeout(t);
  }, [toast]);

  // Keep tall formats from taking over the screen.
  const mainWidth = useMemo(() => {
    const maxH = 560;
    return Math.max(160, Math.min(stageWidth, Math.floor((maxH * format.width) / format.height)));
  }, [stageWidth, format]);

  const serverUrl = useMemo(() => {
    const p = new URLSearchParams({ template: templateId, format: formatId, title: brand.title, subtitle: brand.subtitle });
    return `/api/og?${p.toString()}`;
  }, [templateId, formatId, brand.title, brand.subtitle]);

  async function exportOne() {
    if (!mainNode.current) return;
    setBusy("png");
    try {
      const blob = await nodeToPngBlob(mainNode.current, format);
      download(blob, `${slug(brand.name)}-${templateId}-${format.id}-${format.width}x${format.height}.png`);
      setToast(`Saved ${format.label} PNG`);
    } catch {
      setToast("Export failed — try again");
    } finally {
      setBusy(null);
    }
  }

  async function exportAll() {
    setBusy("zip");
    try {
      const { default: JSZip } = await import("jszip");
      const zip = new JSZip();
      for (const f of FORMATS) {
        const node = thumbNodes.current[f.id];
        if (!node) continue;
        zip.file(`${slug(brand.name)}-${templateId}-${f.id}-${f.width}x${f.height}.png`, await nodeToPngBlob(node, f));
      }
      download(await zip.generateAsync({ type: "blob" }), `${slug(brand.name)}-${templateId}-launch-kit.zip`);
      setToast(`Saved ${FORMATS.length} images as ZIP`);
    } catch {
      setToast("Export failed — try again");
    } finally {
      setBusy(null);
    }
  }

  async function copyConfig() {
    try {
      await navigator.clipboard.writeText(configSnippet(brand));
      setToast("Config copied — paste into src/launchframe.config.ts");
    } catch {
      setToast("Clipboard blocked by browser");
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[340px_minmax(0,1fr)]">
      {/* Controls */}
      <aside className="flex flex-col gap-5 rounded-xl border border-line bg-card p-5">
        <section>
          <h3 className="mb-2 text-xs font-medium uppercase tracking-wider text-dim">Template</h3>
          <div className="flex flex-wrap gap-1.5">
            {TEMPLATES.map((t) => (
              <Chip key={t.id} active={t.id === templateId} onClick={() => setTemplateId(t.id)} title={t.description}>
                {t.name}
              </Chip>
            ))}
          </div>
        </section>

        <section className="flex flex-col gap-3">
          <h3 className="text-xs font-medium uppercase tracking-wider text-dim">Content</h3>
          <div className="grid grid-cols-[1fr_72px] gap-2">
            <Field label="Product name" value={brand.name} onChange={(v) => set("name", v)} maxLength={32} />
            <Field label="Logo" value={brand.logo} onChange={(v) => set("logo", v)} maxLength={3} />
          </div>
          <Field label="Headline" value={brand.title} onChange={(v) => set("title", v)} textarea maxLength={80} />
          <Field label="Subtitle" value={brand.subtitle} onChange={(v) => set("subtitle", v)} textarea maxLength={140} />
          <div className="grid grid-cols-2 gap-2">
            <Field label="Badge" value={brand.badge} onChange={(v) => set("badge", v)} maxLength={20} />
            <Field label="URL" value={brand.url} onChange={(v) => set("url", v)} maxLength={40} />
          </div>
          <details className="group rounded-md border border-line px-3 py-2">
            <summary className="cursor-pointer text-xs text-dim group-open:mb-3">More fields (points, stat, quote)</summary>
            <div className="flex flex-col gap-2">
              {brand.points.map((p, i) => (
                <Field
                  key={i}
                  label={`Point ${i + 1}`}
                  value={p}
                  maxLength={40}
                  onChange={(v) => {
                    const next = [...brand.points] as Brand["points"];
                    next[i] = v;
                    set("points", next);
                  }}
                />
              ))}
              <div className="grid grid-cols-2 gap-2">
                <Field label="Stat value" value={brand.statValue} onChange={(v) => set("statValue", v)} maxLength={12} />
                <Field label="Stat label" value={brand.statLabel} onChange={(v) => set("statLabel", v)} maxLength={48} />
              </div>
              <Field label="Quote" value={brand.quote} onChange={(v) => set("quote", v)} textarea maxLength={120} />
              <Field label="Quote author" value={brand.author} onChange={(v) => set("author", v)} maxLength={32} />
            </div>
          </details>
        </section>

        <section className="flex flex-col gap-3">
          <h3 className="text-xs font-medium uppercase tracking-wider text-dim">Colors</h3>
          <div className="flex flex-wrap gap-1.5">
            {PALETTES.map((p) => (
              <button
                key={p.name}
                type="button"
                onClick={() => setBrand((b) => ({ ...b, ...p.colors }))}
                className="flex items-center gap-1.5 rounded-md border border-line bg-ink px-2 py-1 text-xs text-fg hover:border-dim"
              >
                <span className="h-3 w-3 rounded-full border border-line" style={{ background: p.colors.background }} />
                <span className="h-3 w-3 rounded-full" style={{ background: p.colors.accent }} />
                {p.name}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-2">
            <ColorField label="Background" value={brand.background} onChange={(v) => set("background", v)} />
            <ColorField label="Text" value={brand.foreground} onChange={(v) => set("foreground", v)} />
            <ColorField label="Muted" value={brand.muted} onChange={(v) => set("muted", v)} />
            <ColorField label="Accent" value={brand.accent} onChange={(v) => set("accent", v)} />
          </div>
        </section>
      </aside>

      {/* Stage */}
      <div className="flex min-w-0 flex-col gap-4">
        <div className="flex flex-wrap gap-1.5">
          {FORMATS.map((f) => (
            <Chip key={f.id} active={f.id === formatId} onClick={() => setFormatId(f.id)} title={f.use}>
              {f.label} <span className="opacity-60">{f.width}×{f.height}</span>
            </Chip>
          ))}
        </div>

        <div ref={stageRef} className="flex w-full justify-center rounded-xl border border-line bg-card p-0">
          <div className="overflow-hidden rounded-lg shadow-[0_0_0_1px_rgba(255,255,255,0.06)]">
            <Scaled brand={brand} templateId={templateId} format={format} displayWidth={mainWidth} nodeRef={(el) => (mainNode.current = el)} />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={exportOne}
            disabled={busy !== null}
            className="rounded-md bg-sage px-4 py-2 text-sm font-medium text-ink transition-opacity hover:opacity-90 disabled:opacity-50"
          >
            {busy === "png" ? "Rendering…" : `Download PNG (${format.width}×${format.height})`}
          </button>
          <button
            type="button"
            onClick={exportAll}
            disabled={busy !== null}
            className="rounded-md border border-line bg-card px-4 py-2 text-sm text-fg transition-colors hover:border-dim disabled:opacity-50"
          >
            {busy === "zip" ? "Zipping…" : "Download all 8 formats (.zip)"}
          </button>
          <button
            type="button"
            onClick={copyConfig}
            className="rounded-md border border-line bg-card px-4 py-2 text-sm text-fg transition-colors hover:border-dim"
          >
            Copy config
          </button>
          <a
            href={serverUrl}
            target="_blank"
            rel="noreferrer"
            className="rounded-md px-3 py-2 text-sm text-dim underline-offset-4 hover:text-fg hover:underline"
          >
            Open server-rendered PNG ↗
          </a>
          <span role="status" aria-live="polite" className="text-xs text-sage">
            {toast}
          </span>
        </div>

        <p className="text-xs text-dim">{format.use}</p>

        {/* All formats at a glance — also used for the ZIP export */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {FORMATS.map((f) => {
            const w = f.height > f.width ? 90 : 160;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setFormatId(f.id)}
                className={`flex flex-col items-center gap-2 rounded-lg border p-3 transition-colors ${
                  f.id === formatId ? "border-sage" : "border-line hover:border-dim"
                } bg-card`}
              >
                <div className="flex h-[100px] items-center">
                  <div className="overflow-hidden rounded" style={{ maxHeight: 100 }}>
                    <Scaled
                      brand={brand}
                      templateId={templateId}
                      format={f}
                      displayWidth={Math.min(w, Math.floor((100 * f.width) / f.height))}
                      nodeRef={(el) => {
                        thumbNodes.current[f.id] = el;
                      }}
                    />
                  </div>
                </div>
                <span className="text-[11px] text-dim">{f.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
