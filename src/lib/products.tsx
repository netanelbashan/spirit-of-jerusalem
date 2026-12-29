"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { Product } from "./catalog";

const ProductsContext = createContext<Product[]>([]);

/** The catalogue comes from the server once per page load, for every part of the site. */
export function ProductsProvider({
  products,
  children,
}: {
  products: Product[];
  children: ReactNode;
}) {
  return <ProductsContext.Provider value={products}>{children}</ProductsContext.Provider>;
}

export const useProducts = () => useContext(ProductsContext);
