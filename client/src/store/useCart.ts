import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Product, ProductColor } from "@/data/catalog";

export interface CartItem {
  productId: string;
  slug: string;
  name: string;
  image: string;
  price: number;
  stock: number;
  quantity: number;
  size: string;
  color: ProductColor;
}

interface CartState {
  items: CartItem[];
  isOpen: boolean;
  open: () => void;
  close: () => void;
  add: (product: Product, size: string, color: ProductColor, quantity?: number) => void;
  remove: (productId: string, size: string, colorName: string) => void;
  updateQty: (productId: string, size: string, colorName: string, quantity: number) => void;
  clear: () => void;
  count: () => number;
  subtotal: () => number;
}

const keyOf = (id: string, size: string, color: string) => `${id}-${size}-${color}`;

export const useCart = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,
      open: () => set({ isOpen: true }),
      close: () => set({ isOpen: false }),
      add: (product, size, color, quantity = 1) => {
        const stock = Math.min(10, Math.max(0, product.stock));
        if (stock === 0) return;
        const items = [...get().items];
        const key = keyOf(product.id, size, color.name);
        const existing = items.find(
          (i) => keyOf(i.productId, i.size, i.color.name) === key,
        );
        if (existing) existing.quantity = Math.min(stock, existing.quantity + quantity);
        else {
          items.push({
            productId: product.id,
            slug: product.slug,
            name: product.name,
            image: product.images[0],
            price: product.price,
            stock,
            quantity: Math.min(stock, quantity),
            size,
            color,
          });
        }
        set({ items, isOpen: true });
      },
      remove: (productId, size, colorName) =>
        set({
          items: get().items.filter(
            (i) => keyOf(i.productId, i.size, i.color.name) !== keyOf(productId, size, colorName),
          ),
        }),
      updateQty: (productId, size, colorName, quantity) => {
        if (quantity < 1) {
          get().remove(productId, size, colorName);
          return;
        }
        set({
          items: get().items.map((i) =>
            keyOf(i.productId, i.size, i.color.name) === keyOf(productId, size, colorName)
              ? { ...i, quantity: Math.min(quantity, Math.min(10, i.stock || 10)) }
              : i,
          ),
        });
      },
      clear: () => set({ items: [] }),
      count: () => get().items.reduce((n, i) => n + i.quantity, 0),
      subtotal: () => get().items.reduce((n, i) => n + i.price * i.quantity, 0),
    }),
    { name: "vasara-cart" },
  ),
);
