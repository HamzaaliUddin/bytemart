"use client";

import Link from "next/link";
import { useMemo } from "react";
import { useStore } from "@/components/providers/StoreProvider";
import { ProductVisual } from "@/components/product/ProductVisual";
import { Rating } from "@/components/ui/Rating";
import { Button } from "@/components/ui/Button";
import {
  ArrowRightIcon,
  CartIcon,
  CloseIcon,
  CompareIcon,
} from "@/components/ui/Icon";
import { formatPrice } from "@/lib/utils";

export default function ComparePage() {
  const { compareItems, hydrated, toggleCompare, addToCart, clearCompare } = useStore();

  const specRows = useMemo(() => {
    const labels = new Set<string>();
    for (const product of compareItems) {
      for (const spec of product.specs) labels.add(spec.label);
    }
    return Array.from(labels);
  }, [compareItems]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <header className="mb-8 flex items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-violet-500 dark:text-cyan-400">
            Compare
          </p>
          <h1 className="mt-1 text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl dark:text-white">
            Side-by-side
          </h1>
        </div>
        {hydrated && compareItems.length > 0 && (
          <button
            type="button"
            onClick={clearCompare}
            className="text-sm text-zinc-500 underline-offset-2 hover:text-zinc-900 hover:underline dark:text-zinc-400 dark:hover:text-white"
          >
            Clear all
          </button>
        )}
      </header>

      {!hydrated ? (
        <div className="h-64 animate-pulse rounded-3xl bg-zinc-100/50 dark:bg-zinc-900/50" />
      ) : compareItems.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-zinc-300 bg-white px-6 py-20 text-center dark:border-zinc-700 dark:bg-zinc-950">
          <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-zinc-100 text-zinc-500 dark:bg-zinc-900 dark:text-zinc-400">
            <CompareIcon width={24} height={24} />
          </div>
          <h2 className="mt-4 text-xl font-semibold text-zinc-900 dark:text-white">
            Nothing to compare yet
          </h2>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
            Add up to 4 products to see them side-by-side.
          </p>
          <Link href="/products" className="mt-6 inline-block">
            <Button>
              Browse products
              <ArrowRightIcon width={18} height={18} />
            </Button>
          </Link>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-3xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
          <table className="w-full min-w-[800px] text-left text-sm">
            <thead>
              <tr>
                <th className="w-40 px-5 py-4 align-top text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  Product
                </th>
                {compareItems.map((product) => (
                  <th
                    key={product.id}
                    className="px-5 py-4 align-top"
                    style={{ width: `${100 / compareItems.length}%` }}
                  >
                    <div className="flex flex-col gap-3">
                      <div className="relative">
                        <ProductVisual
                          product={product}
                          className="aspect-[4/3] w-full"
                        />
                        <button
                          type="button"
                          onClick={() => toggleCompare(product.id)}
                          aria-label={`Remove ${product.name}`}
                          className="absolute right-2 top-2 inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-zinc-700 hover:bg-white dark:bg-zinc-900/90 dark:text-zinc-200"
                        >
                          <CloseIcon width={14} height={14} />
                        </button>
                      </div>
                      <Link
                        href={`/products/${product.slug}`}
                        className="text-base font-semibold text-zinc-900 hover:text-violet-600 dark:text-white dark:hover:text-cyan-400"
                      >
                        {product.name}
                      </Link>
                      <div className="text-xs uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                        {product.brand}
                      </div>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
              <CompareRow label="Price">
                {compareItems.map((p) => (
                  <td key={p.id} className="px-5 py-4 align-top">
                    <div className="text-base font-semibold text-zinc-900 dark:text-white">
                      {formatPrice(p.price)}
                    </div>
                    {p.originalPrice && (
                      <div className="text-xs text-zinc-400 line-through">
                        {formatPrice(p.originalPrice)}
                      </div>
                    )}
                  </td>
                ))}
              </CompareRow>

              <CompareRow label="Rating">
                {compareItems.map((p) => (
                  <td key={p.id} className="px-5 py-4 align-top">
                    <Rating value={p.rating} count={p.reviewCount} />
                  </td>
                ))}
              </CompareRow>

              <CompareRow label="Category">
                {compareItems.map((p) => (
                  <td
                    key={p.id}
                    className="px-5 py-4 align-top capitalize text-zinc-700 dark:text-zinc-300"
                  >
                    {p.category}
                  </td>
                ))}
              </CompareRow>

              {specRows.map((label) => (
                <CompareRow key={label} label={label}>
                  {compareItems.map((p) => {
                    const value = p.specs.find((s) => s.label === label)?.value;
                    return (
                      <td
                        key={p.id}
                        className="px-5 py-4 align-top text-zinc-700 dark:text-zinc-300"
                      >
                        {value ?? <span className="text-zinc-400">—</span>}
                      </td>
                    );
                  })}
                </CompareRow>
              ))}

              <tr>
                <td className="px-5 py-5" />
                {compareItems.map((p) => (
                  <td key={p.id} className="px-5 py-5 align-top">
                    <Button onClick={() => addToCart(p.id)} className="w-full">
                      <CartIcon width={16} height={16} />
                      Add to cart
                    </Button>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

function CompareRow({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <tr>
      <th className="bg-zinc-50/60 px-5 py-4 align-top text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:bg-zinc-900/60 dark:text-zinc-400">
        {label}
      </th>
      {children}
    </tr>
  );
}
