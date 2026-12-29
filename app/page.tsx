import { FARM_PHONE, FARM_PHONE_LINK, farmWhatsApp } from "@/lib/farm-contact";
import { readProductCatalogue } from "@/lib/product-prices-server";
import { SHOP_PRODUCTS } from "@/lib/shop-products";
import Image from "next/image";
import Link from "next/link";
import { referralsEnabled } from "@/lib/referrals";
import { ReferralBadge } from "@/app/components/referral-badge";
import { LandingConversionTracking } from "@/app/components/landing-conversion-tracking";
import { CapsuleNavigation } from "@/app/components/capsule-navigation";
import { RisingGlassHero } from "@/app/components/rising-glass-hero";
import { RoutinePlanner } from "@/app/components/routine-planner";
import landingStyles from "./landing.module.css";

const orderPath = "/shop";
const whatsappContact = farmWhatsApp("Hello M'ma Organic Farm, I have a question about fresh milk delivery.");

const trust = [
  {
    title: "20 years operating",
    copy: "Two decades of producing and delivering dairy for local families.",
  },
  {
    title: "500+ families served",
    copy: "A daily routine already trusted in hundreds of Jamshedpur homes.",
  },
  {
    title: "1,000+ L every day",
    copy: "Real daily production behind every scheduled milk delivery.",
  },
];

const features = [
  {
    number: "01",
    title: "Choose your routine",
    copy: "Select the days and milk quantity that fit your household.",
  },
  {
    number: "02",
    title: "Review your schedule",
    copy: "Choose your dates within one prepaid calendar month and review them before payment.",
  },
  {
    number: "03",
    title: "Delivered in glass",
    copy: "Choose your bottle option before reviewing the complete plan.",
  },
];

const officialPoints = [
  {
    label: "Choose your week",
    copy: "Select delivery days and set the litres you need on each day.",
  },
  {
    label: "Choose your bottle",
    copy: "Pick the bottle arrangement that works for your household.",
  },
  {
    label: "Add your details",
    copy: "Sign in once and add the phone number and address needed for delivery.",
  },
  {
    label: "Review your plan",
    copy: "See the schedule and total clearly before you continue.",
  },
];

const landingFaqs = [
  {
    question: "Can I order just once before starting a monthly routine?",
    answer:
      "Yes. In the shop you can choose One-time for a single delivery of milk, paneer, or ghee, or switch to Scheduled to build a prepaid calendar month with no automatic renewal.",
  },
  {
    question: "How does the glass bottle option work?",
    answer:
      "You can select bottle return for the standard litre rate, or choose new glass bottles at checkout. The exact per-litre bottle price is shown before you pay.",
  },
  {
    question: "What if I need to change or skip a delivery day?",
    answer:
      "Contact the farm before preparation begins so changes can be reviewed against your order status. Existing milk-credit plans carry full skipped days forward to the end of the plan.",
  },
  {
    question: "Which areas do you deliver to?",
    answer:
      "We serve eligible homes in Jamshedpur, Jharkhand. You enter your address during ordering so the farm can confirm availability before accepting payment.",
  },
];

const siteUrl = "https://mmaorganicfarm.vercel.app";

const structuredData = (milkPrice: number) => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      name: "M'ma Organic Farm",
      url: siteUrl,
      inLanguage: "en-IN",
    },
    {
      "@type": "LocalBusiness",
      "@id": `${siteUrl}/#business`,
      name: "M'ma Organic Farm",
      url: siteUrl,
      telephone: FARM_PHONE,
      image: `${siteUrl}/og-milk.jpg`,
      priceRange: `₹${milkPrice} per litre`,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Jamshedpur",
        addressRegion: "Jharkhand",
        addressCountry: "IN",
      },
      areaServed: {
        "@type": "City",
        name: "Jamshedpur",
      },
      description:
        "M'ma Organic Farm delivers fresh farm milk, paneer, and ghee to Jamshedpur homes with glass bottle delivery.",
    },
    {
      "@type": "Product",
      "@id": `${siteUrl}/#fresh-farm-milk`,
      name: "Fresh Farm Milk",
      brand: {
        "@type": "Brand",
        name: "M'ma Organic Farm",
      },
      image: `${siteUrl}/shop/milk.webp`,
      description:
        `Fresh farm milk for Jamshedpur homes, offered at ₹${milkPrice} per litre with glass bottle delivery.`,
      offers: {
        "@type": "Offer",
        price: String(milkPrice),
        priceCurrency: "INR",
        availability: "https://schema.org/InStock",
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          price: String(milkPrice),
          priceCurrency: "INR",
          unitText: "litre",
        },
        url: `${siteUrl}/shop/milk`,
        eligibleRegion: {
          "@type": "City",
          name: "Jamshedpur",
        },
      },
    },
  ],
});

