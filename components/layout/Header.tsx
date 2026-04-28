"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useState } from "react";
import { useStore } from "@/components/providers/StoreProvider";
import { SearchBar } from "@/components/layout/SearchBar";
import {
  CartIcon,
  ChipIcon,
  CompareIcon,
  HeartIcon,
  CloseIcon,
  MenuIcon,
} from "@/components/ui/Icon";
import { cn } from "@/lib/utils";

const NAV_LINKS: { href: string; label: string }[] = [
  { href: "/products?type=laptop", label: "Laptops" },
  { href: "/products?type=desktop", label: "Desktops" },
  { href: "/products?type=accessory", label: "Accessories" },
  { href: "/products?category=gaming", label: "Gaming" },
  { href: "/products?category=creator", label: "Creator" },
];

export function Header() {
  const pathname = usePathname();
  const { cartCount, wishlistItems, compareItems, hydrated } = useStore();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200/70 bg-white/80 backdrop-blur-xl dark:border-zinc-800/70 dark:bg-zinc-950/80">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center gap-4">
          <Link href="/" className="flex items-center gap-2 font-semibold tracking-tight">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-400 to-violet-500 text-white">
              <ChipIcon width={18} height={18} />
            </span>
            <span className="text-lg text-zinc-900 dark:text-white">
              byte<span className="text-violet-500">mart</span>
            </span>
          </Link>

          <nav className="ml-2 hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-full px-3 py-1.5 text-sm text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-white"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="ml-auto hidden flex-1 max-w-xl md:block">
            <Suspense fallback={<SearchBarFallback />}>
              <SearchBar />
            </Suspense>
          </div>

          <div className="ml-auto flex items-center gap-1 md:ml-2">
            <HeaderAction
              href="/wishlist"
              label="Wishlist"
              count={hydrated ? wishlistItems.length : 0}
              active={pathname === "/wishlist"}
            >
              <HeartIcon width={20} height={20} />
            </HeaderAction>
            <HeaderAction
              href="/compare"
              label="Compare"
              count={hydrated ? compareItems.length : 0}
              active={pathname === "/compare"}
            >
              <CompareIcon width={20} height={20} />
            </HeaderAction>
            <HeaderAction
              href="/cart"
              label="Cart"
              count={hydrated ? cartCount : 0}
              active={pathname === "/cart"}
            >
              <CartIcon width={20} height={20} />
            </HeaderAction>
            <button
              type="button"
              className="ml-1 inline-flex h-10 w-10 items-center justify-center rounded-full text-zinc-700 hover:bg-zinc-100 lg:hidden dark:text-zinc-200 dark:hover:bg-zinc-800"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? (
                <CloseIcon width={20} height={20} />
              ) : (
                <MenuIcon width={20} height={20} />
              )}
            </button>
          </div>
        </div>

        <div className="pb-3 md:hidden">
          <Suspense fallback={<SearchBarFallback />}>
            <SearchBar />
          </Suspense>
        </div>

        {mobileOpen && (
          <div className="border-t border-zinc-200/70 py-3 lg:hidden dark:border-zinc-800/70">
            <nav className="flex flex-col">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-sm text-zinc-700 hover:bg-zinc-100 dark:text-zinc-200 dark:hover:bg-zinc-800"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}

function SearchBarFallback() {
  return (
    <div
      className="h-11 w-full animate-pulse rounded-full bg-zinc-100 dark:bg-zinc-900"
      aria-hidden
    />
  );
}

function HeaderAction({
  href,
  label,
  count,
  active,
  children,
}: {
  href: string;
  label: string;
  count: number;
  active?: boolean;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      aria-label={`${label} (${count})`}
      className={cn(
        "relative inline-flex h-10 w-10 items-center justify-center rounded-full transition-colors",
        active
          ? "bg-zinc-100 text-zinc-900 dark:bg-zinc-800 dark:text-white"
          : "text-zinc-700 hover:bg-zinc-100 dark:text-zinc-200 dark:hover:bg-zinc-800",
      )}
    >
      {children}
      {count > 0 && (
        <span className="absolute -right-0.5 -top-0.5 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-gradient-to-r from-cyan-400 to-violet-500 px-1 text-[10px] font-semibold text-white">
          {count > 99 ? "99+" : count}
        </span>
      )}
    </Link>
  );
}
