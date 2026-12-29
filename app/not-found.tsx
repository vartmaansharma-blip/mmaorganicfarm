import type { Metadata } from "next";
import Link from "next/link";
import { PublicInformationLayout } from "@/app/components/public-information-layout";
import styles from "./status.module.css";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <PublicInformationLayout
      eyebrow="Page not found"
      title="We could not find that page."
      intro="The link may have changed or the address may have a typo. Use one of the links below to continue."
    >
      <section>
        <h2>Continue browsing</h2>
        <div className={styles.actions}>
          <Link className={styles.primary} href="/shop">
            Browse the shop
          </Link>
          <Link className={styles.secondary} href="/">
            Back to home
          </Link>
          <Link className={styles.secondary} href="/contact">
            Contact the farm
          </Link>
        </div>
      </section>
    </PublicInformationLayout>
  );
}
