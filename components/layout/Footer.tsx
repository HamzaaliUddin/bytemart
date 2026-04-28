import Link from "next/link";
import { ChipIcon } from "@/components/ui/Icon";
import { CATEGORIES } from "@/lib/categories";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-zinc-200/70 bg-white dark:border-zinc-800/70 dark:bg-zinc-950">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-400 to-violet-500 text-white">
                <ChipIcon width={18} height={18} />
              </span>
              <span className="text-lg font-semibold text-zinc-900 dark:text-white">
                byte<span className="text-violet-500">mart</span>
              </span>
            </div>
            <p className="mt-3 max-w-xs text-sm text-zinc-500 dark:text-zinc-400">
              Hand-picked laptops, desktops, and accessories — built for makers, gamers, and
              everyone in between.
            </p>
          </div>

          <FooterColumn title="Shop">
            {CATEGORIES.slice(0, 5).map((c) => (
              <Link
                key={c.id}
                href={`/products?category=${c.id}`}
                className="text-sm text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
              >
                {c.label}
              </Link>
            ))}
          </FooterColumn>

          <FooterColumn title="Company">
            <Link href="/" className="text-sm text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white">
              About
            </Link>
            <Link href="/" className="text-sm text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white">
              Press
            </Link>
            <Link href="/" className="text-sm text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white">
              Careers
            </Link>
            <Link href="/" className="text-sm text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white">
              Sustainability
            </Link>
          </FooterColumn>

          <FooterColumn title="Support">
            <Link href="/" className="text-sm text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white">
              Shipping
            </Link>
            <Link href="/" className="text-sm text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white">
              Returns
            </Link>
            <Link href="/" className="text-sm text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white">
              Warranty
            </Link>
            <Link href="/" className="text-sm text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white">
              Contact
            </Link>
          </FooterColumn>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-zinc-200/70 pt-6 text-xs text-zinc-500 dark:border-zinc-800/70 dark:text-zinc-500 sm:flex-row sm:items-center">
          <span>© {new Date().getFullYear()} ByteMart. Demo project, no purchases will ship.</span>
          <span>Designed for the future of personal computing.</span>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-900 dark:text-white">
        {title}
      </h3>
      <div className="mt-3 flex flex-col gap-2">{children}</div>
    </div>
  );
}
