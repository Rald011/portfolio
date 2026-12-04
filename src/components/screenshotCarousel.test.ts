import assert from "node:assert/strict";
import test from "node:test";
import { getCarouselScrollStep } from "./screenshotCarousel.ts";

test("scrolls by one item and its gap", () => {
  assert.equal(getCarouselScrollStep(280, 12), 292);
});
