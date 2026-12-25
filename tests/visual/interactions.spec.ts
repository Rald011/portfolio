import { expect, test, type Page } from "@playwright/test";

const MOBILE_MAX_WIDTH = 768;

const isMobile = (page: Page) =>
  (page.viewportSize()?.width ?? 0) <= MOBILE_MAX_WIDTH;

test.use({ colorScheme: "light" });

test.beforeEach(async ({ page }) => {
  // Skip the first-visit intro animation so it cannot cover or delay clicks.
  await page.addInitScript(() => {
    try {
      localStorage.setItem("intro-played", "1");
    } catch {
      /* storage unavailable */
    }
  });
  await page.goto("/");
});

test("theme toggle switches theme and remembers it after reload", async ({
  page,
}) => {
  const html = page.locator("html");
  await expect(html).toHaveAttribute("data-theme", "light");

  if (isMobile(page)) {
    await page.getByRole("button", { name: "Open menu" }).click();
  }

  const scope = page.locator(isMobile(page) ? "#mobile-menu" : ".nav-theme");
  await scope.getByRole("button", { name: "Switch to dark theme" }).click();
  await expect(html).toHaveAttribute("data-theme", "dark");

  await page.reload();
  await expect(html).toHaveAttribute("data-theme", "dark");
});

test("mobile menu opens and closes with Escape", async ({ page }) => {
  test.skip(!isMobile(page), "The burger menu only exists on narrow screens");

  const toggle = page.locator(".nav-toggle");
  await expect(toggle).toHaveAttribute("aria-expanded", "false");

  await toggle.click();
  await expect(toggle).toHaveAttribute("aria-expanded", "true");
  await expect(
    page.locator("#mobile-menu").getByRole("link", { name: "About" }),
  ).toBeVisible();

  await page.keyboard.press("Escape");
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
});

test("project details expand and collapse", async ({ page }) => {
  const toggle = page.locator(".project-details-toggle").first();
  await toggle.scrollIntoViewIfNeeded();
  await expect(toggle).toHaveAttribute("aria-expanded", "false");

  await toggle.click();
  await expect(toggle).toHaveAttribute("aria-expanded", "true");
  await expect(toggle).toContainText("Hide details");

  await toggle.click();
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
});

test("screenshot opens in a lightbox and Escape closes it", async ({
  page,
}) => {
  const carousel = page.locator(".screenshot-carousel").first();
  await carousel.scrollIntoViewIfNeeded();

  await carousel.locator(".screenshot-carousel-button").first().click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();

  const closeButton = dialog.getByRole("button", {
    name: "Close full-size screenshot",
  });
  await expect(closeButton).toBeFocused();

  await page.keyboard.press("Tab");
  await expect(closeButton).toBeFocused();

  await page.keyboard.press("Shift+Tab");
  await expect(closeButton).toBeFocused();

  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
});

test("carousel arrows show on wide screens only", async ({ page }) => {
  const carousel = page.locator(".screenshot-carousel.has-multiple").first();
  await carousel.scrollIntoViewIfNeeded();

  const next = carousel.getByRole("button", { name: "Next screenshot" });
  if (isMobile(page)) {
    await expect(next).toBeHidden();
  } else {
    await expect(next).toBeVisible();
  }
});
