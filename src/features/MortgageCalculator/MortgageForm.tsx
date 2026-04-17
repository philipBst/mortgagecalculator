import { useId } from "react";
import type { FormEvent } from "react";
import { NumberField } from "../../components/NumberField";
import { RadioCard } from "../../components/RadioCard";
import { Button, CalculatorIcon } from "../../components/Button";
import { Link } from "../../components/Link";
import type { MortgageType } from "./calculations";
import styles from "./MortgageForm.module.scss";

export type FormValues = {
  amount: string;
  term: string;
  rate: string;
  type: MortgageType | "";
};

export type FormErrors = Partial<Record<keyof FormValues, string>>;

type MortgageFormProps = {
  values: FormValues;
  errors: FormErrors;
  onChange: (patch: Partial<FormValues>) => void;
  onSubmit: () => void;
  onClear: () => void;
};

const REQUIRED_MESSAGE = "This field is required";

export function MortgageForm({
  values,
  errors,
  onChange,
  onSubmit,
  onClear,
}: MortgageFormProps) {
  const typeGroupId = useId();
  const typeErrorId = `${typeGroupId}-error`;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSubmit();
  }

  return (
    <form className={styles.root} onSubmit={handleSubmit} noValidate>
      <header className={styles.titleBar}>
        <h1 className={styles.title}>Mortgage Calculator</h1>
        <Link type="button" onClick={onClear}>
          Clear All
        </Link>
      </header>

      <div className={styles.fields}>
        <NumberField
          label="Mortgage Amount"
          prefix="£"
          value={values.amount}
          onChange={(e) => onChange({ amount: e.target.value })}
          error={errors.amount}
        />

        <div className={styles.row}>
          <NumberField
            label="Mortgage Term"
            suffix="years"
            value={values.term}
            onChange={(e) => onChange({ term: e.target.value })}
            error={errors.term}
          />
          <NumberField
            label="Interest Rate"
            suffix="%"
            value={values.rate}
            onChange={(e) => onChange({ rate: e.target.value })}
            error={errors.rate}
          />
        </div>

        <fieldset
          className={styles.typeGroup}
          aria-describedby={errors.type ? typeErrorId : undefined}
        >
          <legend className={styles.typeLabel}>Mortgage Type</legend>
          <div className={styles.typeOptions}>
            <RadioCard
              name="mortgage-type"
              value="repayment"
              label="Repayment"
              checked={values.type === "repayment"}
              onChange={() => onChange({ type: "repayment" })}
            />
            <RadioCard
              name="mortgage-type"
              value="interest-only"
              label="Interest Only"
              checked={values.type === "interest-only"}
              onChange={() => onChange({ type: "interest-only" })}
            />
          </div>
          {errors.type && (
            <p id={typeErrorId} role="alert" className={styles.typeError}>
              {errors.type}
            </p>
          )}
        </fieldset>
      </div>

      <div className={styles.actions}>
        <Button
          type="submit"
          icon={<CalculatorIcon />}
          className={styles.submitButton}
        >
          Calculate Repayments
        </Button>
      </div>
    </form>
  );
}

export { REQUIRED_MESSAGE };
