import { describe, expect, it } from "vitest";
import {
  calculateMortgage,
  formatGBP,
  parseNumericInput,
} from "./calculations";

describe("calculateMortgage — repayment", () => {
  it("matches the Figma design reference (£300,000, 25 yr, 5.25%)", () => {
    const { monthly, total } = calculateMortgage({
      amount: 300_000,
      termYears: 25,
      annualRate: 5.25,
      type: "repayment",
    });

    // Rounded figures from the Figma: £1,797.74 monthly, £539,322.94 total.
    expect(monthly).toBeCloseTo(1797.74, 2);
    expect(total).toBeCloseTo(539322.94, 2);
  });

  it("uses straight-line division when the annual rate is zero", () => {
    const { monthly, total } = calculateMortgage({
      amount: 120_000,
      termYears: 10,
      annualRate: 0,
      type: "repayment",
    });

    // 120,000 / (10 * 12) = 1000 / month, 120,000 total.
    expect(monthly).toBe(1000);
    expect(total).toBe(120_000);
  });

  it("scales monthly payment roughly linearly with principal", () => {
    const small = calculateMortgage({
      amount: 100_000,
      termYears: 25,
      annualRate: 5,
      type: "repayment",
    });
    const big = calculateMortgage({
      amount: 300_000,
      termYears: 25,
      annualRate: 5,
      type: "repayment",
    });

    // Same term and rate → monthly payment is linear in principal.
    expect(big.monthly).toBeCloseTo(small.monthly * 3, 2);
  });
});

describe("calculateMortgage — interest-only", () => {
  it("returns monthly interest on the principal", () => {
    const { monthly, total } = calculateMortgage({
      amount: 300_000,
      termYears: 25,
      annualRate: 5.25,
      type: "interest-only",
    });

    // Monthly interest = 300,000 * (5.25 / 100 / 12) = 1312.50
    expect(monthly).toBeCloseTo(1312.5, 2);
    // Total paid in interest over the term = monthly * 300
    expect(total).toBeCloseTo(1312.5 * 300, 2);
  });

  it("returns zero monthly when the rate is zero", () => {
    const { monthly, total } = calculateMortgage({
      amount: 500_000,
      termYears: 30,
      annualRate: 0,
      type: "interest-only",
    });

    expect(monthly).toBe(0);
    expect(total).toBe(0);
  });
});

describe("parseNumericInput", () => {
  it("parses a plain integer", () => {
    expect(parseNumericInput("300000")).toBe(300_000);
  });

  it("strips thousands separators", () => {
    expect(parseNumericInput("300,000")).toBe(300_000);
    expect(parseNumericInput("1,234,567.89")).toBe(1_234_567.89);
  });

  it("trims surrounding whitespace", () => {
    expect(parseNumericInput("  42  ")).toBe(42);
  });

  it("accepts decimals", () => {
    expect(parseNumericInput("5.25")).toBe(5.25);
  });

  it("returns null for empty input", () => {
    expect(parseNumericInput("")).toBeNull();
    expect(parseNumericInput("   ")).toBeNull();
  });

  it("returns null for non-numeric text", () => {
    expect(parseNumericInput("abc")).toBeNull();
    expect(parseNumericInput("12abc")).toBeNull();
  });

  it("returns null for negative numbers", () => {
    expect(parseNumericInput("-100")).toBeNull();
  });

  it("accepts zero", () => {
    expect(parseNumericInput("0")).toBe(0);
  });
});

describe("formatGBP", () => {
  it("formats to GBP with two fractional digits and thousands separators", () => {
    // jsdom uses the full ICU locale data, so "en-GB" currency output is
    // stable here.
    expect(formatGBP(1797.74)).toBe("£1,797.74");
    expect(formatGBP(539322.94)).toBe("£539,322.94");
  });

  it("pads fractional digits to two places", () => {
    expect(formatGBP(1000)).toBe("£1,000.00");
    expect(formatGBP(0.5)).toBe("£0.50");
  });

  it("formats zero", () => {
    expect(formatGBP(0)).toBe("£0.00");
  });
});
