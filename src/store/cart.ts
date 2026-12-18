"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

export interface CartItem {
  id: number;
  name: string;
  slug: string;
  priceMinor: number;
  currencySymbol: string;
  currencyMinorUnit: number;
  image: string;
  category: string;
  quantity: number;
}

interface CartState {
  items: CartItem[];
  isOpen: boolean;
  addItem: (item: Omit<CartItem, "quantity">, quantity?: number) => void;
  removeItem: (id: number) => void;
  updateQuantity: (id: number, quantity: number) => void;
  clearCart: () => void;
  openCart: () => void;
  closeCart: () => void;
  setOpen: (open: boolean) => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      isOpen: false,
      addItem: (item, quantity = 1) =>
        set((state) => {
          const safeQty = Math.max(1, Math.min(99, quantity));
          const existing = state.items.find((i) => i.id === item.id);
          if (existing) {
            return {
              isOpen: true,
              items: state.items.map((i) =>
                i.id === item.id
                  ? { ...i, quantity: Math.min(99, i.quantity + safeQty) }
                  : i
              ),
            };
          }
          return {
            isOpen: true,
            items: [...state.items, { ...item, quantity: safeQty }],
          };
        }),
      removeItem: (id) =>
        set((state) => ({
          items: state.items.filter((i) => i.id !== id),
        })),
      updateQuantity: (id, quantity) =>
        set((state) => {
          if (quantity <= 0) {
            return { items: state.items.filter((i) => i.id !== id) };
          }
          const clamped = Math.min(99, quantity);
          return {
            items: state.items.map((i) =>
              i.id === id ? { ...i, quantity: clamped } : i
            ),
          };
        }),
      clearCart: () => set({ items: [] }),
      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),
      setOpen: (open) => set({ isOpen: open }),
    }),
    {
      name: "parashar-handicrafts-cart",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ items: state.items }),
    }
  )
);
