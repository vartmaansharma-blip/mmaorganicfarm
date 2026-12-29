"use client";

import Link from "next/link";
import { PublicInformationLayout } from "@/app/components/public-information-layout";
import styles from "./status.module.css";

export default function RootError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <PublicInformationLayout
      eyebrow="Temporary issue"
      title="This page could not load."
      intro="Your saved orders and plans were not changed. Try reloading the page, or head back to the farm home."
    >
      <section>
        <h2>Next steps</h2>
        <div className={styles.actions} role="alert">
          <button className={styles.primary} onClick={reset} type="button">
            Try again
          </button>
          <Link className={styles.secondary} href="/shop">
            Browse the shop
          </Link>
          <Link className={styles.secondary} href="/">
            Back to home
          </Link>
        </div>
      </section>
    </PublicInformationLayout>
  );
}
