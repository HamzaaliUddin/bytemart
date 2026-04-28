import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Tone = "default" | "deal" | "new" | "limited" | "bestseller" | "stock";

const TONE_STYLES: Record<Tone, string> = {
  default: "bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300",
  deal: "bg-red-500/15 text-red-600 dark:text-red-400",
  new: "bg-cyan-500/15 text-cyan-700 dark:text-cyan-300",
  limited: "bg-amber-500/15 text-amber-700 dark:text-amber-300",
  bestseller: "bg-violet-500/15 text-violet-700 dark:text-violet-300",
  stock: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300",
};

export function Badge({
  tone = "default",
  children,
  className,
}: {
  tone?: Tone;
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium tracking-wide",
        TONE_STYLES[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
