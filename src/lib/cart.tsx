import { createContext, useContext, useEffect, useMemo, useState, ReactNode } from "react";
import { products, type Product } from "./products";

type Item = { slug: string; qty: number };
type Ctx = {
  items: Item[];
  add: (slug: string, qty?: number) => void;
  remove: (slug: string) => void;
  setQty: (slug: string, qty: number) => void;
  clear: () => void;
  open: boolean;
  setOpen: (v: boolean) => void;
  count: number;
  subtotal: number;
  detailed: { product: Product; qty: number }[];
};

const CartCtx = createContext<Ctx | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<Item[]>([]);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const raw = localStorage.getItem("rh_cart");
      if (raw) setItems(JSON.parse(raw));
    } catch {}
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    localStorage.setItem("rh_cart", JSON.stringify(items));
  }, [items]);

  const add = (slug: string, qty = 1) => {
    setItems((prev) => {
      const ex = prev.find((i) => i.slug === slug);
      if (ex) return prev.map((i) => (i.slug === slug ? { ...i, qty: i.qty + qty } : i));
      return [...prev, { slug, qty }];
    });
    setOpen(true);
  };
  const remove = (slug: string) => setItems((p) => p.filter((i) => i.slug !== slug));
  const setQty = (slug: string, qty: number) =>
    setItems((p) => (qty <= 0 ? p.filter((i) => i.slug !== slug) : p.map((i) => (i.slug === slug ? { ...i, qty } : i))));
  const clear = () => setItems([]);

  const detailed = useMemo(
    () =>
      items
        .map((i) => {
          const product = products.find((p) => p.slug === i.slug);
          return product ? { product, qty: i.qty } : null;
        })
        .filter(Boolean) as { product: Product; qty: number }[],
    [items],
  );

  const count = items.reduce((s, i) => s + i.qty, 0);
  const subtotal = detailed.reduce((s, d) => s + d.product.price * d.qty, 0);

  return (
    <CartCtx.Provider value={{ items, add, remove, setQty, clear, open, setOpen, count, subtotal, detailed }}>
      {children}
    </CartCtx.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartCtx);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}
