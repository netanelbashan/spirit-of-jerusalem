import { createServerFn } from "@tanstack/react-start";
import { PRODUCT_COLUMNS, type Product } from "./catalog";
import { createPublicClient } from "./public-db.server";
import { orderSchema } from "./shop.schemas";
import { resolveSiteImage } from "./images";

export const listProducts = createServerFn({ method: "GET" }).handler(async (): Promise<Product[]> => {
  const { data, error } = await createPublicClient()
    .from("products")
    .select(PRODUCT_COLUMNS)
    .eq("is_active", true)
    .order("is_featured", { ascending: false })
    .order("created_at", { ascending: true });
  if (error) {
    console.error("listProducts failed", error.message);
    throw new Error("Could not load the boutique");
  }
  return data.map((product) => ({ ...product, images: product.images.map(resolveSiteImage) }));
});

export type PlaceOrderResult =
  | { ok: true; orderNumber: string; totalIls: number }
  | { ok: false; reason: "out_of_stock" | "failed" };

export const placeOrder = createServerFn({ method: "POST" })
  .inputValidator((input) => orderSchema.parse(input))
  .handler(async ({ data }): Promise<PlaceOrderResult> => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: result, error } = await supabaseAdmin.rpc("place_order", {
      p_customer: data.customer,
      p_items: data.items,
    });
    if (error) {
      const stockProblem = error.message.includes("OUT_OF_STOCK") || error.message.includes("PRODUCT_UNAVAILABLE");
      if (!stockProblem) console.error("placeOrder failed", error.message);
      return { ok: false, reason: stockProblem ? "out_of_stock" : "failed" };
    }
    const record = (result ?? {}) as Record<string, unknown>;
    const orderNumber = record["order_number"];
    const totalIls = record["total_ils"];
    if (typeof orderNumber !== "string" || typeof totalIls !== "number") {
      return { ok: false, reason: "failed" };
    }
    return { ok: true, orderNumber, totalIls };
  });
