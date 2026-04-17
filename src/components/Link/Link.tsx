import { forwardRef } from "react";
import type { ButtonHTMLAttributes } from "react";
import styles from "./Link.module.scss";

export type LinkProps = ButtonHTMLAttributes<HTMLButtonElement>;

/**
 * Link-styled button from the design system (Figma: Link, node 41:395).
 *
 * Rendered as a `<button>` because its only in-design use ("Clear All") is an
 * action, not navigation. Visually appears as an underlined text link.
 *
 * - Default: slate-700, underlined
 * - Hover:   slate-900, underlined
 */
export const Link = forwardRef<HTMLButtonElement, LinkProps>(
  function Link({ children, type = "button", ...buttonProps }, ref) {
    return (
      <button {...buttonProps} ref={ref} type={type} className={styles.root}>
        {children}
      </button>
    );
  },
);
