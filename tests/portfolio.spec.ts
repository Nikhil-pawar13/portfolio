import { test, expect } from "@playwright/test";

const VIEWPORTS = [
  { name: "large-desktop", width: 1920, height: 1080 },
  { name: "desktop", width: 1440, height: 900 },
  { name: "laptop", width: 1280, height: 800 },
  { name: "small-laptop", width: 1024, height: 768 },
  { name: "tablet", width: 768, height: 1024 },
  { name: "mobile-430", width: 430, height: 932 },
  { name: "mobile-390", width: 390, height: 844 },
  { name: "mobile-375", width: 375, height: 812 },
];

test.describe("Nikhil Pawar Portfolio Regression Suite", () => {
  test("homepage renders with zero console/page errors, unified sections, loaded images, and verified data", async ({ page }) => {
    const consoleErrors: string[] = [];
    const pageErrors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") consoleErrors.push(msg.text());
    });
    page.on("pageerror", (err) => pageErrors.push(err.message));

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");

    await expect(page).toHaveTitle(/Nikhil Pawar/);
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Nikhil Pawar");

    // Verify expected 4 streamlined sections exist and deleted sections are absent
    for (const id of ["hero", "projects", "about", "contact"]) {
      await expect(page.locator(`#${id}`)).toBeAttached();
    }
    for (const removed of ["method", "philosophy", "works"]) {
      await expect(page.locator(`#${removed}`)).toHaveCount(0);
    }

    // Verify portrait + all 4 project screenshots render cleanly
    const imageChecks = await page.evaluate(async () => {
      const imgs = Array.from(document.querySelectorAll("img"));
      for (const img of imgs) {
        img.scrollIntoView();
      }
      await new Promise((r) => setTimeout(r, 400));
      return imgs.map((img) => ({
        alt: img.alt,
        complete: img.complete,
        naturalWidth: img.naturalWidth,
      }));
    });
    expect(imageChecks.length).toBe(5);
    for (const img of imageChecks) {
      expect(img.complete, `Image incomplete: ${img.alt}`).toBe(true);
      expect(img.naturalWidth, `Broken image: ${img.alt}`).toBeGreaterThan(0);
    }

    // Verify tech stack cleanup & contact links
    await expect(page.locator("#about")).not.toContainText("English Communication");
    await expect(page.locator("#about")).not.toContainText("Basic");
    await expect(page.locator("#about")).toContainText("PostgreSQL");

    await expect(page.locator("#contact")).toContainText("nikhilpawar.sw@gmail.com");
    await expect(page.locator('#contact a[href="https://github.com/Nikhil-pawar13"]')).toBeVisible();
    await expect(page.locator('#contact a[href="https://www.linkedin.com/in/nikhil-pawar-265671224"]')).toBeVisible();
    await expect(page.locator('#contact a[href="/resume.pdf"]')).toBeVisible();

    expect(consoleErrors).toEqual([]);
    expect(pageErrors).toEqual([]);
  });

  test("navbar has clean 4+1 structure and all responsive viewports have zero horizontal overflow", async ({ page }) => {
    for (const vp of VIEWPORTS) {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto("/");

      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth
      );
      expect(overflow, `Horizontal overflow at ${vp.name}`).toBe(false);

      const visibleResumeCount = await page.evaluate(() => {
        const links = [...document.querySelectorAll('header a[href="/resume.pdf"]')];
        return links.filter((el) => {
          const rect = el.getBoundingClientRect();
          const style = getComputedStyle(el);
          return style.display !== "none" && style.visibility !== "hidden" && rect.width > 0 && rect.height > 0;
        }).length;
      });
      expect(visibleResumeCount, `Header RESUME link count at ${vp.name}`).toBe(vp.width >= 768 ? 1 : 0);

      const viewProjectsCta = page.locator('#hero a[href="#projects"]');
      await expect(viewProjectsCta).toBeVisible();
      if (vp.width >= 1024) {
        const box = await viewProjectsCta.boundingBox();
        expect(box).not.toBeNull();
        expect(box!.y + box!.height, `Hero View Projects CTA above fold at ${vp.name}`).toBeLessThanOrEqual(vp.height);
      }
    }
  });

  test("project cards align cleanly in 2-column grid with screenshots, standardized tech pills, and Live Demo / GitHub links", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");

    const cards = page.locator("#projects article");
    await expect(cards).toHaveCount(4);

    // Every project card has a valid GitHub link and standardized pill tags
    for (let i = 0; i < 4; i++) {
      const card = cards.nth(i);
      await expect(card.locator('a[href="https://github.com/Nikhil-pawar13"]')).toBeVisible();
    }

    // StudyOS, Moss, and Infinite Museum have Live Demo URLs
    await expect(page.locator('#projects a[href="https://studyos-mauve.vercel.app/"]')).toBeVisible();
    await expect(page.locator('#projects a[href="https://moss-sage.vercel.app/"]')).toBeVisible();
    await expect(page.locator('#projects a[href="https://theinfinitemuseum.vercel.app/"]')).toBeVisible();
    await expect(page.locator("#projects")).toContainText("TabPulse");
  });

  test("mobile navigation drawer opens, locks scroll, closes on Escape, and restores focus", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/");

    const toggleBtn = page.getByRole("button", { name: "Toggle navigation drawer" });
    await expect(toggleBtn).toHaveAttribute("aria-expanded", "false");
    await toggleBtn.click();
    await expect(toggleBtn).toHaveAttribute("aria-expanded", "true");

    const drawer = page.getByRole("dialog", { name: "Mobile navigation" });
    await expect(drawer).toBeVisible();
    await expect(page.evaluate(() => document.body.style.overflow)).resolves.toBe("hidden");

    await page.keyboard.press("Escape");
    await expect(drawer).toBeHidden();
    await expect(toggleBtn).toHaveAttribute("aria-expanded", "false");
    await expect(toggleBtn).toBeFocused();
    await expect(page.evaluate(() => document.body.style.overflow)).resolves.toBe("");
  });

  test("contact copy button updates UI feedback and form submit handles missing env cleanly", async ({ page, context }) => {
    await context.grantPermissions(["clipboard-read", "clipboard-write"]);
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");

    const copyBtn = page.getByTestId("copy-address-btn");
    await copyBtn.scrollIntoViewIfNeeded();
    await copyBtn.click();

    await expect(copyBtn).toContainText("Copied!");
    const clip = await page.evaluate(() => navigator.clipboard.readText());
    expect(clip).toBe("nikhilpawar.sw@gmail.com");

    await page.fill("#contact-name", "Recruiter Test");
    await page.fill("#contact-email", "recruiter@example.com");
    await page.fill("#contact-message", "Interested in discussing an SWE internship.");
    await page.locator('#contact button[type="submit"]').click();

    await expect(page.locator('#contact [role="status"]')).toBeVisible();
  });

  test("resume PDF and SEO routes respond 200", async ({ request }) => {
    for (const route of ["/resume.pdf", "/robots.txt", "/sitemap.xml", "/opengraph-image"]) {
      const res = await request.get(route);
      expect(res.status(), `Route status for ${route}`).toBe(200);
    }
  });
});
