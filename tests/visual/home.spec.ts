import { argosScreenshot } from "@argos-ci/playwright";
import { test } from "@playwright/test";

// Reduced motion makes the site's own CSS show every section at once, so the
// full-page screenshot is not left blank by the scroll reveals.
test.use({ colorScheme: "light", reducedMotion: "reduce" });

test("home", async ({ page }) => {
  await page.addInitScript(() => {
    try {
      localStorage.setItem("intro-played", "1");
    } catch {
      /* storage unavailable */
    }
  });
  await page.goto("/");
  await page.waitForLoadState("networkidle");
  await argosScreenshot(page, "home", { remove: ["#github"] });
});
