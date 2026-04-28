import { cn } from "@/lib/utils";

export function Rating({
  value,
  count,
  size = "sm",
  className,
}: {
  value: number;
  count?: number;
  size?: "sm" | "md";
  className?: string;
}) {
  const percent = Math.max(0, Math.min(100, (value / 5) * 100));
  const star =
    size === "md" ? "text-base leading-none" : "text-sm leading-none";

  return (
    <div className={cn("flex items-center gap-1.5", className)}>
      <div className={cn("relative inline-block", star)} aria-label={`${value} out of 5`}>
        <span className="text-zinc-300 dark:text-zinc-700">★★★★★</span>
        <span
          className="absolute inset-0 overflow-hidden text-amber-400"
          style={{ width: `${percent}%` }}
        >
          ★★★★★
        </span>
      </div>
      <span className="text-xs text-zinc-500 dark:text-zinc-400">
        {value.toFixed(1)}
        {typeof count === "number" && (
          <span className="ml-1 text-zinc-400 dark:text-zinc-500">({count})</span>
        )}
      </span>
    </div>
  );
}
