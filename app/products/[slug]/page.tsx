import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getAllProducts,
  getProductBySlug,
  getRelatedProducts,
} from "@/lib/data/products";
import { Badge } from "@/components/ui/Badge";
import { Rating } from "@/components/ui/Rating";
import { ProductActions } from "@/components/product/ProductActions";
import { ProductGrid } from "@/components/product/ProductGrid";
import { ProductVisual } from "@/components/product/ProductVisual";
import { SpecTable } from "@/components/product/SpecTable";
import { Section } from "@/components/layout/Section";
import { ArrowRightIcon, CheckIcon } from "@/components/ui/Icon";
import { discountPercent, formatPrice } from "@/lib/utils";
import { getCategory } from "@/lib/categories";

export function generateStaticParams() {
  return getAllProducts().map((p) => ({ slug: p.slug }));
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const related = getRelatedProducts(product, 4);
  const discount = discountPercent(product.price, product.originalPrice);
  const categoryMeta = getCategory(product.category);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <nav className="mb-6 flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
        <Link href="/" className="hover:text-zinc-900 dark:hover:text-white">
          Home
        </Link>
        <ArrowRightIcon width={12} height={12} />
        <Link href="/products" className="hover:text-zinc-900 dark:hover:text-white">
          Products
        </Link>
        {categoryMeta && (
          <>
            <ArrowRightIcon width={12} height={12} />
            <Link
              href={`/products?category=${product.category}`}
              className="hover:text-zinc-900 dark:hover:text-white"
            >
              {categoryMeta.label}
            </Link>
          </>
        )}
      </nav>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
        <div className="flex flex-col gap-3">
          <ProductVisual product={product} className="aspect-[4/3]" />
          <div className="grid grid-cols-3 gap-3">
            {[0, 1, 2].map((i) => (
              <ProductVisual
                key={i}
                product={product}
                className="aspect-square cursor-pointer opacity-80 hover:opacity-100"
              />
            ))}
          </div>
        </div>

        <div>
          <div className="flex flex-wrap items-center gap-2">
            {discount > 0 && <Badge tone="deal">-{discount}%</Badge>}
            {product.badges?.map((b) => (
              <Badge
                key={b}
                tone={
                  b === "deal"
                    ? "deal"
                    : b === "new"
                      ? "new"
                      : b === "limited"
                        ? "limited"
                        : "bestseller"
                }
              >
                {b === "bestseller"
                  ? "Best seller"
                  : b === "deal"
                    ? "Deal"
                    : b === "new"
                      ? "New"
                      : "Limited"}
              </Badge>
            ))}
            {categoryMeta && <Badge>{categoryMeta.label}</Badge>}
          </div>

          <p className="mt-4 text-sm uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
            {product.brand}
          </p>
          <h1 className="mt-1 text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl dark:text-white">
            {product.name}
          </h1>

          <div className="mt-3">
            <Rating value={product.rating} count={product.reviewCount} size="md" />
          </div>

          <p className="mt-4 text-base text-zinc-600 dark:text-zinc-300">
            {product.description}
          </p>

          <div className="mt-6 flex items-baseline gap-3">
            <span className="text-4xl font-semibold text-zinc-900 dark:text-white">
              {formatPrice(product.price)}
            </span>
            {product.originalPrice && (
              <span className="text-lg text-zinc-400 line-through dark:text-zinc-600">
                {formatPrice(product.originalPrice)}
              </span>
            )}
            {discount > 0 && (
              <Badge tone="deal" className="ml-1">
                Save {formatPrice(product.originalPrice! - product.price)}
              </Badge>
            )}
          </div>

          <ul className="mt-6 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {product.highlights.map((h) => (
              <li
                key={h}
                className="flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300"
              >
                <CheckIcon
                  width={16}
                  height={16}
                  className="shrink-0 text-emerald-500"
                />
                {h}
              </li>
            ))}
          </ul>

          <div className="mt-8">
            <ProductActions product={product} />
          </div>
        </div>
      </div>

      <Section title="Specifications" eyebrow="Under the hood">
        <SpecTable specs={product.specs} />
      </Section>

      {related.length > 0 && (
        <Section title="You might also like" eyebrow="Related">
          <ProductGrid products={related} />
        </Section>
      )}
    </div>
  );
}
