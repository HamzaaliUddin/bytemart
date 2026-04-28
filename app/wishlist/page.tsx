"use client";

import Link from "next/link";
import { useStore } from "@/components/providers/StoreProvider";
import { ProductGrid } from "@/components/product/ProductGrid";
import { Button } from "@/components/ui/Button";
import { ArrowRightIcon, HeartIcon } from "@/components/ui/Icon";

export default function WishlistPage() {
  const { wishlistItems, hydrated } = useStore();

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <header className="mb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-violet-500 dark:text-cyan-400">
          Wishlist
        </p>
        <h1 className="mt-1 text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl dark:text-white">
          Saved for later
        </h1>
      </header>

      {!hydrated ? (
        <div className="h-64 animate-pulse rounded-3xl bg-zinc-100/50 dark:bg-zinc-900/50" />
      ) : wishlistItems.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-zinc-300 bg-white px-6 py-20 text-center dark:border-zinc-700 dark:bg-zinc-950">
          <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-zinc-100 text-zinc-500 dark:bg-zinc-900 dark:text-zinc-400">
            <HeartIcon width={24} height={24} />
          </div>
          <h2 className="mt-4 text-xl font-semibold text-zinc-900 dark:text-white">
            Your wishlist is empty
          </h2>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
            Tap the heart on any product to save it here.
          </p>
          <Link href="/products" className="mt-6 inline-block">
            <Button>
              Browse products
              <ArrowRightIcon width={18} height={18} />
            </Button>
          </Link>
        </div>
      ) : (
        <ProductGrid products={wishlistItems} />
      )}
    </div>
  );
}
