"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CartItem } from "@/types";

type CartState = {
  items: CartItem[];
  isOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  toggleDrawer: () => void;
  addItem: (item: CartItem) => void;
  removeItem: (id: string, color?: string, size?: string) => void;
  updateQuantity: (
    id: string,
    quantity: number,
    color?: string,
    size?: string,
  ) => void;
  clearCart: () => void;
};

const matchItem = (
  item: CartItem,
  id: string,
  color?: string,
  size?: string,
) =>
  item.id === id &&
  (item.color || "") === (color || "") &&
  (item.size || "") === (size || "");

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      isOpen: false,
      openDrawer: () => set({ isOpen: true }),
      closeDrawer: () => set({ isOpen: false }),
      toggleDrawer: () => set((s) => ({ isOpen: !s.isOpen })),
      addItem: (newItem) =>
        set((state) => {
          const existing = state.items.find((i) =>
            matchItem(i, newItem.id, newItem.color, newItem.size),
          );
          if (existing) {
            return {
              isOpen: true,
              items: state.items.map((i) =>
                matchItem(i, newItem.id, newItem.color, newItem.size)
                  ? { ...i, quantity: i.quantity + newItem.quantity }
                  : i,
              ),
            };
          }
          return {
            isOpen: true,
            items: [...state.items, newItem],
          };
        }),
      removeItem: (id, color, size) =>
        set((state) => ({
          items: state.items.filter((i) => !matchItem(i, id, color, size)),
        })),
      updateQuantity: (id, quantity, color, size) =>
        set((state) => {
          if (quantity <= 0) {
            return {
              items: state.items.filter((i) => !matchItem(i, id, color, size)),
            };
          }
          return {
            items: state.items.map((i) =>
              matchItem(i, id, color, size) ? { ...i, quantity } : i,
            ),
          };
        }),
      clearCart: () => set({ items: [] }),
    }),
    {
      name: "fh-shopping-bag",
      partialize: (state) => ({ items: state.items }),
    },
  ),
);

