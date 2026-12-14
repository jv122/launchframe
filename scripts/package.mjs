// Builds ./release/product-bundle.zip — the exact buyer deliverable.
// Usage: npm run package
import { readdir, readFile, mkdir, writeFile, stat } from "node:fs/promises";
import { join, relative, sep } from "node:path";
import JSZip from "jszip";

const ROOT = process.cwd();
const OUT_DIR = join(ROOT, "release");
const OUT = join(OUT_DIR, "product-bundle.zip");
const PREFIX = "launchframe/";

// Never ship these.
const EXCLUDE_DIRS = new Set([".git", "node_modules", ".next", ".vercel", "release", ".qa-renders", "out", "coverage", ".claude"]);
const EXCLUDE_FILES = new Set(["STRATEGY.md", "next-env.d.ts", "tsconfig.tsbuildinfo"]);
const isEnvFile = (name) => name.startsWith(".env") && name !== ".env.example";

async function walk(dir, files = []) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      if (!EXCLUDE_DIRS.has(entry.name)) await walk(full, files);
    } else if (!EXCLUDE_FILES.has(entry.name) && !isEnvFile(entry.name)) {
      files.push(full);
    }
  }
  return files;
}

const files = await walk(ROOT);
const zip = new JSZip();
for (const file of files) {
  const rel = relative(ROOT, file).split(sep).join("/");
  zip.file(PREFIX + rel, await readFile(file), { date: new Date("2026-12-14T00:00:00Z") });
}

await mkdir(OUT_DIR, { recursive: true });
await writeFile(OUT, await zip.generateAsync({ type: "nodebuffer", compression: "DEFLATE", compressionOptions: { level: 9 } }));
const { size } = await stat(OUT);
console.log(`✓ ${files.length} files → ${relative(ROOT, OUT)} (${(size / 1024).toFixed(1)} KB)`);
