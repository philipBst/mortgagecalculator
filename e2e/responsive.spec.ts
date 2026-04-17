import { expect, test } from "@playwright/test";

// Runs against every configured project (desktop Chrome + Pixel 5). Branches
// on viewport width so we can assert different layouts from the same spec.
test("form and results lay out correctly for the current viewport", async ({
  page,
}) => {
  await page.goto("/");

  // Populate the form and submit so both panels (form + results) are on-screen.
  await page.getByLabel(/mortgage amount/i).fill("300000");
  await page.getByLabel(/mortgage term/i).fill("25");
  await page.getByLabel(/interest rate/i).fill("5.25");
  // Click the visible label (the radio input is visually hidden, so a click
  // on the input itself would be intercepted by its decorative SVG sibling).
  await page.getByText("Repayment", { exact: true }).click();
  await page.getByRole("button", { name: /calculate repayments/i }).click();

  const viewport = page.viewportSize();
  expect(viewport, "viewport size should be set by the project config").not.toBeNull();
  if (!viewport) return;

  const form = page.locator("form");
  const results = page.getByRole("region", { name: /your results/i });

  await expect(form).toBeVisible();
  await expect(results).toBeVisible();

  const formBox = await form.boundingBox();
  const resultsBox = await results.boundingBox();
  expect(formBox).not.toBeNull();
  expect(resultsBox).not.toBeNull();
  if (!formBox || !resultsBox) return;

  // The card switches from stacked to two-column at 1024px (see
  // MortgageCalculator.module.scss).
  const TWO_COLUMN_BREAKPOINT = 1024;
  if (viewport.width < TWO_COLUMN_BREAKPOINT) {
    // Mobile / tablet: columns stack — results start below the form.
    expect(resultsBox.y).toBeGreaterThanOrEqual(formBox.y + formBox.height - 1);
  } else {
    // Desktop: columns sit side-by-side with (roughly) the same top edge.
    expect(Math.abs(formBox.y - resultsBox.y)).toBeLessThan(50);
    expect(resultsBox.x).toBeGreaterThan(formBox.x + formBox.width - 1);
  }

  // No column should overflow its viewport regardless of breakpoint.
  expect(formBox.x + formBox.width).toBeLessThanOrEqual(viewport.width + 1);
  expect(resultsBox.x + resultsBox.width).toBeLessThanOrEqual(viewport.width + 1);
});
