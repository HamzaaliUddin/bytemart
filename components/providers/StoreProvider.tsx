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
import { readJSON, writeJSON } from "@/lib/storage";
import { getProductById } from "@/lib/data/products";
import type { CartLine, Product } from "@/types/product";

const CART_KEY = "bytemart:cart";
const WISHLIST_KEY = "bytemart:wishlist";
const COMPARE_KEY = "bytemart:compare";
const COMPARE_LIMIT = 4;

interface StoreState {
  cart: CartLine[];
  wishlist: string[];
  compare: string[];
  hydrated: boolean;
}

interface StoreActions {
  addToCart: (productId: string, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  setQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  toggleCompare: (productId: string) => void;
  clearCompare: () => void;
  isInWishlist: (productId: string) => boolean;
  isInCompare: (productId: string) => boolean;
}

interface StoreDerived {
  cartCount: number;
  cartSubtotal: number;
  cartItems: { product: Product; quantity: number }[];
  wishlistItems: Product[];
  compareItems: Product[];
}

type StoreValue = StoreState & StoreActions & StoreDerived;

const StoreContext = createContext<StoreValue | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartLine[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [compare, setCompare] = useState<string[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setCart(readJSON<CartLine[]>(CART_KEY, []));
    setWishlist(readJSON<string[]>(WISHLIST_KEY, []));
    setCompare(readJSON<string[]>(COMPARE_KEY, []));
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) writeJSON(CART_KEY, cart);
  }, [cart, hydrated]);

  useEffect(() => {
    if (hydrated) writeJSON(WISHLIST_KEY, wishlist);
  }, [wishlist, hydrated]);

  useEffect(() => {
    if (hydrated) writeJSON(COMPARE_KEY, compare);
  }, [compare, hydrated]);

  const addToCart = useCallback((productId: string, quantity = 1) => {
    setCart((prev) => {
      const existing = prev.find((line) => line.productId === productId);
      if (existing) {
        return prev.map((line) =>
          line.productId === productId
            ? { ...line, quantity: line.quantity + quantity }
            : line,
        );
      }
      return [...prev, { productId, quantity }];
    });
  }, []);

  const removeFromCart = useCallback((productId: string) => {
    setCart((prev) => prev.filter((line) => line.productId !== productId));
  }, []);

  const setQuantity = useCallback((productId: string, quantity: number) => {
    setCart((prev) => {
      if (quantity <= 0) {
        return prev.filter((line) => line.productId !== productId);
      }
      return prev.map((line) =>
        line.productId === productId ? { ...line, quantity } : line,
      );
    });
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const toggleWishlist = useCallback((productId: string) => {
    setWishlist((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId],
    );
  }, []);

  const toggleCompare = useCallback((productId: string) => {
    setCompare((prev) => {
      if (prev.includes(productId)) {
        return prev.filter((id) => id !== productId);
      }
      if (prev.length >= COMPARE_LIMIT) {
        return [...prev.slice(1), productId];
      }
      return [...prev, productId];
    });
  }, []);

  const clearCompare = useCallback(() => setCompare([]), []);

  const isInWishlist = useCallback(
    (productId: string) => wishlist.includes(productId),
    [wishlist],
  );

  const isInCompare = useCallback(
    (productId: string) => compare.includes(productId),
    [compare],
  );

  const derived = useMemo<StoreDerived>(() => {
    const cartItems = cart
      .map((line) => {
        const product = getProductById(line.productId);
        return product ? { product, quantity: line.quantity } : null;
      })
      .filter((v): v is { product: Product; quantity: number } => v !== null);

    const cartCount = cartItems.reduce((sum, line) => sum + line.quantity, 0);
    const cartSubtotal = cartItems.reduce(
      (sum, line) => sum + line.product.price * line.quantity,
      0,
    );

    const wishlistItems = wishlist
      .map((id) => getProductById(id))
      .filter((p): p is Product => p !== undefined);

    const compareItems = compare
      .map((id) => getProductById(id))
      .filter((p): p is Product => p !== undefined);

    return { cartItems, cartCount, cartSubtotal, wishlistItems, compareItems };
  }, [cart, wishlist, compare]);

  const value: StoreValue = {
    cart,
    wishlist,
    compare,
    hydrated,
    addToCart,
    removeFromCart,
    setQuantity,
    clearCart,
    toggleWishlist,
    toggleCompare,
    clearCompare,
    isInWishlist,
    isInCompare,
    ...derived,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreValue {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error("useStore must be used within a StoreProvider");
  }
  return ctx;
}
