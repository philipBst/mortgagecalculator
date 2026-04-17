import type { MortgageResults } from "./calculations";
import { formatGBP } from "./calculations";
import styles from "./ResultsPanel.module.scss";

type ResultsPanelProps = {
  /** When `null`, shows the empty prompt; otherwise shows the filled values. */
  results: MortgageResults | null;
};

export function ResultsPanel({ results }: ResultsPanelProps) {
  if (results == null) {
    return (
      <section
        className={`${styles.root} ${styles.rootEmpty}`}
        aria-labelledby="results-empty-title"
      >
        <img
          src="/images/illustration-empty.svg"
          alt=""
          className={styles.illustration}
        />
        <h2 id="results-empty-title" className={styles.emptyTitle}>
          Results shown here
        </h2>
        <p className={styles.emptyBody}>
          Complete the form and click &ldquo;calculate repayments&rdquo; to see
          what your monthly repayments would be.
        </p>
      </section>
    );
  }

  return (
    <section className={styles.root} aria-labelledby="results-title">
      <header className={styles.titleBar}>
        <h2 id="results-title" className={styles.title}>
          Your results
        </h2>
        <p className={styles.intro}>
          Your results are shown below based on the information you provided.
          To adjust the results, edit the form and click &ldquo;calculate
          repayments&rdquo; again.
        </p>
      </header>

      <div className={styles.card}>
        <div className={styles.row}>
          <p className={styles.rowLabel}>Your monthly repayments</p>
          <p className={styles.monthlyValue}>{formatGBP(results.monthly)}</p>
        </div>
        <hr className={styles.separator} />
        <div className={styles.row}>
          <p className={styles.rowLabel}>Total you&rsquo;ll repay over the term</p>
          <p className={styles.totalValue}>{formatGBP(results.total)}</p>
        </div>
      </div>
    </section>
  );
}
