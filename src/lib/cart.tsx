"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { UPGRADES, type CartLine, type Upgrade } from "./catalog";

const STORAGE_KEY = "soj-bag";

interface CartValue {
  lines: CartLine[];
  count: number;
  ready: boolean;
  add: (productId: string, quantity: number, max: number, upgrade?: Upgrade) => void;
  /** One upgrade per piece in the bag; none means the regular fitting. */
  setUpgrade: (productId: string, upgrade: Upgrade | undefined) => void;
  setQuantity: (productId: string, quantity: number) => void;
  remove: (productId: string) => void;
  clear: () => void;
}

const CartContext = createContext<CartValue | null>(null);

function readStored(): CartLine[] {
  try {
    const raw: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
    if (!Array.isArray(raw)) return [];
    return raw.flatMap((item: unknown) => {
      if (typeof item !== "object" || item === null) return [];
      const record = item as Record<string, unknown>;
      const productId = record["productId"];
      const quantity = record["quantity"];
      const upgrade = UPGRADES.find((item) => item === record["upgrade"]);
      return typeof productId === "string" && typeof quantity === "number" && quantity > 0
        ? [{ productId, quantity: Math.floor(quantity), ...(upgrade && { upgrade }) }]
        : [];
    });
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setLines(readStored());
    setReady(true);
    // Another tab changed the bag: take its version, or this tab would overwrite it.
    const onStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY || event.key === null) setLines(readStored());
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
    } catch {
      // storage unavailable
    }
  }, [lines, ready]);

  const add = useCallback((productId: string, quantity: number, max: number, upgrade?: Upgrade) => {
    setLines((current) => {
      const existing = current.find((line) => line.productId === productId);
      const next = Math.min((existing?.quantity ?? 0) + quantity, max);
      if (next < 1) return current;
      return existing
        ? current.map((line) => (line.productId === productId ? { ...line, quantity: next } : line))
        : [...current, { productId, quantity: next, ...(upgrade && { upgrade }) }];
    });
  }, []);

  const setQuantity = useCallback((productId: string, quantity: number) => {
    setLines((current) =>
      quantity < 1
        ? current.filter((line) => line.productId !== productId)
        : current.map((line) => (line.productId === productId ? { ...line, quantity } : line)),
    );
  }, []);

  const setUpgrade = useCallback((productId: string, upgrade: Upgrade | undefined) => {
    setLines((current) =>
      current.map((line) =>
        line.productId === productId
          ? { productId, quantity: line.quantity, ...(upgrade && { upgrade }) }
          : line,
      ),
    );
  }, []);

  const remove = useCallback((productId: string) => {
    setLines((current) => current.filter((line) => line.productId !== productId));
  }, []);

  const clear = useCallback(() => setLines([]), []);

  const value = useMemo<CartValue>(
    () => ({
      lines,
      count: lines.reduce((sum, line) => sum + line.quantity, 0),
      ready,
      add,
      setQuantity,
      setUpgrade,
      remove,
      clear,
    }),
    [lines, ready, add, setQuantity, setUpgrade, remove, clear],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartValue {
  const value = useContext(CartContext);
  if (!value) throw new Error("useCart must be used inside CartProvider");
  return value;
}
