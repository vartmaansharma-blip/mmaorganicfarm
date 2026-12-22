import { publicMetadata } from "@/lib/public-metadata";
import { readProductCatalogue } from "@/lib/product-prices-server";
import { siteUrl } from "@/lib/site-url";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isShopProduct } from "@/lib/shop-draft";
import { shopProduct } from "@/lib/shop-products";
import { ProductDetails } from "../product-details";
type Props = {
  params: Promise<{
    product: string;
  }>;
};
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { product } = await params;
  if (!isShopProduct(product)) return {};
  const p = shopProduct(product);
  return publicMetadata(`/shop/${product}`, p.name, p.description);
}
export default async function ProductPage({ params }: Props) {
  const { product } = await params;
  if (!isShopProduct(product)) notFound();
  const { prices } = await readProductCatalogue();
  const p = shopProduct(product, prices);
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${siteUrl}/shop/${product}#product`,
    name: p.name,
    description: p.description,
    image: `${siteUrl}${p.image}`,
    brand: { "@type": "Brand", name: "M'ma Organic Farm" },
    offers: {
      "@type": "Offer",
      price: String(p.price),
      priceCurrency: "INR",
      url: `${siteUrl}/shop/${product}`,
      eligibleRegion: { "@type": "City", name: "Jamshedpur" },
    },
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
