"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from "react";
import type { Course } from "@/types/course";

interface CartContextType {
  items: Course[];
  addItem: (course: Course) => void;
  removeItem: (courseId: string) => void;
  isInCart: (courseId: string) => boolean;
  clearCart: () => void;
}

const CartContext = createContext<CartContextType | null>(null);
const CART_KEY = "kodemy_cart";

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<Course[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem(CART_KEY);
    if (stored) {
      try {
        setItems(JSON.parse(stored));
      } catch {
        localStorage.removeItem(CART_KEY);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(items));
  }, [items]);

  const addItem = useCallback((course: Course) => {
    setItems((prev) => {
      if (prev.some((c) => c.id === course.id)) return prev;
      return [...prev, course];
    });
  }, []);

  const removeItem = useCallback((courseId: string) => {
    setItems((prev) => prev.filter((c) => c.id !== courseId));
  }, []);

  const isInCart = useCallback(
    (courseId: string) => items.some((c) => c.id === courseId),
    [items]
  );

  const clearCart = useCallback(() => setItems([]), []);

  return (
    <CartContext.Provider
      value={{ items, addItem, removeItem, isInCart, clearCart }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
