"use client";

import Link from "next/link";
import layoutStyles from "./components/public-information.module.css";
import styles from "./error.module.css";

export default function RootError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className={layoutStyles.page}>
      <main className={layoutStyles.main}>
        <section className={layoutStyles.hero}>
          <p className={layoutStyles.eyebrow}>M&apos;ma Organic Farm</p>
          <h1>Something went wrong</h1>
          <p className={layoutStyles.intro}>
            We could not load this page cleanly. Your orders and account data
            have not been changed.
          </p>
          <div className={styles.actions}>
            <button
              className={styles.primaryAction}
              onClick={reset}
              type="button"
            >
              Try again
            </button>
            <Link className={styles.secondaryAction} href="/">
              Back to farm
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
