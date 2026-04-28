"use client";

import { useState } from "react";
import { useStore } from "@/components/providers/StoreProvider";
import { Button } from "@/components/ui/Button";
import {
  CartIcon,
  CheckIcon,
  CompareIcon,
  HeartIcon,
  MinusIcon,
  PlusIcon,
} from "@/components/ui/Icon";
import type { Product } from "@/types/product";
import { cn } from "@/lib/utils";

export function ProductActions({ product }: { product: Product }) {
  const { addToCart, toggleWishlist, toggleCompare, isInWishlist, isInCompare } = useStore();
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);
  const wished = isInWishlist(product.id);
  const compared = isInCompare(product.id);

  const onAdd = () => {
    addToCart(product.id, quantity);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1600);
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-3">
        <div className="inline-flex items-center rounded-full border border-zinc-200 dark:border-zinc-800">
          <button
            type="button"
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            aria-label="Decrease quantity"
            className="inline-flex h-11 w-11 items-center justify-center rounded-l-full text-zinc-700 hover:bg-zinc-100 dark:text-zinc-200 dark:hover:bg-zinc-800"
          >
            <MinusIcon width={16} height={16} />
          </button>
          <span className="min-w-10 text-center text-sm font-medium tabular-nums text-zinc-900 dark:text-white">
            {quantity}
          </span>
          <button
            type="button"
            onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
            aria-label="Increase quantity"
            className="inline-flex h-11 w-11 items-center justify-center rounded-r-full text-zinc-700 hover:bg-zinc-100 dark:text-zinc-200 dark:hover:bg-zinc-800"
          >
            <PlusIcon width={16} height={16} />
          </button>
        </div>
        <span className="text-xs text-zinc-500 dark:text-zinc-400">
          {product.stock} in stock
        </span>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <Button onClick={onAdd} size="lg" className="flex-1">
          {justAdded ? (
            <>
              <CheckIcon width={18} height={18} /> Added to cart
            </>
          ) : (
            <>
              <CartIcon width={18} height={18} /> Add to cart
            </>
          )}
        </Button>
        <Button
          variant="outline"
          size="lg"
          onClick={() => toggleWishlist(product.id)}
          className={cn(wished && "border-violet-400 text-violet-600 dark:text-violet-300")}
        >
          <HeartIcon filled={wished} width={18} height={18} />
          {wished ? "Wishlisted" : "Wishlist"}
        </Button>
        <Button
          variant="outline"
          size="lg"
          onClick={() => toggleCompare(product.id)}
          className={cn(compared && "border-cyan-400 text-cyan-600 dark:text-cyan-300")}
        >
          <CompareIcon width={18} height={18} />
          {compared ? "In compare" : "Compare"}
        </Button>
      </div>
    </div>
  );
}
