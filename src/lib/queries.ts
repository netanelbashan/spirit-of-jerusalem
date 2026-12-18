import { queryOptions } from "@tanstack/react-query";
import { PRODUCTS } from "@/data/products";

/** The catalogue is part of the site, so this resolves at once; pages keep the query shape. */
export const productsQuery = queryOptions({
  queryKey: ["products"],
  queryFn: () => PRODUCTS,
  staleTime: Infinity,
});
