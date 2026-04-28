"use client";

import { useStore } from "@/components/providers/StoreProvider";
import { Button } from "@/components/ui/Button";
import { ArrowRightIcon } from "@/components/ui/Icon";
import { formatPrice } from "@/lib/utils";

const FLAT_SHIPPING = 0;
const TAX_RATE = 0.07;

export function CartSummary() {
  const { cartSubtotal, cartCount } = useStore();
  const tax = Math.round(cartSubtotal * TAX_RATE);
  const total = cartSubtotal + tax + FLAT_SHIPPING;

  return (
    <aside className="rounded-3xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950">
      <h2 className="text-lg font-semibold text-zinc-900 dark:text-white">Order summary</h2>
      <dl className="mt-4 space-y-2 text-sm">
        <Row label={`Subtotal (${cartCount} ${cartCount === 1 ? "item" : "items"})`}>
          {formatPrice(cartSubtotal)}
        </Row>
        <Row label="Estimated tax">{formatPrice(tax)}</Row>
        <Row label="Shipping">
          {FLAT_SHIPPING === 0 ? "Free" : formatPrice(FLAT_SHIPPING)}
        </Row>
      </dl>
      <div className="my-4 h-px bg-zinc-200 dark:bg-zinc-800" />
      <div className="flex items-baseline justify-between">
        <span className="text-sm text-zinc-500 dark:text-zinc-400">Total</span>
        <span className="text-2xl font-semibold text-zinc-900 dark:text-white">
          {formatPrice(total)}
        </span>
      </div>
      <Button size="lg" className="mt-6 w-full" disabled={cartCount === 0}>
        Checkout
        <ArrowRightIcon width={18} height={18} />
      </Button>
      <p className="mt-3 text-center text-xs text-zinc-500 dark:text-zinc-400">
        Demo project — no real payments are processed.
      </p>
    </aside>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between">
      <dt className="text-zinc-500 dark:text-zinc-400">{label}</dt>
      <dd className="font-medium text-zinc-900 dark:text-white">{children}</dd>
    </div>
  );
}
