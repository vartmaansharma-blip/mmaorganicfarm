import "server-only";
import { cache } from "react";
import {
  createClient as createSupabaseClient,
  type SupabaseClient,
} from "@supabase/supabase-js";
import {
  productPricesFromPaise,
  type ProductCatalogue,
} from "./product-prices";

// Cookie-free public client so RootLayout can read public catalogue prices
// without opting static pages into dynamic cookie-based rendering.
function createPublicClient(): SupabaseClient {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) {
    throw Error("Product prices are temporarily unavailable. Please try again.");
  }
  return createSupabaseClient(url, key, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
}

// React cache deduplicates this public lookup within one server request. It is
// not a process-wide price cache, so a saved catalogue is visible immediately.
export const readProductCatalogue = cache(
  async (): Promise<ProductCatalogue> => {
    const client = createPublicClient();
    const { data, error } = await client
      .from("farm_catalog_prices")
      .select("revision,prices")
      .single();
    if (error || !data)
      throw Error(
        "Product prices are temporarily unavailable. Please try again.",
      );
    return {
      revision: data.revision,
      prices: productPricesFromPaise(data.prices),
    };
  },
);

export async function readOrderProductPrices(
  client: SupabaseClient,
  orderId: string,
) {
  const { data, error } = await client.rpc("order_product_prices", {
    p_order_id: orderId,
  });
  if (error || !data)
    throw Error("The agreed order prices could not be verified.");
  return productPricesFromPaise(data);
}
