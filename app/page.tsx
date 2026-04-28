import Link from "next/link";
import {
  getBestSellers,
  getDeals,
  getFeaturedProducts,
} from "@/lib/data/products";
import { CATEGORIES } from "@/lib/categories";
import { ProductGrid } from "@/components/product/ProductGrid";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { ArrowRightIcon } from "@/components/ui/Icon";

export default function HomePage() {
  const featured = getFeaturedProducts(4);
  const deals = getDeals(4);
  const bestSellers = getBestSellers(4);

  return (
    <>
      <Hero />
      <CategoryStrip />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Section
          eyebrow="Featured"
          title="Hand-picked for this week"
          description="Top performers across every category, curated by our team."
          ctaLabel="Browse all"
          ctaHref="/products"
        >
          <ProductGrid products={featured} />
        </Section>

        <Section
          eyebrow="Top deals"
          title="Save more on flagship gear"
          description="Limited-time pricing — when they're gone, they're gone."
          ctaLabel="See all deals"
          ctaHref="/products?sort=price-asc"
        >
          <ProductGrid products={deals} />
        </Section>

        <Section
          eyebrow="Best sellers"
          title="What everyone's buying"
          ctaLabel="View all"
          ctaHref="/products"
        >
          <ProductGrid products={bestSellers} />
        </Section>
      </div>
    </>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-zinc-200/60 dark:border-zinc-800/60">
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-60" aria-hidden />
      <div className="bg-radial-glow pointer-events-none absolute inset-0" aria-hidden />
      <div className="relative mx-auto flex max-w-7xl flex-col items-center px-4 pb-20 pt-16 text-center sm:px-6 sm:pt-24 lg:px-8">
        <span className="inline-flex items-center gap-2 rounded-full border border-zinc-200/80 bg-white/70 px-3 py-1 text-xs text-zinc-600 backdrop-blur dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-300">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-500" />
          Spring 2026 lineup is here
        </span>
        <h1 className="mt-6 max-w-4xl text-4xl font-semibold tracking-tight text-zinc-900 sm:text-6xl dark:text-white">
          Computing built for{" "}
          <span className="bg-gradient-to-r from-cyan-400 to-violet-500 bg-clip-text text-transparent">
            what you create next.
          </span>
        </h1>
        <p className="mt-5 max-w-2xl text-base text-zinc-600 sm:text-lg dark:text-zinc-300">
          Laptops, desktops, and accessories tuned for performance, color, and battery life.
          No bloat, no upsell theater — just gear that's good at its job.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href="/products">
            <Button size="lg">
              Shop the catalog
              <ArrowRightIcon width={18} height={18} />
            </Button>
          </Link>
          <Link href="/products?category=gaming">
            <Button variant="outline" size="lg">
              Build your battlestation
            </Button>
          </Link>
        </div>

        <dl className="mt-14 grid w-full max-w-3xl grid-cols-2 gap-6 text-left sm:grid-cols-4">
          {[
            ["Free shipping", "Orders over $250"],
            ["30-day returns", "No questions asked"],
            ["2-year warranty", "On all products"],
            ["Carbon neutral", "Every order"],
          ].map(([title, sub]) => (
            <div key={title} className="rounded-2xl border border-zinc-200/60 bg-white/60 p-4 backdrop-blur dark:border-zinc-800/60 dark:bg-zinc-900/40">
              <dt className="text-sm font-medium text-zinc-900 dark:text-white">{title}</dt>
              <dd className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">{sub}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function CategoryStrip() {
  return (
    <div className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 lg:px-8">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-7">
        {CATEGORIES.map((cat) => (
          <Link
            key={cat.id}
            href={`/products?category=${cat.id}`}
            className="group flex flex-col items-start gap-1 rounded-2xl border border-zinc-200/70 bg-white p-4 transition-all hover:-translate-y-0.5 hover:border-zinc-300 hover:shadow-md dark:border-zinc-800/70 dark:bg-zinc-950 dark:hover:border-zinc-700"
          >
            <span className="text-2xl">{cat.icon}</span>
            <span className="text-sm font-semibold text-zinc-900 dark:text-white">
              {cat.label}
            </span>
            <span className="text-xs text-zinc-500 dark:text-zinc-400">
              {cat.description}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
