import { describe, expect, it } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MortgageCalculator } from "./MortgageCalculator";

function setup() {
  const user = userEvent.setup();
  render(<MortgageCalculator />);
  return {
    user,
    amount: screen.getByLabelText(/mortgage amount/i),
    term: screen.getByLabelText(/mortgage term/i),
    rate: screen.getByLabelText(/interest rate/i),
    repayment: screen.getByLabelText(/^repayment$/i),
    interestOnly: screen.getByLabelText(/^interest only$/i),
    submit: screen.getByRole("button", { name: /calculate repayments/i }),
    clear: screen.getByRole("button", { name: /clear all/i }),
  };
}

describe("MortgageCalculator — initial render", () => {
  it("renders the empty results prompt before any calculation", () => {
    render(<MortgageCalculator />);

    expect(
      screen.getByRole("heading", { name: /results shown here/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/complete the form and click/i),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("heading", { name: /your results/i }),
    ).not.toBeInTheDocument();
  });
});

describe("MortgageCalculator — validation", () => {
  it("shows a required-field error on every empty field when submitting blank", async () => {
    const { user, submit } = setup();

    await user.click(submit);

    // Four alerts: three NumberFields + the Mortgage Type radio group.
    const alerts = screen.getAllByRole("alert");
    expect(alerts).toHaveLength(4);
    alerts.forEach((el) => expect(el).toHaveTextContent(/this field is required/i));

    // Results panel still shows the empty state.
    expect(
      screen.getByRole("heading", { name: /results shown here/i }),
    ).toBeInTheDocument();
  });

  it("clears a field's error as soon as the user edits it", async () => {
    const { user, amount, submit } = setup();

    await user.click(submit);
    expect(screen.getAllByRole("alert")).toHaveLength(4);

    await user.type(amount, "3");

    // The Mortgage Amount error is gone; the other three remain.
    expect(screen.getAllByRole("alert")).toHaveLength(3);
  });

  it("clears the radio-group error when the user picks an option", async () => {
    const { user, submit, repayment } = setup();

    await user.click(submit);
    expect(screen.getAllByRole("alert")).toHaveLength(4);

    await user.click(repayment);

    expect(screen.getAllByRole("alert")).toHaveLength(3);
  });
});

describe("MortgageCalculator — successful calculation", () => {
  it("renders the Figma reference numbers for the example inputs", async () => {
    const { user, amount, term, rate, repayment, submit } = setup();

    await user.type(amount, "300000");
    await user.type(term, "25");
    await user.type(rate, "5.25");
    await user.click(repayment);
    await user.click(submit);

    const results = screen.getByRole("region", { name: /your results/i });
    expect(within(results).getByText("£1,797.74")).toBeInTheDocument();
    expect(within(results).getByText("£539,322.94")).toBeInTheDocument();
    // Empty prompt is gone.
    expect(
      screen.queryByRole("heading", { name: /results shown here/i }),
    ).not.toBeInTheDocument();
  });

  it("handles thousands-separator input without losing precision", async () => {
    const { user, amount, term, rate, repayment, submit } = setup();

    await user.type(amount, "300,000");
    await user.type(term, "25");
    await user.type(rate, "5.25");
    await user.click(repayment);
    await user.click(submit);

    expect(screen.getByText("£1,797.74")).toBeInTheDocument();
  });

  it("produces different results for interest-only vs repayment", async () => {
    const { user, amount, term, rate, interestOnly, submit } = setup();

    await user.type(amount, "300000");
    await user.type(term, "25");
    await user.type(rate, "5.25");
    await user.click(interestOnly);
    await user.click(submit);

    // Interest-only monthly = 300,000 * 5.25% / 12 = 1,312.50
    expect(screen.getByText("£1,312.50")).toBeInTheDocument();
  });
});

describe("MortgageCalculator — clear all", () => {
  it("resets every input, error, and the result panel", async () => {
    const { user, amount, term, rate, repayment, submit, clear } = setup();

    await user.type(amount, "300000");
    await user.type(term, "25");
    await user.type(rate, "5.25");
    await user.click(repayment);
    await user.click(submit);
    expect(screen.getByText("£1,797.74")).toBeInTheDocument();

    await user.click(clear);

    expect(amount).toHaveValue("");
    expect(term).toHaveValue("");
    expect(rate).toHaveValue("");
    expect(repayment).not.toBeChecked();
    expect(screen.queryByText("£1,797.74")).not.toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /results shown here/i }),
    ).toBeInTheDocument();
  });
});
