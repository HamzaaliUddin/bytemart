"use client";

import Link from "next/link";
import type { Product } from "@/types/product";
import { Badge } from "@/components/ui/Badge";
import { Rating } from "@/components/ui/Rating";
import { ProductVisual } from "@/components/product/ProductVisual";
import { CartIcon, CompareIcon, HeartIcon } from "@/components/ui/Icon";
import { cn, discountPercent, formatPrice } from "@/lib/utils";
import { useStore } from "@/components/providers/StoreProvider";

const BADGE_LABELS: Record<NonNullable<Product["badges"]>[number], string> = {
  bestseller: "Best seller",
  deal: "Deal",
  new: "New",
  limited: "Limited",
};

const BADGE_TONES: Record<
  NonNullable<Product["badges"]>[number],
  "bestseller" | "deal" | "new" | "limited"
> = {
  bestseller: "bestseller",
  deal: "deal",
  new: "new",
  limited: "limited",
};

export function ProductCard({ product }: { product: Product }) {
  const {
    addToCart,
    toggleWishlist,
    toggleCompare,
    isInWishlist,
    isInCompare,
  } = useStore();
  const discount = discountPercent(product.price, product.originalPrice);
  const wished = isInWishlist(product.id);
  const compared = isInCompare(product.id);

  return (
    <article
      className="group relative flex flex-col overflow-hidden rounded-3xl border border-zinc-200/80 bg-white/70 backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-zinc-300 hover:shadow-xl hover:shadow-violet-500/5 dark:border-zinc-800/80 dark:bg-zinc-950/70 dark:hover:border-zinc-700"
    >
      <Link
        href={`/products/${product.slug}`}
        className="relative block aspect-[16/10] overflow-hidden"
      >
        <ProductVisual
          product={product}
          className="h-full w-full transition-transform duration-500 group-hover:scale-[1.04]"
        />
        <div className="absolute left-3 top-3 flex flex-col gap-1.5">
          {discount > 0 && <Badge tone="deal">-{discount}%</Badge>}
          {product.badges?.map((b) => (
            <Badge key={b} tone={BADGE_TONES[b]}>
              {BADGE_LABELS[b]}
            </Badge>
          ))}
        </div>
        <div className="pointer-events-none absolute right-3 top-3 flex flex-col gap-2 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <ActionButton
            label={wished ? "Remove from wishlist" : "Add to wishlist"}
            onClick={(e) => {
              e.preventDefault();
              toggleWishlist(product.id);
            }}
            active={wished}
          >
            <HeartIcon filled={wished} width={16} height={16} />
          </ActionButton>
          <ActionButton
            label={compared ? "Remove from compare" : "Add to compare"}
            onClick={(e) => {
              e.preventDefault();
              toggleCompare(product.id);
            }}
            active={compared}
          >
            <CompareIcon width={16} height={16} />
          </ActionButton>
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <div className="mb-1 text-xs uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
          {product.brand}
        </div>
        <Link
          href={`/products/${product.slug}`}
          className="text-base font-semibold leading-tight text-zinc-900 transition-colors hover:text-violet-600 dark:text-white dark:hover:text-cyan-400"
        >
          {product.name}
        </Link>
        <p className="mt-2 line-clamp-2 text-sm text-zinc-500 dark:text-zinc-400">
          {product.shortDescription}
        </p>

        <div className="mt-3">
          <Rating value={product.rating} count={product.reviewCount} />
        </div>

        <div className="mt-auto flex items-end justify-between pt-4">
          <div>
            <div className="flex items-baseline gap-2">
              <span className="text-xl font-semibold text-zinc-900 dark:text-white">
                {formatPrice(product.price)}
              </span>
              {product.originalPrice && (
                <span className="text-sm text-zinc-400 line-through dark:text-zinc-600">
                  {formatPrice(product.originalPrice)}
                </span>
              )}
            </div>
            <div className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
              {product.stock > 0 ? "In stock" : "Out of stock"}
            </div>
          </div>
          <button
            type="button"
            onClick={() => addToCart(product.id)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-zinc-900 text-white transition-all duration-300 hover:bg-gradient-to-r hover:from-cyan-400 hover:to-violet-500 dark:bg-white dark:text-zinc-900"
            aria-label={`Add ${product.name} to cart`}
          >
            <CartIcon width={18} height={18} />
          </button>
        </div>
      </div>
    </article>
  );
}

function ActionButton({
  label,
  active,
  onClick,
  children,
}: {
  label: string;
  active?: boolean;
  onClick: (e: React.MouseEvent<HTMLButtonElement>) => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className={cn(
        "pointer-events-auto inline-flex h-9 w-9 items-center justify-center rounded-full backdrop-blur transition-all",
        active
          ? "bg-violet-500 text-white"
          : "bg-white/85 text-zinc-700 hover:bg-white dark:bg-zinc-900/85 dark:text-zinc-200 dark:hover:bg-zinc-900",
      )}
    >
      {children}
    </button>
  );
}
