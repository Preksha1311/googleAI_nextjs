"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

export interface BoardItem {
  key: string;
  type: "product" | "project";
  id: number;
  name: string;
  slug: string;
  image: string;
  variantId?: number;
  variantLabel?: string;
  sku?: string;
  quantity: number;
  productUrl: string;
  priceMinor?: number;
  currencySymbol?: string;
  currencyMinorUnit?: number;
}

interface BoardState {
  items: BoardItem[];
  isOpen: boolean;
  addItem: (
    item: Omit<BoardItem, "key" | "quantity">,
    options?: { quantity?: number; openDrawer?: boolean }
  ) => void;
  removeItem: (key: string) => void;
  updateQuantity: (key: string, quantity: number) => void;
  clearBoard: () => void;
  openBoard: () => void;
  closeBoard: () => void;
  setOpen: (open: boolean) => void;
}

export function makeBoardKey(
  type: "product" | "project",
  id: number,
  variantId?: number
): string {
  return `${type}-${id}-${variantId ?? "default"}`;
}

export const useBoardStore = create<BoardState>()(
  persist(
    (set) => ({
      items: [],
      isOpen: false,
      addItem: (item, options) =>
        set((state) => {
          const qty = Math.max(1, Math.min(99, options?.quantity ?? 1));
          const key = makeBoardKey(item.type, item.id, item.variantId);
          const openDrawer = options?.openDrawer ?? true;
          const existing = state.items.find((i) => i.key === key);
          if (existing) {
            return {
              isOpen: openDrawer ? true : state.isOpen,
              items: state.items.map((i) =>
                i.key === key
                  ? { ...i, quantity: Math.min(99, i.quantity + qty) }
                  : i
              ),
            };
          }
          return {
            isOpen: openDrawer ? true : state.isOpen,
            items: [...state.items, { ...item, key, quantity: qty }],
          };
        }),
      removeItem: (key) =>
        set((state) => ({
          items: state.items.filter((i) => i.key !== key),
        })),
      updateQuantity: (key, quantity) =>
        set((state) => {
          if (quantity <= 0) {
            return { items: state.items.filter((i) => i.key !== key) };
          }
          const clamped = Math.min(99, quantity);
          return {
            items: state.items.map((i) =>
              i.key === key ? { ...i, quantity: clamped } : i
            ),
          };
        }),
      clearBoard: () => set({ items: [] }),
      openBoard: () => set({ isOpen: true }),
      closeBoard: () => set({ isOpen: false }),
      setOpen: (open) => set({ isOpen: open }),
    }),
    {
      name: "parashar-handicrafts-board",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ items: state.items }),
    }
  )
);
