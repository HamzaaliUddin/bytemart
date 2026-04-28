import Link from "next/link";
import { ArrowRightIcon } from "@/components/ui/Icon";

export function Section({
  eyebrow,
  title,
  description,
  ctaLabel,
  ctaHref,
  children,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  ctaLabel?: string;
  ctaHref?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="py-14 sm:py-20">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          {eyebrow && (
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-violet-500 dark:text-cyan-400">
              {eyebrow}
            </p>
          )}
          <h2 className="mt-1 text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl dark:text-white">
            {title}
          </h2>
          {description && (
            <p className="mt-2 max-w-2xl text-base text-zinc-500 dark:text-zinc-400">
              {description}
            </p>
          )}
        </div>
        {ctaLabel && ctaHref && (
          <Link
            href={ctaHref}
            className="inline-flex items-center gap-1.5 self-start text-sm font-medium text-zinc-900 hover:text-violet-600 dark:text-white dark:hover:text-cyan-400"
          >
            {ctaLabel}
            <ArrowRightIcon width={16} height={16} />
          </Link>
        )}
      </div>
      {children}
    </section>
  );
}
