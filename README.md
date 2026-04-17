# Mortgage Repayment Calculator

A responsive mortgage calculator implemented against this [Figma design](https://www.figma.com/design/3Uj72o8ap6rx1Ra2HAL1wx/mortgage-repayment-calculator?node-id=7-2).

The project is structured around a small, hand-rolled design system (tokens + primitives) that is consumed by a single feature — the calculator itself. Every primitive is documented in Storybook.

## Stack

- **React 19** + **TypeScript**
- **Vite 7** (dev server + build)
- **SCSS Modules** (via `sass-embedded`) for component styles
- **Storybook 10** for component exploration
- **pnpm** as package manager

## Getting started

```bash
pnpm install
pnpm dev
```

The app runs at `http://localhost:5173`.

## Scripts

| Script | What it does |
|---|---|
| `pnpm dev` | Start the Vite dev server |
| `pnpm build` | Type-check (`tsc -b`) and build for production into `dist/` |
| `pnpm preview` | Preview the production build locally |
| `pnpm test` | Run Vitest in watch mode |
| `pnpm test:run` | Run the test suite once (for CI) |
| `pnpm test:coverage` | Run tests with a V8 coverage report |
| `pnpm test:e2e` | Run the Playwright end-to-end suite (auto-starts the dev server) |
| `pnpm test:e2e:ui` | Open Playwright's interactive UI mode |
| `pnpm storybook` | Start Storybook on `http://localhost:6006` |
| `pnpm build-storybook` | Build a static Storybook bundle into `storybook-static/` |

## Features

- **Validation** — every field shows an inline `This field is required` error when submitted empty; errors clear as you edit.
- **Two mortgage types** — amortized repayment (standard formula) and interest-only.
- **Formatted output** — results rendered via `Intl.NumberFormat('en-GB', { currency: 'GBP' })` (e.g. `£1,797.74`).
- **Empty / filled result states** — illustrated prompt before the first calculation; monthly + total card afterwards.
- **Fully responsive** — mobile (<768 px) full-bleed stacked layout, tablet (≥768 px) rounded card stacked, desktop (≥1024 px) two-column card with the signature 80 px bottom-left radius on the results panel.
- **Accessible** — semantic `<form>`, `<fieldset>` / `<legend>` for the radio group, `aria-invalid` / `aria-describedby` wiring for errors, `role="alert"` on error text, proper heading hierarchy.

## Design system

All design tokens — colors, typography, spacing — are extracted from the [Figma style guide](https://www.figma.com/design/3Uj72o8ap6rx1Ra2HAL1wx/mortgage-repayment-calculator?node-id=42-506) and documented in [`DESIGN_SYSTEM.md`](./DESIGN_SYSTEM.md).

They are exposed two ways:

- **SCSS variables** in `src/styles/_tokens.scss` (preferred for component styles).
- **CSS custom properties** on `:root` in `src/styles/global.scss` (for consumers or runtime theming).

Typography is provided as mixins in `src/styles/_typography.scss` (`text-preset-1` → `text-preset-5`).

### Primitives

Each primitive lives in `src/components/<Name>/` with three files: the component, its SCSS module, and a `*.stories.tsx` file. Run `pnpm storybook` to explore their states.

| Component | Figma source | Purpose |
|---|---|---|
| `NumberField` | `29:209` + `29:283` | Labelled numeric input with prefix (£) or suffix (years, %) affix; hover / focus / error states. |
| `RadioCard` | `29:355` | Pill-style radio with an inline SVG indicator; default / hover / active states. |
| `Button` | `29:374` | Lime pill CTA with optional leading icon; ships with a Figma-accurate `CalculatorIcon` export. |
| `Link` | `41:395` | Underlined slate text rendered as a `<button>` (used for "Clear All"). |

## Project layout

```
DESIGN_SYSTEM.md              # token specification (source of truth)
.storybook/                   # Storybook config (main.ts, preview.ts)
assets/images/                # original source assets (reference)
public/
  favicon-32x32.png
  fonts/                      # Plus Jakarta Sans variable fonts
  images/
    illustration-empty.svg    # empty-state illustration for results panel
src/
  main.tsx                    # React entry point
  App.tsx                     # top-level composition
  vite-env.d.ts
  styles/
    _tokens.scss              # SCSS variables for every design token
    _typography.scss          # text-preset-{1..5} mixins
    global.scss               # @font-face, :root CSS vars, base reset
  components/
    Button/                   # pill CTA + CalculatorIcon
    Link/                     # underlined link-styled button
    NumberField/              # numeric input with prefix/suffix affix
    RadioCard/                # pill-style radio
  features/
    MortgageCalculator/
      MortgageCalculator.tsx  # container: state, validation, layout
      MortgageForm.tsx        # form composed from primitives
      ResultsPanel.tsx        # empty + filled result states
      calculations.ts         # pure math: amortization, parsing, formatting
      *.module.scss
      index.ts
```

## Calculation details

`src/features/MortgageCalculator/calculations.ts` contains the pure functions.

- **Repayment** — standard amortization:
  `M = P · r · (1 + r)ⁿ / ((1 + r)ⁿ − 1)` where `r = annualRate / 100 / 12` and `n = termYears · 12`.
- **Interest Only** — `M = P · r`.
- **Total** — `M · n` for both types.
- The zero-rate edge case (`r = 0` on a repayment mortgage) falls back to straight-line `P / n`.

Sanity check (Figma values): £300,000 principal, 25 year term, 5.25% annual rate, repayment → `£1,797.74` monthly, `£539,322.94` total.

## Credits

- Font: [Plus Jakarta Sans](https://fonts.google.com/specimen/Plus+Jakarta+Sans).
