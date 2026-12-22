import Link from "next/link";
import { PublicInformationLayout } from "./components/public-information-layout";

export default function NotFound() {
  return (
    <PublicInformationLayout
      eyebrow="Page not found"
      intro="The page you requested is not available or may have moved."
      title="We couldn't find that page"
    >
      <section>
        <h2>Where to go next</h2>
        <div>
          <p>
            Return to the <Link href="/">farm home page</Link>, browse{" "}
            <Link href="/shop">our products</Link>, or view{" "}
            <Link href="/pricing">pricing and delivery plans</Link>.
          </p>
        </div>
      </section>
    </PublicInformationLayout>
  );
}
