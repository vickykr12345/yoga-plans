"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { User, YogaPlan, CartItem, Order } from "@/types";

interface StoreState {
  // Auth
  user: User | null;
  isAuthenticated: boolean;
  setUser: (user: User | null) => void;
  logout: () => void;

  // Cart
  cart: CartItem[];
  addToCart: (plan: YogaPlan) => void;
  removeFromCart: (planId: string) => void;
  updateCartQuantity: (planId: string, quantity: number) => void;
  clearCart: () => void;
  getCartTotal: () => number;
  getCartCount: () => number;

  // Orders
  orders: Order[];
  addOrder: (order: Order) => void;
  getOrders: () => Order[];

  // UI
  isAuthModalOpen: boolean;
  setIsAuthModalOpen: (isOpen: boolean) => void;
}

export const useStore = create<StoreState>()(
  persist(
    (set, get) => ({
      // Auth
      user: null,
      isAuthenticated: false,
      setUser: (user) => set({ user, isAuthenticated: !!user }),
      logout: () => set({ user: null, isAuthenticated: false }),

      // Cart
      cart: [],
      addToCart: (plan) => {
        const cart = get().cart;
        const existingItem = cart.find((item) => item.plan.id === plan.id);
        if (existingItem) {
          set({
            cart: cart.map((item) =>
              item.plan.id === plan.id
                ? { ...item, quantity: item.quantity + 1 }
                : item,
            ),
          });
        } else {
          set({ cart: [...cart, { plan, quantity: 1 }] });
        }
      },
      removeFromCart: (planId) =>
        set({ cart: get().cart.filter((item) => item.plan.id !== planId) }),
      updateCartQuantity: (planId, quantity) =>
        set({
          cart: get().cart.map((item) =>
            item.plan.id === planId ? { ...item, quantity } : item,
          ),
        }),
      clearCart: () => set({ cart: [] }),
      getCartTotal: () =>
        get().cart.reduce(
          (total, item) => total + item.plan.price * item.quantity,
          0,
        ),
      getCartCount: () =>
        get().cart.reduce((count, item) => count + item.quantity, 0),

      // Orders
      orders: [],
      addOrder: (order) => set({ orders: [...get().orders, order] }),
      getOrders: () => get().orders,

      // UI
      isAuthModalOpen: false,
      setIsAuthModalOpen: (isOpen) => set({ isAuthModalOpen: isOpen }),
    }),
    {
      name: "pranaflow-storage",
    },
  ),
);
