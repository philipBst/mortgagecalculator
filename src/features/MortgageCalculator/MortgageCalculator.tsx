import { useState } from "react";
import {
  calculateMortgage,
  parseNumericInput,
  type MortgageResults,
} from "./calculations";
import {
  MortgageForm,
  REQUIRED_MESSAGE,
  type FormErrors,
  type FormValues,
} from "./MortgageForm";
import { ResultsPanel } from "./ResultsPanel";
import styles from "./MortgageCalculator.module.scss";

const EMPTY_VALUES: FormValues = {
  amount: "",
  term: "",
  rate: "",
  type: "",
};

export function MortgageCalculator() {
  const [values, setValues] = useState<FormValues>(EMPTY_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [results, setResults] = useState<MortgageResults | null>(null);

  function handleChange(patch: Partial<FormValues>) {
    setValues((prev) => ({ ...prev, ...patch }));
    // Clear the error for any field the user is actively editing.
    setErrors((prev) => {
      const next = { ...prev };
      for (const key of Object.keys(patch) as (keyof FormValues)[]) {
        delete next[key];
      }
      return next;
    });
  }

  function handleSubmit() {
    const amount = parseNumericInput(values.amount);
    const term = parseNumericInput(values.term);
    const rate = parseNumericInput(values.rate);

    const nextErrors: FormErrors = {};
    if (amount == null || amount <= 0) nextErrors.amount = REQUIRED_MESSAGE;
    if (term == null || term <= 0) nextErrors.term = REQUIRED_MESSAGE;
    if (rate == null) nextErrors.rate = REQUIRED_MESSAGE;
    if (values.type === "") nextErrors.type = REQUIRED_MESSAGE;

    setErrors(nextErrors);

    if (
      Object.keys(nextErrors).length === 0 &&
      amount != null &&
      term != null &&
      rate != null &&
      values.type !== ""
    ) {
      setResults(
        calculateMortgage({
          amount,
          termYears: term,
          annualRate: rate,
          type: values.type,
        }),
      );
    } else {
      setResults(null);
    }
  }

  function handleClear() {
    setValues(EMPTY_VALUES);
    setErrors({});
    setResults(null);
  }

  return (
    <main className={styles.page}>
      <div className={styles.card}>
        <div className={styles.grid}>
          <MortgageForm
            values={values}
            errors={errors}
            onChange={handleChange}
            onSubmit={handleSubmit}
            onClear={handleClear}
          />
          <ResultsPanel results={results} />
        </div>
      </div>
    </main>
  );
}