export default async function Home() {
  const [{ prices }, showReferrals] = await Promise.all([readProductCatalogue(), referralsEnabled()]);
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData(prices.milk)) }}
      />

      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <LandingConversionTracking />
      <CapsuleNavigation />

      <main className={landingStyles.main} id="main">
        <RisingGlassHero />

        <div id="site-content" className={landingStyles.content} tabIndex={-1}>
        <section className="confidence-strip" aria-label="Why families choose M'ma Organic Farm">
          {trust.map((item) => (
            <article key={item.title}>
              <h2>{item.title}</h2>
              <p>{item.copy}</p>
            </article>
          ))}
        </section>

        <div className="ticker" role="region" tabIndex={0} aria-label="M'ma Organic Farm ordering summary">
          <div>
            <span>
              M&apos;MA ORGANIC FARM ✦ FRESH FROM FARM ✦ 20 YEARS OPERATING ✦ 500+ FAMILIES ✦ ₹{prices.milk} PER LITRE ✦ BUILD YOUR MILK PLAN ✦
            </span>
            <span aria-hidden="true">
              M&apos;MA ORGANIC FARM ✦ FRESH FROM FARM ✦ 20 YEARS OPERATING ✦ 500+ FAMILIES ✦ ₹{prices.milk} PER LITRE ✦ BUILD YOUR MILK PLAN ✦
            </span>
          </div>
        </div>

        <section className="milk-section section" id="milk">
          <div className="section-heading">
            <p className="eyebrow">Fresh milk, without the daily decision</p>
            <h2>
              Plan it once.
              <br />
              Wake up to fresh.
            </h2>
          </div>

          <div className="milk-layout">
            <article className="milk-visual">
              <Image src="/farm/bottle.webp" alt="M'ma Organic Farm milk bottle at the farm" width={1122} height={1402} sizes="(max-width: 720px) calc(100vw - 40px), 45vw" />
              <div className="price-tag">
                <strong>₹{prices.milk}</strong>
                <span>/ litre</span>
              </div>
            </article>

            <div className="milk-details">
              <p className="large-copy">
                Your week. Your quantity. Fresh milk from the farm.
              </p>
              <div className="feature-list">
                {features.map((item) => (
                  <div key={item.number}>
                    <span>{item.number}</span>
                    <h3>{item.title}</h3>
                    <p>{item.copy}</p>
                  </div>
                ))}
              </div>
              <a className="button button-yellow" href={orderPath} data-conversion="plan_cta_click" data-location="landing">
                Build my weekly plan <span>↗</span>
              </a>
            </div>
          </div>

          <RoutinePlanner milkPrice={prices.milk} bottlePrice={prices.bottle} />
        </section>

        <section className={`${landingStyles.counterSection} section`} id="counter" aria-labelledby="landing-counter-title">
          <div className={landingStyles.counterHeading}>
            <div>
              <p className="eyebrow">From our counter</p>
              <h2 id="landing-counter-title">
                Milk, paneer &amp; ghee.
                <br />
                One farm delivery.
              </h2>
            </div>
            <Link className={landingStyles.counterAll} href="/shop" prefetch={false}>
              Explore the shop <span aria-hidden="true">↗</span>
            </Link>
          </div>

          <div className={landingStyles.counterGrid}>
            {SHOP_PRODUCTS.map((product) => (
              <Link
                key={product.id}
                href={`/shop/${product.id}`}
                prefetch={false}
                className={landingStyles.counterCard}
              >
                <div className={landingStyles.counterMedia}>
                  <Image
                    src={product.image}
                    alt={product.alt}
                    width={800}
                    height={1000}
                    sizes="(max-width: 720px) calc(100vw - 40px), 30vw"
                  />
                </div>
                <div className={landingStyles.counterBody}>
                  <div className={landingStyles.counterTitleRow}>
                    <h3>{product.name}</h3>
                    <span className={landingStyles.counterPrice}>
                      ₹{prices[product.id]} <small>/ {product.unit}</small>
                    </span>
                  </div>
                  <p>{product.description}</p>
                  <span className={landingStyles.counterAction}>
                    Choose &amp; schedule <span aria-hidden="true">→</span>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section className="about-section section" id="about">
          <div className={`glass-story ${landingStyles.storySplit}`}>
            <div className={landingStyles.storyCopy}>
              <p className="eyebrow">Why M&apos;ma</p>
              <h2>
                20 years of farm dairy.
                <br />
                Trusted every morning.
              </h2>
              <p>
                M&apos;ma Organic Farm is for families who do not want milk to feel
                anonymous. For two decades, the farm has focused on health-minded
                dairy, careful handling and fresh milk delivery for Jamshedpur
                homes.
              </p>
              <p>
                The farm serves more than 500 families and produces over 1,000 L
                of milk each day. Speak directly with the farm team about your delivery,
                the milk and the bottle arrangement before starting your plan.
              </p>
              <div className="story-metrics">
                <div>
                  <strong>20 yrs</strong>
                  <span>farm operation</span>
                </div>
                <div>
                  <strong>500+</strong>
                  <span>families served</span>
                </div>
                <div>
                  <strong>1,000 L+</strong>
                  <span>daily milk production</span>
                </div>
              </div>
            </div>
            <figure className={landingStyles.storyPhoto}>
              <Image
                src="/shop/farm-basket-olive.webp"
                alt="A woven basket holding M'ma milk, a 500 g ghee jar and a wrapped 500 g paneer pack"
                width={900}
                height={1125}
                sizes="(max-width: 900px) calc(100vw - 40px), 38vw"
              />
            </figure>
          </div>
        </section>

        <section className="official-section section" aria-label="How to start a milk plan">
          <div className="section-heading official-heading">
            <p className="eyebrow">Start in four clear steps</p>
            <h2>
              From first click
              <br />
              to planned delivery.
            </h2>
            <p>
              Build a milk routine around your household instead of placing the
              same order again every morning.
            </p>
          </div>

          <div className={`official-grid ${landingStyles.stepsRail}`}>
            {officialPoints.map((item, index) => (
              <article key={item.label}>
                <span className={landingStyles.stepBadge} aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3>{item.label}</h3>
                <p>{item.copy}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="farm-section section" id="farm">
          <div className="section-heading farm-heading">
            <p className="eyebrow">Behind every bottle</p>
            <h2>
              A real farm.
              <br />
              A visible process.
            </h2>
            <p>These are real moments from the farm, not stock photography.</p>
          </div>

          <div className="farm-gallery">
            <figure className="farm-card farm-card-large">
              <Image src="/farm/cowshed.webp" alt="Cows resting in the farm cowshed" width={1040} height={780} sizes="(max-width: 720px) calc(100vw - 40px), 60vw" />
              <figcaption>Comfort and daily care</figcaption>
            </figure>
            <figure className="farm-card">
              <Image src="/farm/milking-station.webp" alt="Visitors viewing the farm milking station" width={1032} height={774} sizes="(max-width: 720px) calc(100vw - 40px), 40vw" />
              <figcaption>The farm in view</figcaption>
            </figure>
          </div>
        </section>

        <section className={`${landingStyles.faqSection} section`} aria-labelledby="landing-faq-title">
          <div className={landingStyles.faqLayout}>
            <div className={landingStyles.faqIntro}>
              <p className="eyebrow">Good to know</p>
              <h2 id="landing-faq-title">
                Questions before
                <br />
                your first morning.
              </h2>
              <p>
                Clear answers about bottles, schedules, and delivery across Jamshedpur.
              </p>
            </div>
            <div className={landingStyles.faqList}>
              {landingFaqs.map((faq) => (
                <details key={faq.question} className={landingStyles.faqItem}>
                  <summary>{faq.question}</summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="closing-section">
          <p className="eyebrow">Ready for a better milk routine?</p>
          <h2>
            Build your monthly
            <br />
            {" "}milk plan today.
          </h2>
          <p>Choose your dates and quantities, then review your schedule before payment.</p>
          <div className="closing-actions">
            <a className="button button-dark" href={orderPath} data-conversion="plan_cta_click" data-location="landing">
              Start my milk plan <span>↗</span>
            </a>
            <a className="button button-light" href={FARM_PHONE_LINK} data-conversion="call_click" data-location="closing">
              Call to order <span>↗</span>
            </a>
          </div>
        </section>

        <footer className="site-footer">
          <div className="footer-identity">
            <a className="brand footer-brand" href="#home">
              <span className="brand-mark" aria-hidden="true" />
              <span className="brand-copy">
                <strong>M&apos;ma Organic Farm</strong>
              </span>
            </a>
            <p>Fresh from farm · Jamshedpur</p>
          </div>
          <nav className="footer-links" aria-label="Business information">
            <a href="/pricing">Pricing</a>
            <a href="/shipping">Delivery</a>
            <a href="/contact">Contact</a>
            <a href="/terms">Terms</a>
            <a href="/privacy">Privacy</a>
            <a href="/cancellation-refunds">Cancellations &amp; refunds</a>
          </nav>
          <p className="footer-copyright">© 2026 M&apos;ma Organic Farm</p>
        </footer>
        </div>
      </main>

      {showReferrals ? <ReferralBadge /> : null}
      <a
        className="whatsapp-float"
        href={whatsappContact} data-conversion="whatsapp_click" data-location="floating_contact"
        aria-label="Chat with M'ma Organic Farm on WhatsApp"
      >
        <Image src="/whatsapp.svg" alt="" aria-hidden="true" width={28} height={28} />
        <small>Order milk</small>
      </a>
    </>
  );
}
