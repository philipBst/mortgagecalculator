export type MortgageType = "repayment" | "interest-only";

export type MortgageInputs = {
  /** Principal in major currency units (e.g. £). */
  amount: number;
  /** Term length in years. */
  termYears: number;
  /** Annual interest rate as a percentage (e.g. 5.25). */
  annualRate: number;
  type: MortgageType;
};

export type MortgageResults = {
  /** Monthly repayment in major currency units. */
  monthly: number;
  /** Total paid over the full term. */
  total: number;
};

/**
 * Compute monthly and total repayments for a mortgage.
 *
 * - Repayment:     standard amortized payment formula.
 * - Interest Only: monthly interest on the full principal; the principal
 *                  itself is still owed at the end of the term, so the total
 *                  paid = (monthly interest × n months) + principal.
 */
export function calculateMortgage(inputs: MortgageInputs): MortgageResults {
  const { amount, termYears, annualRate, type } = inputs;
  const months = termYears * 12;
  const monthlyRate = annualRate / 100 / 12;

  let monthly: number;
  if (type === "interest-only") {
    monthly = amount * monthlyRate;
  } else if (monthlyRate === 0) {
    monthly = amount / months;
  } else {
    const growth = Math.pow(1 + monthlyRate, months);
    monthly = (amount * monthlyRate * growth) / (growth - 1);
  }
  return { monthly, total: monthly * months };
}

/**
 * Parse a user-entered numeric string. Allows thousands separators (commas).
 * Returns `null` when the input is empty or not a finite non-negative number.
 */
export function parseNumericInput(raw: string): number | null {
  const cleaned = raw.replace(/,/g, "").trim();
  if (cleaned === "") return null;
  const n = Number(cleaned);
  return Number.isFinite(n) && n >= 0 ? n : null;
}

/** Format a value as GBP with two fractional digits (e.g. £1,797.74). */
export const formatGBP = (value: number): string =>
  value.toLocaleString("en-GB", {
    style: "currency",
    currency: "GBP",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
