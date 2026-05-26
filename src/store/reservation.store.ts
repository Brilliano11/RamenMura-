"use client";

import { create } from "zustand";

import type { CartItem } from "@/types/restaurant.types";

type ReservationStore = {
  cart: CartItem[];
  addItem: (item: CartItem) => void;
  increment: (menuId: string) => void;
  decrement: (menuId: string) => void;
  removeItem: (menuId: string) => void;
  clear: () => void;
};

export const useReservationStore = create<ReservationStore>((set) => ({
  cart: [],
  addItem: (item) =>
    set((state) => {
      const existing = state.cart.find(
        (cartItem) =>
          cartItem.menuId === item.menuId &&
          cartItem.spicyLevel === item.spicyLevel &&
          cartItem.toppings.join(",") === item.toppings.join(","),
      );

      if (!existing) {
        return { cart: [...state.cart, item] };
      }

      return {
        cart: state.cart.map((cartItem) =>
          cartItem === existing
            ? { ...cartItem, quantity: cartItem.quantity + item.quantity }
            : cartItem,
        ),
      };
    }),
  increment: (menuId) =>
    set((state) => ({
      cart: state.cart.map((item) =>
        item.menuId === menuId ? { ...item, quantity: item.quantity + 1 } : item,
      ),
    })),
  decrement: (menuId) =>
    set((state) => ({
      cart: state.cart
        .map((item) =>
          item.menuId === menuId
            ? { ...item, quantity: Math.max(0, item.quantity - 1) }
            : item,
        )
        .filter((item) => item.quantity > 0),
    })),
  removeItem: (menuId) =>
    set((state) => ({
      cart: state.cart.filter((item) => item.menuId !== menuId),
    })),
  clear: () => set({ cart: [] }),
}));
