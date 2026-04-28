import { Suspense } from "react";
import { CategoryFilter } from "@/components/product/CategoryFilter";
import { ProductGrid } from "@/components/product/ProductGrid";
import { filterProducts } from "@/lib/filters";
import { getAllProducts } from "@/lib/data/products";
import { CATEGORIES, PRODUCT_TYPES } from "@/lib/categories";
import type {
  Category,
  ProductFilters,
  ProductType,
} from "@/types/product";

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

function pickString(value: string | string[] | undefined): string | undefined {
  if (Array.isArray(value)) return value[0];
  return value;
}

function parseFilters(raw: Record<string, string | string[] | undefined>): ProductFilters {
  const type = pickString(raw.type) as ProductType | undefined;
  const category = pickString(raw.category) as Category | undefined;
  const brand = pickString(raw.brand);
  const sort = pickString(raw.sort) as ProductFilters["sort"];
  const max = pickString(raw.max);
  const min = pickString(raw.min);
  const search = pickString(raw.q);

  return {
    type: type ?? "all",
    category: category ?? "all",
    brand,
    sort: sort ?? "featured",
    minPrice: min ? Number(min) : undefined,
    maxPrice: max ? Number(max) : undefined,
    search,
  };
}

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const raw = await searchParams;
  const filters = parseFilters(raw);
  const products = filterProducts(getAllProducts(), filters);

  const heading = buildHeading(filters);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <header className="mb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-violet-500 dark:text-cyan-400">
          Catalog
        </p>
        <h1 className="mt-1 text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl dark:text-white">
          {heading}
        </h1>
        <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
          {products.length} {products.length === 1 ? "product" : "products"}
        </p>
      </header>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[260px_1fr]">
        <Suspense fallback={null}>
          <CategoryFilter />
        </Suspense>
        <ProductGrid products={products} />
      </div>
    </div>
  );
}

function buildHeading(filters: ProductFilters): string {
  if (filters.search) return `Results for “${filters.search}”`;
  if (filters.category && filters.category !== "all") {
    const meta = CATEGORIES.find((c) => c.id === filters.category);
    return meta ? `${meta.label} gear` : "All products";
  }
  if (filters.type && filters.type !== "all") {
    const meta = PRODUCT_TYPES.find((t) => t.id === filters.type);
    return meta ? meta.label : "All products";
  }
  return "All products";
}
