import { publicMetadata } from "@/lib/public-metadata";
import { readProductCatalogue } from "@/lib/product-prices-server";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isShopProduct, type ShopProductId } from "@/lib/shop-draft";
import { shopProduct } from "@/lib/shop-products";
import { ProductDetails } from "../product-details";

const siteUrl = "https://mmaorganicfarm.vercel.app";

const PRODUCT_SEO: Record<ShopProductId, { title: string; description: string }> = {
  milk: {
    title: "Fresh Farm Milk Delivery in Jamshedpur",
    description:
      "Order fresh farm milk in Jamshedpur with glass bottle delivery from M'ma Organic Farm. Choose a one-time order or build a monthly delivery schedule.",
  },
  paneer: {
    title: "Fresh Farm Paneer (500 g) in Jamshedpur",
    description:
      "Order fresh 500 g farm paneer in Jamshedpur from M'ma Organic Farm. Add it to a one-time basket or schedule regular home deliveries.",
  },
  ghee: {
    title: "Pure Farm Ghee (500 g) in Jamshedpur",
    description:
      "Order 500 g farm ghee in Jamshedpur from M'ma Organic Farm. Delivered directly to your door as a one-time order or on your monthly calendar.",
  },
};

type Props = {
  params: Promise<{
    product: string;
  }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { product } = await params;
  if (!isShopProduct(product)) return {};
  const p = shopProduct(product);
  const seo = PRODUCT_SEO[product];
  return publicMetadata(`/shop/${product}`, seo.title, seo.description, {
    url: p.image,
    alt: p.alt,
  });
}

export default async function ProductPage({ params }: Props) {
  const { product } = await params;
  if (!isShopProduct(product)) notFound();
  const { prices } = await readProductCatalogue();
  const p = shopProduct(product, prices);
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
          { "@type": "ListItem", position: 2, name: "Shop", item: `${siteUrl}/shop` },
          { "@type": "ListItem", position: 3, name: p.name, item: `${siteUrl}/shop/${product}` },
        ],
      },
      {
        "@type": "Product",
        "@id": `${siteUrl}/shop/${product}#product`,
        name: p.name,
        brand: { "@type": "Brand", name: "M'ma Organic Farm" },
        image: `${siteUrl}${p.image}`,
        description: PRODUCT_SEO[product].description,
        offers: {
          "@type": "Offer",
          price: String(p.price),
          priceCurrency: "INR",
          availability: "https://schema.org/InStock",
          priceSpecification: {
            "@type": "UnitPriceSpecification",
            price: String(p.price),
            priceCurrency: "INR",
            unitText: p.unit,
          },
          url: `${siteUrl}/shop/${product}`,
          eligibleRegion: {
            "@type": "City",
            name: "Jamshedpur",
          },
        },
      },
    ],
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <ProductDetails key={product} id={product} />
    </>
  );
}
