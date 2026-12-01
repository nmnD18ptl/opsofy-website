#!/usr/bin/env node
/**
 * Site integrity check (CLAUDE.md §10):
 *  1. Static: every "/images/..." path referenced in src/ exists in public/.
 *  2. Runtime: every page in sitemap.xml returns 200, and every internal link, image,
 *     og:image / twitter:image, icon, script and stylesheet referenced by those pages returns 200.
 *
 * Usage: npm run build && npm run check:site
 *   (set BASE_URL=http://host:port to check an already-running server instead of starting one)
 */
import { spawn } from "node:child_process";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const ROOT = process.cwd();
const PORT = Number(process.env.CHECK_PORT ?? 3210);
let base = process.env.BASE_URL?.replace(/\/$/, "");
const failures = [];
const fail = (message) => failures.push(message);

/* ---------- 1. Static image references ---------- */
function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? walk(path) : [path];
  });
}

const sourceFiles = walk(join(ROOT, "src")).filter((file) => /\.(tsx?|css|mdx?)$/.test(file));
let imageRefs = 0;
for (const file of sourceFiles) {
  const text = readFileSync(file, "utf8");
  for (const match of text.matchAll(/["'(`](\/images\/[^"'()`\s?#]+)/g)) {
    imageRefs += 1;
    if (!existsSync(join(ROOT, "public", match[1]))) fail(`Missing image ${match[1]} (referenced in ${relative(ROOT, file)})`);
  }
}
console.log(`Static: ${imageRefs} /images/ reference(s) checked in ${sourceFiles.length} source files.`);

/* ---------- 2. Runtime crawl ---------- */
let server;
async function startServer() {
  if (!existsSync(join(ROOT, ".next", "BUILD_ID"))) {
    console.error("No production build found. Run `npm run build` first.");
    process.exit(1);
  }
  base = `http://localhost:${PORT}`;
  server = spawn(process.execPath, [join(ROOT, "node_modules", "next", "dist", "bin", "next"), "start", "-p", String(PORT)], {
    cwd: ROOT,
    stdio: "ignore",
  });
  for (let i = 0; i < 60; i += 1) {
    try {
      await fetch(base);
      return;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 500));
    }
  }
  throw new Error("Server did not start");
}

const decode = (value) => value.replace(/&amp;/g, "&").replace(/&#x27;/g, "'").replace(/&quot;/g, '"');

/** Normalises any URL to a path on the server under test (handles absolute URLs using the configured site domain). */
function toLocal(raw, pageUrl) {
  const value = decode(raw.trim());
  if (!value || /^(mailto:|tel:|javascript:|data:|#)/.test(value)) return null;
  const url = new URL(value, pageUrl);
  const isLocalHost = url.hostname === "localhost" || url.origin === base;
  if (!isLocalHost) return { external: url.href };
  return { path: url.pathname + url.search };
}

function extractRefs(html) {
  const refs = [];
  for (const m of html.matchAll(/<(a|link)\b[^>]*\bhref="([^"]+)"/g)) refs.push({ kind: m[1] === "a" ? "link" : "asset", value: m[2] });
  for (const m of html.matchAll(/<(img|script|source)\b[^>]*\bsrc="([^"]+)"/g)) refs.push({ kind: "asset", value: m[2] });
  for (const m of html.matchAll(/\bsrcset="([^"]+)"/g))
    for (const part of m[1].split(",")) refs.push({ kind: "asset", value: part.trim().split(/\s+/)[0] });
  for (const m of html.matchAll(/<meta\b[^>]*(?:property|name)="(?:og:image|twitter:image)(?::url)?"[^>]*content="([^"]+)"/g))
    refs.push({ kind: "og", value: m[1] });
  return refs;
}

try {
  if (!base) await startServer();
  console.log(`Runtime: checking ${base}`);

  const robots = await fetch(`${base}/robots.txt`);
  if (robots.status !== 200) fail(`/robots.txt returned ${robots.status}`);

  const sitemap = await fetch(`${base}/sitemap.xml`);
  if (sitemap.status !== 200) throw new Error(`/sitemap.xml returned ${sitemap.status}`);
  const pages = [...(await sitemap.text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
  if (pages.length === 0) fail("sitemap.xml has no URLs");

  const checked = new Map(); // path -> status
  const externals = new Set();
  let ogImages = 0;

  async function status(path) {
    if (!checked.has(path)) {
      const response = await fetch(base + path, { redirect: "manual" });
      checked.set(path, response.status);
    }
    return checked.get(path);
  }

  for (const page of pages) {
    const response = await fetch(base + page);
    checked.set(page, response.status);
    if (response.status !== 200) {
      fail(`Page ${page} returned ${response.status}`);
      continue;
    }
    const html = await response.text();
    const refs = extractRefs(html);
    if (!refs.some((ref) => ref.kind === "og")) fail(`Page ${page} has no og:image`);
    for (const ref of refs) {
      const local = toLocal(ref.value, base + page);
      if (!local) continue;
      if (local.external) {
        externals.add(local.external);
        continue;
      }
      if (ref.kind === "og") ogImages += 1;
      const code = await status(local.path);
      if (code !== 200) fail(`${ref.kind === "link" ? "Broken link" : "Missing asset"} ${local.path} on ${page} (status ${code})`);
    }
  }

  const notFound = await fetch(`${base}/__check-site-missing-page__`);
  if (notFound.status !== 404) fail(`Unknown page returned ${notFound.status}, expected 404`);

  console.log(`Runtime: ${pages.length} pages, ${checked.size} unique URLs, ${ogImages} og/twitter image refs checked; ${externals.size} external link(s) not checked.`);
} catch (error) {
  fail(String(error));
} finally {
  server?.kill();
}

if (failures.length) {
  console.error(`\n✗ ${failures.length} problem(s):`);
  for (const message of failures) console.error(`  - ${message}`);
  process.exit(1);
}
console.log("\n✓ All pages, links and images OK.");
