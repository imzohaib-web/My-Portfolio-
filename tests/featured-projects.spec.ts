import { test, expect, type Page } from "@playwright/test";
import path from "node:path";
import fs from "node:fs";

const SCREENSHOT_DIR = process.env.AUDIT_SCREENSHOT_DIR || "";

async function saveShot(page: Page, name: string, fullPage = false) {
  if (!SCREENSHOT_DIR) return;
  fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });
  await page.screenshot({
    path: path.join(SCREENSHOT_DIR, `${name}.png`),
    fullPage,
  });
}

function attachErrorListeners(page: Page) {
  const consoleErrors: string[] = [];
  const pageErrors: string[] = [];
  const failedRequests: string[] = [];

  page.on("console", (msg) => {
    if (msg.type() === "error") {
      const text = msg.text();
      // Ignore unrelated 404s from other sections; project assets are verified explicitly
      if (!text.includes("404 (Not Found)")) {
        consoleErrors.push(text);
      }
    }
  });
  page.on("pageerror", (err) => {
    pageErrors.push(err.message);
  });
  page.on("response", (res) => {
    if (res.status() >= 400 && !res.url().includes("/experience/")) {
      failedRequests.push(`${res.status()} ${res.url()}`);
    }
  });

  return { consoleErrors, pageErrors, failedRequests };
}

