import Link from "next/link";
import { ProductGrid } from "@/components/product/ProductGrid";
import { filterProducts } from "@/lib/filters";
import { getAllProducts } from "@/lib/data/products";
import { Button } from "@/components/ui/Button";
import { ArrowRightIcon, SearchIcon } from "@/components/ui/Icon";

type SearchParams = Promise<{ q?: string | string[] }>;

export default async function SearchPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const sp = await searchParams;
  const q = (Array.isArray(sp.q) ? sp.q[0] : sp.q) ?? "";
  const results = q ? filterProducts(getAllProducts(), { search: q }) : [];

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <header className="mb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-violet-500 dark:text-cyan-400">
          Search
        </p>
        <h1 className="mt-1 text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl dark:text-white">
          {q ? `Results for “${q}”` : "Find your next setup"}
        </h1>
        {q && (
          <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
            {results.length} {results.length === 1 ? "match" : "matches"}
          </p>
        )}
      </header>

      {q ? (
        results.length > 0 ? (
          <ProductGrid products={results} />
        ) : (
          <div className="rounded-3xl border border-dashed border-zinc-300 bg-white px-6 py-20 text-center dark:border-zinc-700 dark:bg-zinc-950">
            <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-zinc-100 text-zinc-500 dark:bg-zinc-900 dark:text-zinc-400">
              <SearchIcon width={24} height={24} />
            </div>
            <h2 className="mt-4 text-xl font-semibold text-zinc-900 dark:text-white">
              No results for “{q}”
            </h2>
            <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
              Try different keywords, or browse the full catalog.
            </p>
            <Link href="/products" className="mt-6 inline-block">
              <Button>
                Browse all products
                <ArrowRightIcon width={18} height={18} />
              </Button>
            </Link>
          </div>
        )
      ) : (
        <div className="rounded-3xl border border-dashed border-zinc-300 bg-white px-6 py-16 text-center dark:border-zinc-700 dark:bg-zinc-950">
          <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-zinc-100 text-zinc-500 dark:bg-zinc-900 dark:text-zinc-400">
            <SearchIcon width={24} height={24} />
          </div>
          <p className="mt-4 text-sm text-zinc-500 dark:text-zinc-400">
            Use the search bar above to find products by name, brand, or spec.
          </p>
        </div>
      )}
    </div>
  );
}
