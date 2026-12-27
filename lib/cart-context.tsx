"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { CartItem } from "./types";

const STORAGE_KEY = "rifora_cart_v2";

type CartContextValue = {
  items: CartItem[];
  siap: boolean;
  addItem: (item: CartItem) => void;
  removeItem: (packageId: string) => void;
  setQty: (packageId: string, qty: number) => void;
  clear: () => void;
  count: number;
};

const CartContext = createContext<CartContextValue | null>(null);

/** Keranjang hanya menyimpan paket dan jumlahnya. Nama dan harga selalu diambil terbaru dari database. */
export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [siap, setSiap] = useState(false);

  useEffect(() => {
    try {
      const isi = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
      if (Array.isArray(isi)) setItems(isi.filter((i) => typeof i?.packageId === "string" && i.qty > 0));
    } catch {
      /* isi keranjang rusak, mulai dari kosong */
    }
    setSiap(true);
  }, []);

  useEffect(() => {
    if (!siap) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      /* penyimpanan browser ditutup, keranjang tetap jalan selama halaman terbuka */
    }
  }, [items, siap]);

  const batas = (n: number) => Math.min(20, Math.max(1, n));
  const addItem = (item: CartItem) =>
    setItems((p) => (p.some((i) => i.packageId === item.packageId) ? p.map((i) => (i.packageId === item.packageId ? { ...i, qty: batas(i.qty + item.qty) } : i)) : [...p, item]));
  const removeItem = (id: string) => setItems((p) => p.filter((i) => i.packageId !== id));
  const setQty = (id: string, qty: number) => setItems((p) => p.map((i) => (i.packageId === id ? { ...i, qty: batas(qty) } : i)));
  const count = useMemo(() => items.reduce((s, i) => s + i.qty, 0), [items]);

  return <CartContext.Provider value={{ items, siap, addItem, removeItem, setQty, clear: () => setItems([]), count }}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside <CartProvider>");
  return ctx;
}
