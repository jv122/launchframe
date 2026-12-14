import Studio from "@/components/Studio";
import { FORMATS } from "@/launchframe/formats";
import { TEMPLATES } from "@/launchframe/templates";

const CHECKOUT_URL = process.env.NEXT_PUBLIC_CHECKOUT_URL || "#checkout";
const PRICE = "$15";
const isExternal = CHECKOUT_URL.startsWith("http");

function Cta({ className = "" }: { className?: string }) {
  return (
    <a
      href={CHECKOUT_URL}
      {...(isExternal ? { target: "_blank", rel: "noopener" } : {})}
      className={`inline-flex items-center justify-center rounded-md bg-sage px-5 py-3 text-sm font-semibold text-ink transition-opacity hover:opacity-90 ${className}`}
    >
      Get Instant Access — {PRICE}
    </a>
  );
}

const STEPS = [
  { n: "01", t: "Edit one file", d: "Name, headline, colors, logo — in src/launchframe.config.ts or right in the studio." },
  { n: "02", t: "Export or serve", d: "Download all 8 sizes as a ZIP, or serve them live from /api/og and opengraph-image.tsx." },
  { n: "03", t: "Ship", d: "Paste into Product Hunt, GitHub settings, your README and <head>. Done before lunch." },
];

const INCLUDED = [
  ["8 templates", "Minimal, Split, Spotlight, Blueprint, Terminal, Release, Milestone, Testimonial."],
  ["8 formats", "Every template adapts to every size — wide banners, squares and 9:16 stories included."],
  ["Local studio", "The exact studio above, on your machine, watermark-free. PNG and one-click ZIP export."],
  ["Drop-in module", "Copy src/launchframe into any Next.js App Router app. Typed, zero runtime dependencies."],
  ["Fonts that work", "Inter + JetBrains Mono bundled as .woff (Satori can't read woff2). 120 KB total, under the 500 KB limit."],
  ["Production routes", "/api/og with query overrides, CDN cache headers, and opengraph-image / twitter-image examples."],
];

const FAQ = [
  [
    "What exactly do I download?",
    "A ZIP with a complete Next.js 16 + TypeScript + Tailwind v4 project: the studio, the src/launchframe module, the routes, fonts and a step-by-step README. Run npm install && npm run dev and you're in.",
  ],
  [
    "Do I need Next.js?",
    "Only for the live /api/og routes. The studio exports plain PNGs, so you can use the images on any site, README or platform.",
  ],
  [
    "Any monthly fees or API keys?",
    "No. Rendering happens in your browser or in your own Next.js app. Nothing calls a third-party service.",
  ],
  [
    "Can I use it for client work?",
    "Yes. One purchase covers unlimited personal and commercial projects, including client sites. Don't resell the kit itself.",
  ],
  [
    "Can I add my own templates?",
    "Yes — a template is one function that returns JSX. The README walks through adding one in about 20 lines.",
  ],
  ["Refunds?", "If it doesn't work for you, email within 14 days for a full refund."],
];

