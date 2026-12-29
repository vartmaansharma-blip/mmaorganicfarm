import { createClient } from "@/lib/supabase/server";
import { nextDeliveryDateInIndia } from "@/lib/delivery-calendar";
import { deliveryThresholdCopy } from "@/lib/delivery-pricing";
import { DEFAULT_ORDER_FEES } from "@/lib/product-prices";
import { publicMetadata } from "@/lib/public-metadata";
import { readProductCatalogue } from "@/lib/product-prices-server";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SHOP_PRODUCTS } from "@/lib/shop-products";
import { ShopHero } from "./shop-hero";
import styles from "./shop.module.css";
const siteUrl = "https://mmaorganicfarm.vercel.app";

export const metadata: Metadata = publicMetadata(
  "/shop",
  "Shop Milk, Paneer & Ghee in Jamshedpur",
  "Order fresh farm milk, 500 g paneer, and 500 g ghee in Jamshedpur from M'ma Organic Farm. Choose a one-time delivery or build a monthly schedule.",
);
export default async function ShopPage() {
  const client = await createClient();
  const [{ prices }, { data: { user } }] = await Promise.all([readProductCatalogue(), client.auth.getUser()]);
  const date = nextDeliveryDateInIndia();
  const master = user ? await client.rpc("read_master_delivery_schedule", { p_from: date, p_through: date }) : null;
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
          { "@type": "ListItem", position: 2, name: "Shop", item: `${siteUrl}/shop` },
        ],
      },
      {
        "@type": "ItemList",
        name: "M'ma Organic Farm Shop",
        itemListElement: SHOP_PRODUCTS.map((p, index) => ({
          "@type": "ListItem",
          position: index + 1,
          url: `${siteUrl}/shop/${p.id}`,
          name: p.name,
        })),
      },
    ],
  };
  return (
    <main id="shop-main">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <ShopHero />
      <section className={styles.catalogue} aria-labelledby="counter-title">
        <div className={styles.sectionHeading}>
          <h2 id="counter-title">From our counter.</h2>
          <p>Three everyday favourites</p>
        </div>
        {master?.data ? <Link className={styles.masterSchedule} href="/calendar?view=weekly" prefetch={false}>Use your weekly schedule →</Link> : null}
        <div className={styles.products}>
          {SHOP_PRODUCTS.map((p) => (
            <Link
              href={`/shop/${p.id}`}
              prefetch={false}
              className={styles.productCard}
              key={p.id}
            >
              <Image
                src={p.image}
                alt={p.alt}
                width={800}
                height={1000}
                sizes="(max-width: 600px) 80px, 30vw"
              />
              <div>
                <h3>{p.name}</h3>
                <p>
                  ₹{prices[p.id]} / {p.unit}
                </p>
                <p className={styles.productCopy}>{p.description}</p>
              </div>
              <span aria-hidden="true">↗</span>
            </Link>
          ))}
        </div>
      </section>
      <section className={styles.answers} aria-labelledby="know-title">
        <h2 id="know-title">Good to know.</h2>
        <details>
          <summary>One delivery or a routine?</summary>
          <p>
            Choose One-time for a single delivery, or Scheduled to build your
            delivery routine. Milk, paneer and ghee can each have their own
            dates within one shared prepaid month. Choose only what you need.
          </p>
        </details>
        <details>
          <summary>What will I pay?</summary>
          <p>
            Product prices are shown beside each item. Milk is ₹{prices.milk} per litre
            with bottle return; new glass bottles add ₹{prices.bottle} per litre. One-time
            delivery is ₹{prices.delivery_once ?? DEFAULT_ORDER_FEES.delivery_once}. Scheduled orders
            have a one-month fee waiver from your first plan, then ₹{prices.delivery_scheduled ?? DEFAULT_ORDER_FEES.delivery_scheduled} per
            delivery. {deliveryThresholdCopy(prices)} Handling and platform fees are listed on the pricing page and before payment. Review your full order
            before payment.
          </p>
          <Link href="/pricing">See pricing details →</Link>
        </details>
        <details>
          <summary>Can you deliver to my home?</summary>
          <p>
            Enter your delivery details at checkout so the farm can check your
            address and available capacity. A selected date is not a confirmed
            delivery until your order is accepted.
          </p>
          <Link href="/shipping">Delivery information →</Link>
        </details>
      </section>
    </main>
  );
}
