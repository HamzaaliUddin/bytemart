"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useCallback, useMemo, type ChangeEvent } from "react";
import { CATEGORIES, PRODUCT_TYPES } from "@/lib/categories";
import { getBrands, getPriceRange } from "@/lib/data/products";
import { cn } from "@/lib/utils";

type Param = "type" | "category" | "brand" | "max" | "sort";

export function CategoryFilter({ className }: { className?: string }) {
  const router = useRouter();
  const params = useSearchParams();
  const brands = useMemo(() => getBrands(), []);
  const { min, max } = useMemo(() => getPriceRange(), []);

  const currentType = params.get("type") ?? "all";
  const currentCategory = params.get("category") ?? "all";
  const currentBrand = params.get("brand") ?? "all";
  const currentMax = Number(params.get("max") ?? max);
  const currentSort = params.get("sort") ?? "featured";

  const update = useCallback(
    (next: Partial<Record<Param, string | null>>) => {
      const sp = new URLSearchParams(params.toString());
      for (const [key, value] of Object.entries(next)) {
        if (value === null || value === "all" || value === "") sp.delete(key);
        else sp.set(key, value);
      }
      const search = sp.toString();
      router.push(search ? `/products?${search}` : "/products");
    },
    [params, router],
  );

  const reset = () => router.push("/products");

  return (
    <aside className={cn("flex flex-col gap-6", className)}>
      <FilterSection title="Sort by">
        <select
          value={currentSort}
          onChange={(e: ChangeEvent<HTMLSelectElement>) => update({ sort: e.target.value })}
          className="h-10 w-full rounded-xl border border-zinc-200 bg-white px-3 text-sm text-zinc-900 focus:border-violet-400 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100"
        >
          <option value="featured">Featured</option>
          <option value="price-asc">Price: low to high</option>
          <option value="price-desc">Price: high to low</option>
          <option value="rating">Top rated</option>
          <option value="newest">Newest</option>
        </select>
      </FilterSection>

      <FilterSection title="Type">
        <div className="flex flex-col gap-1">
          <Pill active={currentType === "all"} onClick={() => update({ type: null })}>
            All types
          </Pill>
          {PRODUCT_TYPES.map((t) => (
            <Pill
              key={t.id}
              active={currentType === t.id}
              onClick={() => update({ type: t.id })}
            >
              {t.label}
            </Pill>
          ))}
        </div>
      </FilterSection>

      <FilterSection title="Category">
        <div className="flex flex-col gap-1">
          <Pill
            active={currentCategory === "all"}
            onClick={() => update({ category: null })}
          >
            All categories
          </Pill>
          {CATEGORIES.map((c) => (
            <Pill
              key={c.id}
              active={currentCategory === c.id}
              onClick={() => update({ category: c.id })}
            >
              <span className="mr-2">{c.icon}</span>
              {c.label}
            </Pill>
          ))}
        </div>
      </FilterSection>

      <FilterSection title="Brand">
        <select
          value={currentBrand}
          onChange={(e: ChangeEvent<HTMLSelectElement>) =>
            update({ brand: e.target.value === "all" ? null : e.target.value })
          }
          className="h-10 w-full rounded-xl border border-zinc-200 bg-white px-3 text-sm text-zinc-900 focus:border-violet-400 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100"
        >
          <option value="all">All brands</option>
          {brands.map((b) => (
            <option key={b} value={b}>
              {b}
            </option>
          ))}
        </select>
      </FilterSection>

      <FilterSection title="Max price">
        <input
          type="range"
          min={min}
          max={max}
          step={50}
          value={Math.min(currentMax, max)}
          onChange={(e) => update({ max: e.target.value })}
          className="w-full accent-violet-500"
          aria-label="Maximum price"
        />
        <div className="mt-1 flex justify-between text-xs text-zinc-500 dark:text-zinc-400">
          <span>${min.toLocaleString()}</span>
          <span className="font-medium text-zinc-900 dark:text-white">
            up to ${Math.min(currentMax, max).toLocaleString()}
          </span>
          <span>${max.toLocaleString()}</span>
        </div>
      </FilterSection>

      <button
        type="button"
        onClick={reset}
        className="text-left text-sm text-zinc-500 underline-offset-2 hover:text-zinc-900 hover:underline dark:text-zinc-400 dark:hover:text-white"
      >
        Reset filters
      </button>
    </aside>
  );
}

function FilterSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
        {title}
      </h3>
      {children}
    </div>
  );
}

function Pill({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "rounded-xl px-3 py-2 text-left text-sm transition-colors",
        active
          ? "bg-zinc-900 text-white dark:bg-white dark:text-zinc-900"
          : "text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800",
      )}
    >
      {children}
    </button>
  );
}
