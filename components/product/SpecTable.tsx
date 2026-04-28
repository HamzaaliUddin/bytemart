import type { ProductSpec } from "@/types/product";

export function SpecTable({ specs }: { specs: ProductSpec[] }) {
  return (
    <dl className="overflow-hidden rounded-2xl border border-zinc-200 bg-white text-sm dark:border-zinc-800 dark:bg-zinc-950">
      {specs.map((spec, i) => (
        <div
          key={spec.label}
          className={
            "grid grid-cols-3 gap-4 px-5 py-3 " +
            (i % 2 === 0
              ? "bg-zinc-50/60 dark:bg-zinc-900/60"
              : "bg-white dark:bg-zinc-950")
          }
        >
          <dt className="col-span-1 text-zinc-500 dark:text-zinc-400">{spec.label}</dt>
          <dd className="col-span-2 font-medium text-zinc-900 dark:text-white">
            {spec.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
