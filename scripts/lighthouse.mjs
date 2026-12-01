#!/usr/bin/env node
/**
 * Lighthouse check (CLAUDE.md §11) on key pages, mobile settings (Lighthouse default: emulated
 * Moto G Power, slow 4G throttling). Fails if any page is below the targets.
 *
 * Usage: npm run build && npm run lighthouse
 * Lighthouse runs through npx (not a project dependency) using Playwright's Chromium.
 * Port 3000 is used so canonical URLs (localhost:3000 fallback) match the host being tested.
 *
 * CPU calibration: Lighthouse's default 4x CPU slowdown assumes a fast machine (benchmarkIndex ~1500),
 * i.e. an effective target of ~375. On slower machines 4x over-throttles and scores become meaningless.
 * We measure the machine's benchmarkIndex first and use multiplier = benchmarkIndex / 375 (clamped 1..4)
 * so the emulated device stays the same. Override with LH_CPU_MULTIPLIER=4 (e.g. in CI on fast runners).
 * The real reference remains PageSpeed Insights on the deployed site.
 */
import { spawn, spawnSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { chromium } from "@playwright/test";

const ROOT = process.cwd();
const PORT = 3000;
const BASE = `http://localhost:${PORT}`;
const OUT = join(ROOT, "lighthouse-reports");
const PAGES = process.env.LH_PAGES ? process.env.LH_PAGES.split(",") : ["/", "/services/automation", "/industries/hospitality", "/demos/whatsapp-ordering", "/contact", "/privacy-policy"];
const TARGETS = { performance: 95, accessibility: 95, "best-practices": 95, seo: 100 };

if (!existsSync(join(ROOT, ".next", "BUILD_ID"))) {
  console.error("No production build found. Run `npm run build` first.");
  process.exit(1);
}
mkdirSync(OUT, { recursive: true });

const server = spawn(process.execPath, [join(ROOT, "node_modules", "next", "dist", "bin", "next"), "start", "-p", String(PORT)], {
  cwd: ROOT,
  stdio: "ignore",
});

let failed = false;
try {
  let up = false;
  for (let i = 0; i < 60 && !up; i += 1) {
    try {
      await fetch(BASE);
      up = true;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 500));
    }
  }
  if (!up) throw new Error(`Server did not start on port ${PORT} (is something else using it?)`);

  const chromePath = chromium.executablePath();
  const runLighthouse = (page, file, multiplier) =>
    spawnSync(
      "npx",
      [
        "--yes",
        "lighthouse",
        `${BASE}${page}`,
        "--quiet",
        "--output=json",
        `--output-path="${file}"`,
        "--only-categories=performance,accessibility,best-practices,seo",
        '--chrome-flags="--headless=new --no-sandbox"',
        "--max-wait-for-load=60000",
        ...(multiplier ? [`--throttling.cpuSlowdownMultiplier=${multiplier}`] : []),
      ],
      {
        cwd: ROOT,
        shell: true,
        stdio: ["ignore", "ignore", "pipe"],
        timeout: 240_000, // never hang the whole run on one page
        env: { ...process.env, CHROME_PATH: chromePath },
      },
    );

  // Calibrate CPU throttling to this machine (see header comment).
  let multiplier = Number(process.env.LH_CPU_MULTIPLIER) || 0;
  if (!multiplier) {
    const probe = join(OUT, "_calibration.json");
    runLighthouse("/", probe);
    const benchmark = existsSync(probe) ? JSON.parse(readFileSync(probe, "utf8")).environment.benchmarkIndex : 1500;
    multiplier = Math.min(4, Math.max(1, Math.round((benchmark / 375) * 10) / 10));
    console.log(`Machine benchmarkIndex ${benchmark} → CPU slowdown ${multiplier}x (default 4x assumes ~1500).`);
  } else {
    console.log(`CPU slowdown ${multiplier}x (from LH_CPU_MULTIPLIER).`);
  }

  const rows = [];
  for (const page of PAGES) {
    const file = join(OUT, `${page === "/" ? "home" : page.slice(1).replace(/\//g, "_")}.json`);
    const result = runLighthouse(page, file, multiplier);
    if (!existsSync(file)) {
      console.error(`Lighthouse failed for ${page}:\n${result.stderr?.toString().slice(-2000)}`);
      failed = true;
      continue;
    }
    const report = JSON.parse(readFileSync(file, "utf8"));
    const score = (id) => Math.round((report.categories[id]?.score ?? 0) * 100);
    const audit = (id) => report.audits[id]?.displayValue ?? "";
    const row = {
      page,
      performance: score("performance"),
      accessibility: score("accessibility"),
      "best-practices": score("best-practices"),
      seo: score("seo"),
      LCP: audit("largest-contentful-paint"),
      CLS: audit("cumulative-layout-shift"),
      TBT: audit("total-blocking-time"),
    };
    rows.push(row);
    for (const [category, target] of Object.entries(TARGETS)) {
      if (row[category] < target) {
        failed = true;
        const failing = Object.values(report.audits)
          .filter((a) => report.categories[category].auditRefs.some((ref) => ref.id === a.id && ref.weight > 0) && a.score !== null && a.score < 0.9)
          .map((a) => `${a.id} (${a.displayValue ?? Math.round(a.score * 100)})`);
        console.error(`✗ ${page} ${category} ${row[category]} < ${target}: ${failing.join(", ")}`);
      }
    }
  }
  console.table(rows);
} catch (error) {
  console.error(String(error));
  failed = true;
} finally {
  server.kill();
}

console.log(failed ? "\n✗ Lighthouse targets not met (reports in lighthouse-reports/)." : "\n✓ All Lighthouse targets met.");
process.exit(failed ? 1 : 0);
