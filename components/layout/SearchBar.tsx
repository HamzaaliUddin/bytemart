"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { SearchIcon } from "@/components/ui/Icon";
import { cn } from "@/lib/utils";

export function SearchBar({
  className,
  initialValue,
  placeholder = "Search laptops, GPUs, brands…",
}: {
  className?: string;
  initialValue?: string;
  placeholder?: string;
}) {
  const router = useRouter();
  const params = useSearchParams();
  const [value, setValue] = useState(initialValue ?? params.get("q") ?? "");

  useEffect(() => {
    setValue(initialValue ?? params.get("q") ?? "");
  }, [initialValue, params]);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const q = value.trim();
    if (!q) {
      router.push("/products");
      return;
    }
    router.push(`/search?q=${encodeURIComponent(q)}`);
  }

  return (
    <form onSubmit={onSubmit} className={cn("relative w-full", className)} role="search">
      <SearchIcon
        className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400"
        width={18}
        height={18}
      />
      <input
        type="search"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder={placeholder}
        className="h-11 w-full rounded-full border border-zinc-200 bg-white pl-11 pr-24 text-sm text-zinc-900 placeholder-zinc-400 transition-colors focus:border-violet-400 focus:outline-none focus:ring-2 focus:ring-violet-400/20 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100"
        aria-label="Search products"
      />
      <button
        type="submit"
        className="absolute right-1.5 top-1/2 inline-flex h-8 -translate-y-1/2 items-center rounded-full bg-zinc-900 px-4 text-xs font-medium text-white transition-colors hover:bg-gradient-to-r hover:from-cyan-400 hover:to-violet-500 dark:bg-white dark:text-zinc-900"
      >
        Search
      </button>
    </form>
  );
}
