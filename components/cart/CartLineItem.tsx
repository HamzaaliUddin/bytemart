"use client";

import Link from "next/link";
import type { Product } from "@/types/product";
import { useStore } from "@/components/providers/StoreProvider";
import { ProductVisual } from "@/components/product/ProductVisual";
import { MinusIcon, PlusIcon, TrashIcon } from "@/components/ui/Icon";
import { formatPrice } from "@/lib/utils";

export function CartLineItem({ product, quantity }: { product: Product; quantity: number }) {
  const { setQuantity, removeFromCart } = useStore();

  return (
    <li className="flex gap-4 border-b border-zinc-200 py-5 last:border-b-0 dark:border-zinc-800">
      <Link
        href={`/products/${product.slug}`}
        className="block h-24 w-32 shrink-0 overflow-hidden rounded-2xl"
      >
        <ProductVisual product={product} className="h-full w-full" />
      </Link>

      <div className="flex flex-1 flex-col">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="text-xs uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              {product.brand}
            </div>
            <Link
              href={`/products/${product.slug}`}
              className="text-base font-semibold text-zinc-900 hover:text-violet-600 dark:text-white dark:hover:text-cyan-400"
            >
              {product.name}
            </Link>
            <p className="mt-1 line-clamp-1 text-sm text-zinc-500 dark:text-zinc-400">
              {product.shortDescription}
            </p>
          </div>
          <button
            type="button"
            onClick={() => removeFromCart(product.id)}
            aria-label={`Remove ${product.name} from cart`}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full text-zinc-500 hover:bg-red-500/10 hover:text-red-600 dark:text-zinc-400"
          >
            <TrashIcon width={16} height={16} />
          </button>
        </div>

        <div className="mt-auto flex items-end justify-between pt-3">
          <div className="inline-flex items-center rounded-full border border-zinc-200 dark:border-zinc-800">
            <button
              type="button"
              onClick={() => setQuantity(product.id, quantity - 1)}
              aria-label="Decrease quantity"
              className="inline-flex h-9 w-9 items-center justify-center text-zinc-700 hover:bg-zinc-100 dark:text-zinc-200 dark:hover:bg-zinc-800"
            >
              <MinusIcon width={14} height={14} />
            </button>
            <span className="min-w-8 text-center text-sm font-medium tabular-nums text-zinc-900 dark:text-white">
              {quantity}
            </span>
            <button
              type="button"
              onClick={() => setQuantity(product.id, quantity + 1)}
              aria-label="Increase quantity"
              className="inline-flex h-9 w-9 items-center justify-center text-zinc-700 hover:bg-zinc-100 dark:text-zinc-200 dark:hover:bg-zinc-800"
            >
              <PlusIcon width={14} height={14} />
            </button>
          </div>
          <div className="text-right">
            <div className="text-base font-semibold text-zinc-900 dark:text-white">
              {formatPrice(product.price * quantity)}
            </div>
            {quantity > 1 && (
              <div className="text-xs text-zinc-500 dark:text-zinc-400">
                {formatPrice(product.price)} each
              </div>
            )}
          </div>
        </div>
      </div>
    </li>
  );
}