export default function Home() {
  return (
    <main className="flex-1">
      {/* Nav */}
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-5">
        <a href="#" className="flex items-center gap-2.5 text-sm font-semibold">
          <span className="flex h-7 w-7 items-center justify-center rounded-md bg-sage text-xs font-extrabold text-ink">L</span>
          LaunchFrame
        </a>
        <nav className="flex items-center gap-5 text-sm text-dim">
          <a href="#studio" className="hidden hover:text-fg sm:inline">
            Studio
          </a>
          <a href="#included" className="hidden hover:text-fg sm:inline">
            What&apos;s included
          </a>
          <a href="#faq" className="hidden hover:text-fg sm:inline">
            FAQ
          </a>
          <a href={CHECKOUT_URL} className="rounded-md border border-line px-3 py-1.5 text-fg hover:border-dim">
            Buy {PRICE}
          </a>
        </nav>
      </header>

      {/* Hero */}
      <section className="mx-auto w-full max-w-6xl px-5 pb-12 pt-14 sm:pt-20">
        <p className="mb-5 inline-flex rounded-full border border-line px-3 py-1 text-xs text-dim">
          {TEMPLATES.length} templates · {FORMATS.length} formats · one config
        </p>
        <h1 className="max-w-3xl text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl">
          Every launch image, <span className="text-sage">from one config.</span>
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-dim">
          Open Graph, X, LinkedIn, GitHub social preview, Product Hunt gallery, README banner, square and story — designed once,
          exported in seconds, served by Next.js when you need them live.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Cta />
          <a href="#studio" className="text-sm text-dim underline-offset-4 hover:text-fg hover:underline">
            Try the studio first ↓
          </a>
        </div>
        <p className="mt-4 text-xs text-dim">One-time payment. Unlimited projects. No subscription, no API keys.</p>
      </section>

      {/* Studio */}
      <section id="studio" className="mx-auto w-full max-w-6xl scroll-mt-6 px-5 py-10">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">Live studio</h2>
            <p className="mt-1 text-sm text-dim">Type your own product. Everything renders in your browser — nothing is uploaded.</p>
          </div>
          <p className="text-xs text-dim">Demo exports carry a small watermark. Your copy doesn&apos;t.</p>
        </div>
        <Studio />
      </section>

      {/* How */}
      <section className="mx-auto w-full max-w-6xl px-5 py-16">
        <div className="grid gap-4 sm:grid-cols-3">
          {STEPS.map((s) => (
            <div key={s.n} className="rounded-xl border border-line bg-card p-6">
              <p className="font-mono text-xs text-sage">{s.n}</p>
              <h3 className="mt-3 font-semibold">{s.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-dim">{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Included */}
      <section id="included" className="mx-auto w-full max-w-6xl scroll-mt-6 px-5 py-16">
        <h2 className="text-2xl font-bold tracking-tight">What&apos;s in the kit</h2>
        <div className="mt-8 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {INCLUDED.map(([t, d]) => (
            <div key={t} className="bg-card p-6">
              <h3 className="font-semibold">{t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-dim">{d}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <div className="rounded-xl border border-line bg-card p-6">
            <h3 className="text-sm font-semibold">Formats</h3>
            <ul className="mt-4 divide-y divide-line text-sm">
              {FORMATS.map((f) => (
                <li key={f.id} className="flex items-center justify-between gap-4 py-2.5">
                  <span>{f.label}</span>
                  <span className="text-right font-mono text-xs text-dim">
                    {f.width}×{f.height}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl border border-line bg-card p-6">
            <h3 className="text-sm font-semibold">Drop it into any Next.js app</h3>
            <pre className="mt-4 overflow-x-auto rounded-lg bg-ink p-4 font-mono text-xs leading-relaxed text-dim">
              <code>
                <span className="text-sage">{"// app/blog/[slug]/opengraph-image.tsx"}</span>
                {`
import { renderLaunchImage } from "@/launchframe/server";
import brand from "@/launchframe.config";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image({ params }) {
  const { slug } = await params;
  const post = await getPost(slug);
  return renderLaunchImage({
    brand: { ...brand, title: post.title },
    template: "minimal",
    format: "og",
  });
}`}
              </code>
            </pre>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="checkout" className="mx-auto w-full max-w-6xl scroll-mt-6 px-5 py-16">
        <div className="mx-auto max-w-md rounded-2xl border border-line bg-card p-8 text-center">
          <p className="text-xs uppercase tracking-wider text-dim">LaunchFrame kit</p>
          <p className="mt-3 text-5xl font-extrabold tracking-tight">{PRICE}</p>
          <p className="mt-1 text-sm text-dim">one-time · unlimited projects</p>
          <ul className="mt-6 space-y-2 text-left text-sm">
            {[
              "Full Next.js 16 source (TypeScript, Tailwind v4)",
              "8 templates × 8 formats",
              "Watermark-free local studio + ZIP export",
              "Drop-in src/launchframe module",
              "/api/og + opengraph-image examples",
              "Beginner-proof README, free updates",
            ].map((x) => (
              <li key={x} className="flex gap-2.5">
                <span className="text-sage">✓</span>
                <span className="text-fg">{x}</span>
              </li>
            ))}
          </ul>
          <Cta className="mt-8 w-full" />
          <p className="mt-3 text-xs text-dim">Instant download · 14-day refund</p>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="mx-auto w-full max-w-3xl scroll-mt-6 px-5 py-16">
        <h2 className="text-2xl font-bold tracking-tight">FAQ</h2>
        <div className="mt-6 divide-y divide-line border-y border-line">
          {FAQ.map(([q, a]) => (
            <details key={q} className="group py-4">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium">
                {q}
                <span className="text-dim transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-dim">{a}</p>
            </details>
          ))}
        </div>
      </section>

      <footer className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-3 border-t border-line px-5 py-8 text-xs text-dim">
        <span>© 2026 LaunchFrame</span>
        <span>Fonts: Inter & JetBrains Mono (SIL OFL 1.1)</span>
      </footer>
    </main>
  );
}
