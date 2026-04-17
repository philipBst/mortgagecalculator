import { forwardRef, useId } from "react";
import type { InputHTMLAttributes, ReactNode } from "react";
import styles from "./NumberField.module.scss";

export type NumberFieldProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "prefix" | "type"
> & {
  /** Label text rendered above the field. */
  label: ReactNode;
  /** Content rendered on the left side of the input (e.g. "$"). */
  prefix?: ReactNode;
  /** Content rendered on the right side of the input (e.g. "%", "years"). */
  suffix?: ReactNode;
  /** When set, the field renders in the error state and shows the message. */
  error?: string;
};

/**
 * Number field from the design system. A labelled numeric input with an
 * optional `prefix` or `suffix` affix. Interactive states (hover, focus,
 * error) map 1:1 to the Figma variants.
 *
 * Variants from Figma:
 *   - Number Field - Prefix → `<NumberField prefix="..." />`
 *   - Number Field - Suffix → `<NumberField suffix="..." />`
 */
export const NumberField = forwardRef<HTMLInputElement, NumberFieldProps>(
  function NumberField(
    { label, prefix, suffix, error, id, ...inputProps },
    ref,
  ) {
    const reactId = useId();
    const inputId = id ?? `number-field-${reactId}`;
    const errorId = `${inputId}-error`;
    const hasError = Boolean(error);

    const rootClassName = hasError
      ? `${styles.root} ${styles.rootError}`
      : styles.root;

    return (
      <label className={rootClassName} htmlFor={inputId}>
        <span className={styles.label}>{label}</span>
        <span className={styles.field}>
          {prefix != null && <span className={styles.affix}>{prefix}</span>}
          <input
            {...inputProps}
            id={inputId}
            ref={ref}
            type="text"
            inputMode="decimal"
            aria-invalid={hasError || undefined}
            aria-describedby={hasError ? errorId : inputProps["aria-describedby"]}
            className={styles.input}
          />
          {suffix != null && <span className={styles.affix}>{suffix}</span>}
        </span>
        {hasError && (
          <span id={errorId} role="alert" className={styles.errorText}>
            {error}
          </span>
        )}
      </label>
    );
  },
);
