"use client";

import Link from "next/link";
import { useStore } from "@/components/providers/StoreProvider";
import { CartLineItem } from "@/components/cart/CartLineItem";
import { CartSummary } from "@/components/cart/CartSummary";
import { Button } from "@/components/ui/Button";
import { ArrowRightIcon, CartIcon } from "@/components/ui/Icon";

export default function CartPage() {
  const { cartItems, hydrated, clearCart } = useStore();

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <header className="mb-8 flex items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-violet-500 dark:text-cyan-400">
            Cart
          </p>
          <h1 className="mt-1 text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl dark:text-white">
            Your cart
          </h1>
        </div>
        {hydrated && cartItems.length > 0 && (
          <button
            type="button"
            onClick={clearCart}
            className="text-sm text-zinc-500 underline-offset-2 hover:text-zinc-900 hover:underline dark:text-zinc-400 dark:hover:text-white"
          >
            Clear cart
          </button>
        )}
      </header>

      {!hydrated ? (
        <CartSkeleton />
      ) : cartItems.length === 0 ? (
        <EmptyCart />
      ) : (
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_360px]">
          <ul className="rounded-3xl border border-zinc-200 bg-white px-6 dark:border-zinc-800 dark:bg-zinc-950">
            {cartItems.map(({ product, quantity }) => (
              <CartLineItem
                key={product.id}
                product={product}
                quantity={quantity}
              />
            ))}
          </ul>
          <CartSummary />
        </div>
      )}
    </div>
  );
}

function EmptyCart() {
  return (
    <div className="rounded-3xl border border-dashed border-zinc-300 bg-white px-6 py-20 text-center dark:border-zinc-700 dark:bg-zinc-950">
      <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-zinc-100 text-zinc-500 dark:bg-zinc-900 dark:text-zinc-400">
        <CartIcon width={24} height={24} />
      </div>
      <h2 className="mt-4 text-xl font-semibold text-zinc-900 dark:text-white">
        Your cart is empty
      </h2>
      <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
        Add a laptop, desktop, or accessory to get started.
      </p>
      <Link href="/products" className="mt-6 inline-block">
        <Button>
          Browse products
          <ArrowRightIcon width={18} height={18} />
        </Button>
      </Link>
    </div>
  );
}

function CartSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_360px]">
      <div className="h-64 animate-pulse rounded-3xl border border-zinc-200 bg-zinc-100/50 dark:border-zinc-800 dark:bg-zinc-900/50" />
      <div className="h-64 animate-pulse rounded-3xl border border-zinc-200 bg-zinc-100/50 dark:border-zinc-800 dark:bg-zinc-900/50" />
    </div>
  );
}
