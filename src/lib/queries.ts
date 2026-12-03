import { queryOptions } from "@tanstack/react-query";
import { listProducts } from "./shop.functions";

export const productsQuery = queryOptions({
  queryKey: ["products"],
  queryFn: () => listProducts(),
  staleTime: 30_000,
});
