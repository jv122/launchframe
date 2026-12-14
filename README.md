![LaunchFrame](.github/banner.png)

# LaunchFrame

**Every launch image, from one config.**
8 templates × 8 formats — Open Graph, X/Twitter, LinkedIn, GitHub social preview, Product Hunt gallery, README banner, square and story — from a single brand file. Export PNGs from a local studio, or serve them live from Next.js.

> **License:** source-available. You may read and evaluate the code. Use in any personal or commercial project requires a
> license — one purchase covers unlimited projects. See [LICENSE.md](LICENSE.md).

---

## Contents

1. [What's in the box](#1-whats-in-the-box)
2. [Requirements](#2-requirements)
3. [Quick start (5 minutes)](#3-quick-start-5-minutes)
4. [Edit your brand](#4-edit-your-brand)
5. [Mode A — export PNGs with the studio](#5-mode-a--export-pngs-with-the-studio)
6. [Mode B — serve images live from your Next.js app](#6-mode-b--serve-images-live-from-your-nextjs-app)
7. [The `/api/og` endpoint](#7-the-apiog-endpoint)
8. [Where to upload each image](#8-where-to-upload-each-image)
9. [Add your own template](#9-add-your-own-template)
10. [Deploy](#10-deploy)
11. [Troubleshooting](#11-troubleshooting)
12. [FAQ](#12-faq)

---

## 1. What's in the box

```
launchframe/
├─ src/
│  ├─ launchframe.config.ts   ← YOUR BRAND. Edit this file.
│  ├─ launchframe/            ← The portable module (copy into any Next.js app)
│  │  ├─ types.ts             Brand / Format / Template types
│  │  ├─ formats.ts           The 8 sizes + adaptive layout math
│  │  ├─ templates.tsx        The 8 templates (Satori-safe JSX)
│  │  ├─ server.tsx           renderLaunchImage() → PNG via next/og
│  │  └─ watermark.tsx        Demo watermark (off by default)
│  ├─ components/Studio.tsx   The visual editor + PNG/ZIP export
│  └─ app/
│     ├─ page.tsx             Landing page + studio
│     ├─ api/og/route.tsx     Dynamic image endpoint
│     ├─ opengraph-image.tsx  Example: this site's own OG image
│     └─ twitter-image.tsx    Example: this site's own X image
├─ public/fonts/              Inter + JetBrains Mono (.woff, SIL OFL)
├─ .env.example
└─ README.md                  ← you are here
```

**Templates:** Minimal · Split · Spotlight · Blueprint · Terminal · Release · Milestone · Testimonial

**Formats:**

| Format | Size | Used for |
| --- | --- | --- |
| Open Graph | 1200×630 | `og:image` — Facebook, Slack, Discord, iMessage, WhatsApp |
| X / Twitter | 1200×675 | `twitter:image`, in-feed posts |
| LinkedIn | 1200×627 | Link shares, post images |
| GitHub social | 1280×640 | Repo → Settings → Social preview |
| Product Hunt | 1270×760 | Gallery images |
| README banner | 1280×320 | Top of `README.md` |
| Square | 1080×1080 | Instagram, LinkedIn carousel, Threads |
| Story | 1080×1920 | Stories, Reels/Shorts cover |

## 2. Requirements

- **Node.js 20.9 or newer.** Check with `node -v`. Get it from <https://nodejs.org> (choose "LTS").
- Any terminal (macOS Terminal, Windows PowerShell, VS Code terminal).
- No accounts, API keys or paid services.

## 3. Quick start (5 minutes)

1. **Unzip** `product-bundle.zip` somewhere you keep code, e.g. `~/code/launchframe`.
2. **Open a terminal in that folder.**
   - macOS: right-click the folder in Finder → *New Terminal at Folder*.
   - Windows: open the folder, click the address bar, type `powershell`, press Enter.
3. **Install dependencies** (one time, ~1 minute):

   ```bash
   npm install
   ```

4. **Start the studio:**

   ```bash
   npm run dev
   ```

5. Open **<http://localhost:3000>** and scroll to *Live studio*. Change the headline — the preview updates instantly.

That's it. Press `Ctrl + C` in the terminal to stop.

## 4. Edit your brand

Open `src/launchframe.config.ts`. Every field is commented:

```ts
const brand: Brand = {
  name: "Acme",                // product name
  logo: "A",                   // 1–2 characters or an emoji
  title: "Ship faster.",       // the big headline
  subtitle: "One line that says what it does.",
  badge: "v2.0",               // small pill — leave "" to hide
  url: "acme.dev",
  points: ["npm i acme", "Zero config", "MIT licensed"], // Release + Terminal templates
  statValue: "12,400",         // Milestone template
  statLabel: "developers",
  quote: "Acme saved our launch.",   // Testimonial template
  author: "Jane, CTO at Foo",
  background: "#0A0A0A",
  foreground: "#F5F5F5",
  muted: "#9A9A9A",
  accent: "#C2D3CD",
};
```

**Shortcut:** tweak everything visually in the studio, click **Copy config**, and paste over the contents of `src/launchframe.config.ts`.

Save the file — the dev server reloads automatically.

## 5. Mode A — export PNGs with the studio

Best if you just need image files (Product Hunt, GitHub settings, README, social posts).

1. `npm run dev` → <http://localhost:3000>
2. Pick a **template** (left panel) and a **format** (chips above the preview).
3. Click **Download PNG** for the current format, or **Download all 8 formats (.zip)** for the whole set.

Rendering happens in your browser; nothing is uploaded anywhere. The first export takes a few seconds while fonts are embedded; later exports are faster.

> Tip: the preview and the server renderer use the same fonts and the same JSX, so a PNG from the studio matches what `/api/og` produces.

## 6. Mode B — serve images live from your Next.js app

Best for blogs, docs, and SaaS pages where each URL needs its own image.

### 6.1 Copy the files

From this kit into your existing **Next.js App Router** project (Next 14+; tested on 16):

| Copy this | To your project |
| --- | --- |
| `src/launchframe/` (whole folder) | `src/launchframe/` |
| `src/launchframe.config.ts` | `src/launchframe.config.ts` |
| `public/fonts/` (whole folder) | `public/fonts/` |

If your project doesn't use a `src/` folder, put them at the project root and update the imports from `@/launchframe/...` to match your path alias.

Install the one helper package (it prevents server code from leaking into the browser):

```bash
npm install server-only
```

### 6.2 One image for the whole site

Create `app/opengraph-image.tsx`:

```tsx
import brand from "@/launchframe.config";
import { renderLaunchImage } from "@/launchframe/server";

export const alt = brand.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return renderLaunchImage({ brand, template: "spotlight", format: "og" });
}
```

Optionally `app/twitter-image.tsx` with `format: "x"` and `size = { width: 1200, height: 675 }`.

Next.js adds the `<meta property="og:image">` tags for you. Make sure `metadataBase` is set in your root layout so the URLs are absolute:

```ts
export const metadata = { metadataBase: new URL("https://your-domain.com") };
```

### 6.3 One image per page (blog posts, docs…)

`app/blog/[slug]/opengraph-image.tsx`:

```tsx
import brand from "@/launchframe.config";
import { renderLaunchImage } from "@/launchframe/server";
import { getPost } from "@/lib/posts"; // your own data function

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPost(slug);
  return renderLaunchImage({
    brand: { ...brand, title: post.title, subtitle: post.excerpt, badge: "Blog" },
    template: "minimal",
    format: "og",
  });
}
```

### 6.4 Make sure fonts ship to production

`renderLaunchImage` reads the `.woff` files from `public/fonts/`. Add this to `next.config.ts` so they're bundled with each image route (adjust the route names to yours):

```ts
const nextConfig = {
  outputFileTracingIncludes: {
    "/api/og": ["./public/fonts/*.woff"],
    "/opengraph-image": ["./public/fonts/*.woff"],
    "/blog/[slug]/opengraph-image": ["./public/fonts/*.woff"],
  },
};
```

## 7. The `/api/og` endpoint

Included at `src/app/api/og/route.tsx`. Any brand field can be overridden in the query string:

```
/api/og?template=release&format=github&title=v2.0%20is%20live&badge=New&accent=%23FF8A5B
```

| Param | Values |
| --- | --- |
| `template` | `minimal` `split` `spotlight` `grid` `terminal` `release` `stat` `quote` |
| `format` | `og` `x` `linkedin` `github` `producthunt` `readme` `square` `story` |
| text fields | `name` `logo` `title` `subtitle` `badge` `url` `statValue` `statLabel` `quote` `author` (max 160 chars) |
| colors | `background` `foreground` `muted` `accent` — hex, URL-encode `#` as `%23` (or omit it) |

Responses are sent with `Cache-Control: public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800`, so social crawlers hit the CDN, not your function.

Use it in metadata:

```ts
export const metadata = {
  openGraph: { images: ["/api/og?template=spotlight&title=Pricing"] },
};
```

## 8. Where to upload each image

- **GitHub social preview:** repo → *Settings* → *General* → *Social preview* → *Edit* → upload the 1280×640 PNG.
- **README banner:** commit the 1280×320 PNG (e.g. `.github/banner.png`) and add `![Banner](.github/banner.png)` as the first line of your README.
- **Product Hunt:** use 1270×760 as the first gallery image.
- **X / LinkedIn posts:** attach the 1200×675 / 1200×627 PNG directly, or let the link preview pull `og:image`.
- **Check your tags:** paste your URL into <https://www.opengraph.xyz> or LinkedIn's Post Inspector. Platforms cache previews — add `?v=2` to the URL to force a refresh.

## 9. Add your own template

A template is one object with a `render(brand, frame)` function that returns JSX. Add to `src/launchframe/templates.tsx`:

```tsx
const announcement: Template = {
  id: "announcement",
  name: "Announcement",
  description: "Big centered badge + headline",
  render: (b, f) => (
    <div
      style={{
        width: f.width, height: f.height, display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center", padding: f.pad,
        backgroundColor: b.background, color: b.foreground, fontFamily: "Inter",
      }}
    >
      <div style={{ display: "flex", fontSize: 28 * f.s, color: b.accent }}>{b.badge}</div>
      <div style={{ display: "flex", fontSize: 80 * f.s, fontWeight: 800, textAlign: "center" }}>{b.title}</div>
    </div>
  ),
};
```

Then:

1. Add `"announcement"` to the `TemplateId` union in `types.ts`.
2. Add `announcement` to the `TEMPLATES` array at the bottom of `templates.tsx`.

It appears in the studio and works in `/api/og?template=announcement` automatically.

**Rules (from Satori, the engine behind `next/og`):**

- Every element that has more than one child needs `display: "flex"`.
- Flexbox and absolute positioning only — no CSS grid, no `calc()`, no external stylesheets or Tailwind classes. Inline `style` only.
- Multiply sizes by `f.s` so the design scales across formats. Use `f.wide` (README banner) and `f.tall` (square/story) to hide or rearrange elements.
- Fonts available: `Inter` (400/600/800) and `JetBrains Mono` (400). To add another, drop its `.ttf`/`.otf`/`.woff` (not `.woff2`) into `public/fonts/`, register it in `server.tsx` and `globals.css`.

## 10. Deploy

**Vercel (free Hobby plan works for personal projects):**

```bash
npm i -g vercel
vercel --prod
```

**Anywhere else:** `npm run build && npm start` on any Node 20+ host (Railway, Fly, Render, a VPS). The studio alone also works purely locally — you never need to deploy it to export PNGs.

## 11. Troubleshooting

| Problem | Fix |
| --- | --- |
| `npm: command not found` | Install Node.js LTS from nodejs.org, then reopen the terminal. |
| `Port 3000 is in use` | Run `npm run dev -- -p 3001` and open <http://localhost:3001>. |
| Text looks like Times New Roman in the PNG | A font file is missing. Check `public/fonts/` has 4 `.woff` files, and (Mode B) `outputFileTracingIncludes` is set. |
| `Expected <div> to have explicit "display: flex"` | Your custom template has an element with 2+ children and no `display: "flex"`. Add it. |
| Image route returns 500 on Vercel but works locally | Fonts weren't traced into the function — add the route to `outputFileTracingIncludes` (§6.4). |
| Social preview still shows the old image | Platforms cache for days. Re-scrape in the platform's debugger, or change the URL (`?v=2`). |
| Long headline overflows | Templates shrink long titles automatically; past ~70 characters, shorten the copy. |
| Emoji logo shows as a box in the browser | Your OS lacks that emoji. The server renderer uses Twemoji and will be fine. |
| ZIP download does nothing | Your browser blocked multiple downloads/popups — allow downloads for `localhost`. |

## 12. FAQ

**Can I use it for client work?** Yes — unlimited personal and commercial projects. You may not resell or redistribute the kit itself (see LICENSE.md).

**Does it need Tailwind?** The studio/landing page uses Tailwind v4. The portable `src/launchframe/` module does not.

**Pages Router?** The studio needs the App Router. In a Pages Router app, you can still use `templates.tsx` with `@vercel/og` in an API route.

**Updates?** Re-download from the store page you bought from; your purchase includes future versions.

---

Fonts: Inter and JetBrains Mono, SIL Open Font License 1.1 (see `public/fonts/`).
