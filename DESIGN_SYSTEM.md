# Design System — Mortgage Repayment Calculator

Design tokens taken verbatim from the Figma style guide.

- **Source**: Figma — `mortgage-repayment-calculator` — node `42:506` ("Style Guide")
- **Scope**: tokens only (colors, typography, spacing).

Nothing is invented and nothing is omitted. Every value below is taken directly from the Figma design.

---

## 1. Colors

### 1.1 Lime

| Token  | HEX       | RGB            | HSL              |
| ------ | --------- | -------------- | ---------------- |
| `lime` | `#D8DB2F` | `216, 219, 47` | `61°, 70%, 52%`  |

### 1.2 Slate

| Token       | HEX       | RGB              | HSL              |
| ----------- | --------- | ---------------- | ---------------- |
| `slate-900` | `#133041` | `19, 48, 65`     | `202°, 55%, 16%` |
| `slate-700` | `#4E6E7E` | `78, 110, 126`   | `200°, 24%, 40%` |
| `slate-500` | `#6B94A8` | `107, 148, 168`  | `200°, 26%, 54%` |
| `slate-300` | `#9ABED5` | `154, 190, 213`  | `203°, 41%, 72%` |
| `slate-100` | `#E4F4FD` | `228, 244, 253`  | `202°, 86%, 94%` |

### 1.3 White

| Token   | HEX       | RGB              | HSL              |
| ------- | --------- | ---------------- | ---------------- |
| `white` | `#FFFFFF` | `255, 255, 255`  | `0°, 0%, 100%`   |

### 1.4 Red

| Token | HEX       | RGB            | HSL             |
| ----- | --------- | -------------- | --------------- |
| `red` | `#D73328` | `215, 51, 40`  | `4°, 69%, 50%`  |

---

## 2. Typography

**Font family**: `Plus Jakarta Sans` (weights 500 Medium and 700 Bold).

| Token           | Family             | Weight     | Size  | Line height | Letter spacing |
| --------------- | ------------------ | ---------- | ----- | ----------- | -------------- |
| `text-preset-1` | Plus Jakarta Sans  | 700 Bold   | 56px  | 125% (1.25) | 0              |
| `text-preset-2` | Plus Jakarta Sans  | 700 Bold   | 24px  | 125% (1.25) | 0              |
| `text-preset-3` | Plus Jakarta Sans  | 700 Bold   | 18px  | 125% (1.25) | 0              |
| `text-preset-4` | Plus Jakarta Sans  | 500 Medium | 16px  | 150% (1.5)  | 0              |
| `text-preset-5` | Plus Jakarta Sans  | 500 Medium | 14px  | 150% (1.5)  | 0              |

> Note: the style guide page visually annotates the bold presets with "-1px Letter Spacing"; however the underlying Figma text style declarations report `letterSpacing: 0` for every preset. The token values follow the declared styles (the actual source of truth) and use `0`.

---

## 3. Spacing

| Token         | Value |
| ------------- | ----- |
| `spacing-100` | 8px   |
| `spacing-150` | 12px  |
| `spacing-200` | 16px  |
| `spacing-300` | 24px  |
| `spacing-400` | 32px  |
| `spacing-500` | 40px  |

---

## 4. Implementation mapping (SCSS)

The tokens above are exposed to the application through three files in `src/styles/`.

### 4.1 `_tokens.scss` — SCSS variables

```scss
// colors
$color-lime:      #d8db2f;
$color-slate-900: #133041;
$color-slate-700: #4e6e7e;
$color-slate-500: #6b94a8;
$color-slate-300: #9abed5;
$color-slate-100: #e4f4fd;
$color-white:     #ffffff;
$color-red:       #d73328;

// font
$font-family-base:   "Plus Jakarta Sans", sans-serif;
$font-weight-medium: 500;
$font-weight-bold:   700;

// font sizes
$font-size-text-preset-1: 56px;
$font-size-text-preset-2: 24px;
$font-size-text-preset-3: 18px;
$font-size-text-preset-4: 16px;
$font-size-text-preset-5: 14px;

// line heights
$line-height-tight:  1.25;
$line-height-normal: 1.5;

// spacing
$spacing-100: 8px;
$spacing-150: 12px;
$spacing-200: 16px;
$spacing-300: 24px;
$spacing-400: 32px;
$spacing-500: 40px;
```

### 4.2 `_typography.scss` — text preset mixins

- `@mixin text-preset-1` — 700 / 56px / 1.25
- `@mixin text-preset-2` — 700 / 24px / 1.25
- `@mixin text-preset-3` — 700 / 18px / 1.25
- `@mixin text-preset-4` — 500 / 16px / 1.5
- `@mixin text-preset-5` — 500 / 14px / 1.5

### 4.3 `global.scss` — CSS custom properties

Re-exports every token as a CSS custom property on `:root` (e.g. `--color-slate-900`, `--font-size-text-preset-1`, `--spacing-300`). Also declares `@font-face` for Plus Jakarta Sans and a minimal base reset.