test.describe("Featured Projects Section Audit & Regression", () => {
  test("Desktop (1440x900) GSAP ScrollTrigger pinned sequence, counter, pills, and CTA", async ({
    page,
  }) => {
    const errors = attachErrorListeners(page);
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/", { waitUntil: "networkidle" });

    // No horizontal overflow
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth
    );
    expect(overflow).toBe(false);

    // Scroll to the start of #projects pin-spacer
    const stRange = await page.evaluate(() => {
      const spacer = document.querySelector("#projects .pin-spacer") as HTMLElement | null;
      if (!spacer) return { top: 0, height: 0 };
      const rect = spacer.getBoundingClientRect();
      return { top: rect.top + window.scrollY, height: spacer.offsetHeight };
    });
    expect(stRange.height).toBeGreaterThan(1500);

    await page.evaluate(
      (y) => window.scrollTo({ top: y, behavior: "instant" }),
      stRange.top
    );
    await page.waitForTimeout(1200);

    // Verify GSAP created a pin-spacer on desktop
    const pinSpacerCount = await page.locator("#projects .pin-spacer").count();
    expect(pinSpacerCount).toBe(1);

    // Slide 1: CareerPilot AI
    await expect(
      page.locator("#projects").getByRole("heading", { name: "CareerPilot AI" })
    ).toBeVisible();
    await expect(page.locator("#projects").getByText("01", { exact: true }).first()).toBeVisible();
    await saveShot(page, "desktop-1440-project-1");

    // Verify image loaded and aspect ratio is preserved
    const img1 = page
      .locator("#projects img[alt*='CareerPilot']")
      .first();
    await expect(img1).toBeVisible();
    const img1Metrics = await img1.evaluate((el: HTMLImageElement) => {
      const rect = el.getBoundingClientRect();
      return {
        complete: el.complete,
        naturalWidth: el.naturalWidth,
        naturalHeight: el.naturalHeight,
        renderedWidth: rect.width,
        renderedHeight: rect.height,
      };
    });
    expect(img1Metrics.complete).toBe(true);
    expect(img1Metrics.naturalWidth).toBeGreaterThan(0);

    // Scroll to ~50% of pinned distance -> Project 2 (FBISE Adaptive Learning Path)
    await page.evaluate(
      (y) => window.scrollTo({ top: y, behavior: "instant" }),
      stRange.top + (stRange.height - 900) * 0.5
    );
    await page.waitForTimeout(1200);
    await expect(
      page.locator("#projects").getByRole("heading", { name: "FBISE Adaptive Learning Path" })
    ).toBeVisible();
    await saveShot(page, "desktop-1440-project-2");

    // Verify page refresh in the middle of the section re-initializes ScrollTrigger cleanly
    await page.reload({ waitUntil: "networkidle" });
    await page.waitForTimeout(500);
    await expect(page.locator("#projects .pin-spacer")).toHaveCount(1);

    // Scroll to 100% of pinned distance -> Project 3 (AI Job Hunting Agents)
    await page.evaluate(
      (y) => window.scrollTo({ top: y, behavior: "instant" }),
      stRange.top + (stRange.height - 900)
    );
    await page.waitForTimeout(1200);
    await expect(
      page.locator("#projects").getByRole("heading", { name: "AI Job Hunting Agents" })
    ).toBeVisible();
    await saveShot(page, "desktop-1440-project-3");

    // Capture mid-transition layered card stack (between Project 1 and 2)
    await page.evaluate(
      (y) => window.scrollTo({ top: y, behavior: "instant" }),
      stRange.top + (stRange.height - 900) * 0.35
    );
    await page.waitForTimeout(1200);
    await saveShot(page, "desktop-1440-stack-transition");

    // Scroll upward back to Project 1 to verify reverse sequence
    await page.evaluate(
      (y) => window.scrollTo({ top: y, behavior: "instant" }),
      stRange.top
    );
    await page.waitForTimeout(1200);
    await expect(
      page.locator("#projects").getByRole("heading", { name: "CareerPilot AI" })
    ).toBeVisible();

    // Click navigation pill 02
    await page
      .getByRole("tab", { name: /Show project 2|Jump to project 2/i })
      .click();
    await page.waitForTimeout(1400);
    await expect(
      page.locator("#projects").getByRole("heading", { name: "FBISE Adaptive Learning Path" })
    ).toBeVisible();

    // Scroll past pinned section to View All Projects CTA
    const ctaLink = page.getByRole("link", { name: /View All Projects/i });
    await ctaLink.scrollIntoViewIfNeeded();
    await expect(ctaLink).toBeVisible();
    await saveShot(page, "desktop-1440-cta");

    // Click CTA and verify navigation to /projects
    await ctaLink.click();
    await page.waitForURL("**/projects");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();

    expect(errors.consoleErrors).toEqual([]);
    expect(errors.pageErrors).toEqual([]);
    expect(errors.failedRequests).toEqual([]);
  });

  test("Desktop viewports (1366x768, 1536x864, 1920x1080) fit all 3 projects in 100dvh and auto-hide navbar", async ({
    page,
  }) => {
    const viewports = [
      { name: "1366x768", width: 1366, height: 768 },
      { name: "1536x864", width: 1536, height: 864 },
      { name: "1920x1080", width: 1920, height: 1080 },
    ];

    const expectedProjects = [
      { title: "CareerPilot AI", ratio: 0 },
      { title: "FBISE Adaptive Learning Path", ratio: 0.5 },
      { title: "AI Job Hunting Agents", ratio: 1 },
    ];

    for (const vp of viewports) {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto("/", { waitUntil: "networkidle" });

      const stRange = await page.evaluate(() => {
        const spacer = document.querySelector("#projects .pin-spacer") as HTMLElement | null;
        if (!spacer) return { top: 0, height: 0 };
        const rect = spacer.getBoundingClientRect();
        return { top: rect.top + window.scrollY, height: spacer.offsetHeight };
      });
      expect(stRange.height).toBeGreaterThan(1000);

      for (let i = 0; i < expectedProjects.length; i++) {
        const { title, ratio } = expectedProjects[i];
        await page.evaluate(
          (y) => window.scrollTo({ top: y, behavior: "instant" }),
          stRange.top + (stRange.height - vp.height) * ratio
        );
        await page.waitForTimeout(1200);

        // Navbar should auto-hide while #projects occupies the middle of the viewport
        const headerBox = await page.getByRole("banner").boundingBox();
        expect(headerBox).not.toBeNull();
        if (headerBox) {
          expect(headerBox.y + headerBox.height).toBeLessThanOrEqual(20);
        }

        // Heading must be visible and not covered
        const heading = page.locator("#projects-heading");
        const headingBox = await heading.boundingBox();
        expect(headingBox).not.toBeNull();
        if (headingBox) {
          expect(headingBox.y).toBeGreaterThanOrEqual(0);
        }

        // Active project title and CTA button must fit completely inside the viewport height
        const activeTitle = page.locator("#projects").getByRole("heading", { name: title });
        await expect(activeTitle).toBeVisible();

        // Verify CareerPilot AI has Live Demo and GitHub links, while others only have GitHub
        const liveDemoLink = page
          .locator("#projects")
          .getByRole("link", { name: new RegExp(`Open ${title} live demo`, "i") });
        if (title === "CareerPilot AI") {
          await expect(liveDemoLink).toBeVisible();
          await expect(liveDemoLink).toHaveAttribute(
            "href",
            "https://career-pilot-ai-lemon-eight.vercel.app/"
          );
          await expect(liveDemoLink).toHaveAttribute("target", "_blank");
          await expect(liveDemoLink).toHaveAttribute("rel", "noopener noreferrer");
        } else {
          await expect(liveDemoLink).toHaveCount(0);
        }

        const githubLink = page
          .locator("#projects")
          .getByRole("link", { name: new RegExp(`View ${title} on GitHub`, "i") });
        await expect(githubLink).toBeVisible();
        await expect(githubLink).toHaveAttribute("target", "_blank");
        await expect(githubLink).toHaveAttribute("rel", "noopener noreferrer");

        const caseStudyBtn = page
          .locator("#projects")
          .getByRole("link", { name: /View Case Study/i })
          .first();
        const btnBox = await caseStudyBtn.boundingBox();
        expect(btnBox).not.toBeNull();
        if (btnBox) {
          expect(btnBox.y).toBeGreaterThanOrEqual(0);
          expect(btnBox.y + btnBox.height).toBeLessThanOrEqual(vp.height);
        }

        // Verify details/buttons appear ABOVE the bottom image
        const imgBox = await page
          .locator(`#projects img[alt*="${title.split(" ")[0]}"]`)
          .first()
          .boundingBox();
        expect(imgBox).not.toBeNull();
        if (btnBox && imgBox) {
          expect(btnBox.y + btnBox.height).toBeLessThanOrEqual(imgBox.y + 8);
        }

        if (vp.name === "1366x768" || vp.name === "1920x1080") {
          await saveShot(page, `desktop-${vp.name}-project-${i + 1}`);
        }
      }

      // Moving mouse near top reveals navbar
      await page.mouse.move(vp.width / 2, 24);
      await page.waitForTimeout(350);
      const revealedBox = await page.getByRole("banner").boundingBox();
      expect(revealedBox).not.toBeNull();
      if (revealedBox) {
        expect(revealedBox.y).toBeGreaterThanOrEqual(0);
      }
    }
  });

  test("Tablet (768x1024) and Mobile (390x844, 375x812) vertical layout, image ordering, and aspect ratio", async ({
    page,
  }) => {
    const viewports = [
      { name: "tablet-768", width: 768, height: 1024 },
      { name: "mobile-390", width: 390, height: 844 },
      { name: "mobile-375", width: 375, height: 812 },
    ];

    for (const vp of viewports) {
      const errors = attachErrorListeners(page);
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto("/", { waitUntil: "networkidle" });

      // No pinning on tablet/mobile
      const pinSpacerCount = await page.locator("#projects .pin-spacer").count();
      expect(pinSpacerCount).toBe(0);

      // No horizontal overflow
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth
      );
      expect(overflow).toBe(false);

      const articles = page.locator("#projects article");
      await expect(articles).toHaveCount(3);

      const expectedTitles = [
        "CareerPilot AI",
        "FBISE Adaptive Learning Path",
        "AI Job Hunting Agents",
      ];

      for (let i = 0; i < 3; i++) {
        const article = articles.nth(i);
        await article.scrollIntoViewIfNeeded();
        await page.waitForTimeout(350);

        const heading = article.getByRole("heading", { name: expectedTitles[i] });
        await expect(heading).toBeVisible();

        const img = article.locator("img");
        await expect(img).toBeVisible();

        const metrics = await img.evaluate((el: HTMLImageElement) => {
          const r = el.getBoundingClientRect();
          return {
            complete: el.complete,
            naturalWidth: el.naturalWidth,
            naturalHeight: el.naturalHeight,
            width: r.width,
            height: r.height,
            top: r.top,
            bottom: r.bottom,
            left: r.left,
            right: r.right,
          };
        });

        expect(metrics.complete).toBe(true);
        expect(metrics.naturalWidth).toBeGreaterThan(0);
        expect(metrics.left).toBeGreaterThanOrEqual(0);
        expect(metrics.right).toBeLessThanOrEqual(vp.width + 1);

        // Verify action button is visible, within viewport width, and ABOVE the image
        const cta = article.getByRole("link", { name: /View Case Study/i });
        await expect(cta).toBeVisible();
        const ctaBox = await cta.boundingBox();
        expect(ctaBox).not.toBeNull();
        if (ctaBox) {
          expect(ctaBox.x + ctaBox.width).toBeLessThanOrEqual(vp.width);
          expect(ctaBox.height).toBeGreaterThanOrEqual(36);
          expect(ctaBox.y + ctaBox.height).toBeLessThanOrEqual(metrics.top + 8);
        }

        // Verify heading appears ABOVE image
        const headingBox = await heading.boundingBox();
        expect(headingBox).not.toBeNull();
        if (headingBox) {
          expect(headingBox.y + headingBox.height).toBeLessThanOrEqual(metrics.top + 8);
        }

        if (vp.name === "mobile-390" && i === 0) {
          await saveShot(page, `${vp.name}-project-1`);
        }
      }

      if (vp.name === "tablet-768") {
        await page.locator("#projects").scrollIntoViewIfNeeded();
        await page.waitForTimeout(350);
        await saveShot(page, "tablet-768-projects");
      }

      expect(errors.failedRequests).toEqual([]);
      expect(errors.consoleErrors).toEqual([]);
      expect(errors.pageErrors).toEqual([]);
    }
  });

  test("Reduced motion disables desktop pinning and shows vertical stack", async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/", { waitUntil: "networkidle" });

    const pinSpacerCount = await page.locator("#projects .pin-spacer").count();
    expect(pinSpacerCount).toBe(0);

    await expect(page.locator("#projects article")).toHaveCount(3);
  });
});
