"use client";

import Link from "next/link";
import styles from "./components/public-information.module.css";

export default function RootError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <section className={styles.hero}>
          <p className={styles.eyebrow}>M&apos;ma Organic Farm</p>
          <h1>Something went wrong</h1>
          <p className={styles.intro}>
            We could not load this page cleanly. Your orders and account data
            have not been changed.
          </p>
          <div style={{ display: "flex", gap: "16px", marginTop: "28px", flexWrap: "wrap" }}>
            <button
              onClick={reset}
              type="button"
              style={{
                padding: "12px 20px",
                borderRadius: "999px",
                border: "1px solid var(--ui-border)",
                background: "var(--ui-text)",
                color: "var(--ui-page)",
                font: "inherit",
                fontWeight: 700,
                cursor: "pointer",
              }}
            >
              Try again
            </button>
            <Link
              href="/"
              style={{
                padding: "12px 20px",
                borderRadius: "999px",
                border: "1px solid var(--ui-border)",
                color: "inherit",
                fontWeight: 700,
                textDecoration: "none",
              }}
            >
              Back to farm
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
