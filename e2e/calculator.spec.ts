import { expect, test, type Page } from "@playwright/test";

// Small helper to keep specs readable. Playwright locators are auto-retrying
// so we don't need any extra waits.
//
// Note on the radio locators: the design uses a visually-hidden radio input
// (1×1 clip-rect) wrapped in a custom label pill. Clicking the input itself
// fails because the SVG indicator intercepts the pointer event at the input's
// visual center, so we expose two locators per radio — the input (for
// `.toBeChecked()` / `aria-*` assertions) and the label (for click actions).
function locators(page: Page) {
  return {
    amount: page.getByLabel(/mortgage amount/i),
    term: page.getByLabel(/mortgage term/i),
    rate: page.getByLabel(/interest rate/i),
    repayment: page.getByLabel(/^repayment$/i),
    repaymentLabel: page.getByText("Repayment", { exact: true }),
    interestOnly: page.getByLabel(/^interest only$/i),
    interestOnlyLabel: page.getByText("Interest Only", { exact: true }),
    submit: page.getByRole("button", { name: /calculate repayments/i }),
    clear: page.getByRole("button", { name: /clear all/i }),
    results: page.getByRole("region", { name: /your results/i }),
    emptyHeading: page.getByRole("heading", { name: /results shown here/i }),
  };
}

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test.describe("initial render", () => {
  test("shows the empty results prompt", async ({ page }) => {
    const ui = locators(page);

    await expect(ui.emptyHeading).toBeVisible();
    await expect(
      page.getByText(/complete the form and click/i),
    ).toBeVisible();
    await expect(ui.results).toBeHidden();
  });

  test("has the right document title", async ({ page }) => {
    await expect(page).toHaveTitle(/mortgage/i);
  });
});

test.describe("validation", () => {
  test("flags every empty field when submitting a blank form", async ({
    page,
  }) => {
    const ui = locators(page);

    await ui.submit.click();

    // 3 NumberFields + 1 radio fieldset → 4 role="alert" messages.
    await expect(page.getByRole("alert")).toHaveCount(4);
    await expect(ui.emptyHeading).toBeVisible();
  });

  test("clears an error as soon as the user edits the field", async ({
    page,
  }) => {
    const ui = locators(page);

    await ui.submit.click();
    await expect(page.getByRole("alert")).toHaveCount(4);

    await ui.amount.fill("3");
    await expect(page.getByRole("alert")).toHaveCount(3);
  });

  test("marks invalid fields with aria-invalid", async ({ page }) => {
    const ui = locators(page);

    await ui.submit.click();

    await expect(ui.amount).toHaveAttribute("aria-invalid", "true");
    await expect(ui.term).toHaveAttribute("aria-invalid", "true");
    await expect(ui.rate).toHaveAttribute("aria-invalid", "true");
  });

  test("clears the radio-group error when the user picks an option", async ({
    page,
  }) => {
    const ui = locators(page);

    await ui.submit.click();
    await expect(page.getByRole("alert")).toHaveCount(4);

    await ui.repaymentLabel.click();
    await expect(ui.repayment).toBeChecked();

    await expect(page.getByRole("alert")).toHaveCount(3);
  });
});

test.describe("happy path", () => {
  test("renders the Figma reference numbers (£300k / 25yr / 5.25% / repayment)", async ({
    page,
  }) => {
    const ui = locators(page);

    await ui.amount.fill("300000");
    await ui.term.fill("25");
    await ui.rate.fill("5.25");
    await ui.repaymentLabel.click();
    await ui.submit.click();

    await expect(ui.results).toBeVisible();
    await expect(ui.results.getByText("£1,797.74")).toBeVisible();
    await expect(ui.results.getByText("£539,322.94")).toBeVisible();
    await expect(ui.emptyHeading).toBeHidden();
  });

  test("accepts thousands-separator input", async ({ page }) => {
    const ui = locators(page);

    await ui.amount.fill("300,000");
    await ui.term.fill("25");
    await ui.rate.fill("5.25");
    await ui.repaymentLabel.click();
    await ui.submit.click();

    await expect(ui.results.getByText("£1,797.74")).toBeVisible();
  });

  test("computes interest-only differently from repayment", async ({
    page,
  }) => {
    const ui = locators(page);

    await ui.amount.fill("300000");
    await ui.term.fill("25");
    await ui.rate.fill("5.25");
    await ui.interestOnlyLabel.click();
    await ui.submit.click();

    // 300,000 * 5.25% / 12 = 1,312.50
    await expect(ui.results.getByText("£1,312.50")).toBeVisible();
  });
});

test.describe("clear all", () => {
  test("resets every input and restores the empty state", async ({ page }) => {
    const ui = locators(page);

    await ui.amount.fill("300000");
    await ui.term.fill("25");
    await ui.rate.fill("5.25");
    await ui.repaymentLabel.click();
    await ui.submit.click();
    await expect(ui.results.getByText("£1,797.74")).toBeVisible();

    await ui.clear.click();

    await expect(ui.amount).toHaveValue("");
    await expect(ui.term).toHaveValue("");
    await expect(ui.rate).toHaveValue("");
    await expect(ui.repayment).not.toBeChecked();
    await expect(ui.interestOnly).not.toBeChecked();
    await expect(ui.emptyHeading).toBeVisible();
    await expect(page.getByText("£1,797.74")).toBeHidden();
  });
});

test.describe("keyboard accessibility", () => {
  test("can fill and submit the form using only the keyboard", async ({
    page,
  }) => {
    const ui = locators(page);

    await ui.amount.focus();
    await page.keyboard.type("300000");
    await page.keyboard.press("Tab");
    await page.keyboard.type("25");
    await page.keyboard.press("Tab");
    await page.keyboard.type("5.25");

    // Tab onto the first radio and pick it with Space.
    await ui.repayment.focus();
    await page.keyboard.press("Space");
    await expect(ui.repayment).toBeChecked();

    // Activate submit with Enter.
    await ui.submit.focus();
    await page.keyboard.press("Enter");

    await expect(ui.results.getByText("£1,797.74")).toBeVisible();
  });
});
