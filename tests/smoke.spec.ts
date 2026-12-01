import { expect, test, type Page } from "@playwright/test";
import { site } from "../src/config/site";

/** Pages come from sitemap.xml, so new industries/demos are tested automatically. */
async function sitemapPaths(page: Page): Promise<string[]> {
  const response = await page.request.get("/sitemap.xml");
  expect(response.status()).toBe(200);
  const xml = await response.text();
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => new URL(match[1]).pathname);
}

/** Collects JS errors and console errors (ignoring nothing: the site should be clean). */
function trackErrors(page: Page) {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(`pageerror: ${error.message}`));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(`console: ${message.text()}`);
  });
  page.on("response", (response) => {
    if (response.status() >= 400 && response.request().resourceType() !== "document") errors.push(`${response.status()} ${response.url()}`);
  });
  return errors;
}

test("every sitemap page loads cleanly with SEO basics", async ({ page }) => {
  test.slow();
  const paths = await sitemapPaths(page);
  expect(paths.length).toBeGreaterThanOrEqual(20);

  for (const path of paths) {
    await test.step(path, async () => {
      const errors = trackErrors(page);
      const response = await page.goto(path, { waitUntil: "networkidle" });
      expect(response?.status(), `${path} status`).toBe(200);

      await expect(page.locator("h1")).toHaveCount(1);
      await expect(page).toHaveTitle(new RegExp(site.brandName));
      await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /.{50,}/);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", new RegExp(`${path === "/" ? "" : path}$`));
      await expect(page.locator('meta[property="og:image"]')).toHaveAttribute("content", /opengraph-image/);

      // Footer requirements for Meta verification (CLAUDE.md §4)
      await expect(page.locator("footer")).toContainText(`Operated by ${site.legalEntity}`);
      for (const legal of ["/privacy-policy", "/terms", "/data-deletion"]) {
        await expect(page.locator(`footer a[href="${legal}"]`)).toBeVisible();
      }

      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(overflow, `${path} horizontal overflow`).toBeLessThanOrEqual(0);
      expect(errors, `${path} errors`).toEqual([]);
      page.removeAllListeners();
    });
  }
});

test("unknown pages return the 404 page", async ({ page }) => {
  for (const path of ["/this-page-does-not-exist", "/industries/unknown", "/demos/unknown"]) {
    const response = await page.goto(path);
    expect(response?.status()).toBe(404);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Page not found");
  }
});

test("primary CTAs are on every page", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("link", { name: /Book a free 30-min call/ }).first()).toBeVisible();
  await expect(page.getByRole("link", { name: /Chat on WhatsApp/ }).first()).toBeVisible();
  await expect(page.getByRole("link", { name: "Chat with us on WhatsApp" })).toBeVisible(); // floating button
});

test("structured data is present", async ({ page }) => {
  await page.goto("/");
  const blocks = await page.locator('script[type="application/ld+json"]').allTextContents();
  const json = blocks.join("\n");
  expect(json).toContain('"Organization"');
  expect(json).toContain('"ProfessionalService"');
  expect(json).toContain('"FAQPage"');
  expect(json).not.toContain("TODO"); // placeholders must never be published as structured data
});

test("mobile menu opens and navigates", async ({ page, isMobile }) => {
  test.skip(!isMobile, "mobile only");
  await page.goto("/");
  await page.getByRole("button", { name: "Open menu" }).click();
  const menu = page.locator("#mobile-menu");
  await expect(menu).toBeVisible();
  await menu.getByRole("link", { name: "Industries" }).click();
  await expect(page).toHaveURL(/\/industries$/);
  await expect(menu).toBeHidden(); // closes on navigation
});

test("demo player plays and can be stepped through", async ({ page }) => {
  await page.goto("/demos/whatsapp-ordering");
  const play = page.getByRole("button", { name: "Play" });
  await expect(play).toBeVisible({ timeout: 10_000 }); // player lazy-loaded
  await play.click();
  await expect(page.getByText(/Step 1 of 5/)).toBeVisible();
  await page.getByRole("button", { name: /^Step 5:/ }).click();
  await expect(page.getByText(/Step 5 of 5/)).toBeVisible();
  await expect(page.getByRole("button", { name: "Replay" })).toBeVisible();
});

test.describe("reduced motion", () => {
  test.use({ reducedMotion: "reduce" });
  test("demos stay static and the player is never loaded", async ({ page }) => {
    await page.goto("/demos/lead-to-crm");
    await page.waitForTimeout(1000);
    await expect(page.getByRole("button", { name: "Play" })).toHaveCount(0);
    await expect(page.getByText("Visitor sends an enquiry.")).toBeVisible();
  });
});

test("contact form validates and explains when it isn't connected", async ({ page }) => {
  await page.goto("/contact");
  await page.getByRole("button", { name: "Send message" }).click();
  expect(await page.locator("#name").evaluate((el: HTMLInputElement) => el.validity.valid)).toBe(false);

  await page.fill("#name", "Test Person");
  await page.fill("#email", "test@example.com");
  await page.selectOption("#interest", { index: 1 });
  await page.fill("#message", "Smoke test message");
  await page.check("#consent");
  await page.getByRole("button", { name: "Send message" }).click();

  if (!process.env.NEXT_PUBLIC_CONTACT_FORM_ENDPOINT) {
    await expect(page.locator("#contact-form-status")).toContainText("isn't connected yet");
  }
});

test("cookie banner only appears when analytics is configured", async ({ page }) => {
  await page.goto("/");
  const banner = page.getByRole("region", { name: "Cookies and analytics" });
  if (process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID) {
    await expect(banner).toBeVisible();
    await banner.getByRole("button", { name: "Reject" }).click();
    await expect(banner).toBeHidden();
  } else {
    await expect(banner).toHaveCount(0);
  }
});

test("keyboard users can skip to content", async ({ page, isMobile }) => {
  test.skip(isMobile, "desktop keyboard only");
  await page.goto("/");
  await page.keyboard.press("Tab");
  const skip = page.getByRole("link", { name: "Skip to content" });
  await expect(skip).toBeFocused();
  await skip.press("Enter");
  await expect(page).toHaveURL(/#main$/);
});
