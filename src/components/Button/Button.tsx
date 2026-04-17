import { forwardRef } from "react";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import styles from "./Button.module.scss";

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  /** Optional leading icon. Pass `<CalculatorIcon />` for the default CTA icon. */
  icon?: ReactNode;
};

/**
 * Pill button from the design system (Figma: Button, node 29:374).
 *
 * - Default: lime (#d8db2f) fill, slate-900 text
 * - Hover:   lime with a 50% white overlay
 * - 56px tall, 40px horizontal padding, 12px gap between icon and text
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  function Button(
    { icon, children, type = "button", className, ...buttonProps },
    ref,
  ) {
    const rootClassName = className
      ? `${styles.root} ${className}`
      : styles.root;
    return (
      <button
        {...buttonProps}
        ref={ref}
        type={type}
        className={rootClassName}
      >
        {icon}
        {children}
      </button>
    );
  },
);

// -----------------------------------------------------------------------------
// Default CTA icon — Phosphor `calculator-fill`, matching the Figma asset.
// Uses `currentColor` so it inherits the button's text color.
// -----------------------------------------------------------------------------

export function CalculatorIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className ?? styles.icon}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        fill="currentColor"
        d="M18.75 2.25H5.25a1.5 1.5 0 0 0-1.5 1.5v16.5a1.5 1.5 0 0 0 1.5 1.5h13.5a1.5 1.5 0 0 0 1.5-1.5V3.75a1.5 1.5 0 0 0-1.5-1.5Zm-10.5 16.5a1.125 1.125 0 1 1 0-2.25 1.125 1.125 0 0 1 0 2.25Zm0-3.75a1.125 1.125 0 1 1 0-2.25 1.125 1.125 0 0 1 0 2.25ZM12 18.75a1.125 1.125 0 1 1 0-2.25 1.125 1.125 0 0 1 0 2.25ZM12 15a1.125 1.125 0 1 1 0-2.25A1.125 1.125 0 0 1 12 15Zm3.75 3.75a1.125 1.125 0 1 1 0-2.25 1.125 1.125 0 0 1 0 2.25Zm0-3.75a1.125 1.125 0 1 1 0-2.25 1.125 1.125 0 0 1 0 2.25Zm1.5-5.25a.75.75 0 0 1-.75.75h-9a.75.75 0 0 1-.75-.75V6a.75.75 0 0 1 .75-.75h9a.75.75 0 0 1 .75.75v3.75Z"
      />
    </svg>
  );
}
