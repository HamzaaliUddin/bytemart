import type { Product } from "@/types/product";
import { cn } from "@/lib/utils";

function LaptopArt({ accent }: { accent: Product["accent"] }) {
  const id = `screen-${accent.from.replace("#", "")}-${accent.to.replace("#", "")}`;
  return (
    <svg viewBox="0 0 320 200" className="h-full w-full">
      <defs>
        <linearGradient id={id} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor={accent.from} />
          <stop offset="1" stopColor={accent.to} />
        </linearGradient>
      </defs>
      <rect x="40" y="30" width="240" height="135" rx="10" fill="#0b0b10" />
      <rect x="48" y="38" width="224" height="119" rx="4" fill={`url(#${id})`} opacity="0.95" />
      <rect x="48" y="38" width="224" height="119" rx="4" fill="#000" opacity="0.15" />
      <circle cx="160" cy="35" r="1.8" fill="#27272a" />
      <path d="M28 165 H292 L300 180 H20 Z" fill="#18181b" />
      <rect x="148" y="170" width="24" height="3.5" rx="1.75" fill="#27272a" />
    </svg>
  );
}

function DesktopArt({ accent }: { accent: Product["accent"] }) {
  const id = `tower-${accent.from.replace("#", "")}-${accent.to.replace("#", "")}`;
  return (
    <svg viewBox="0 0 320 200" className="h-full w-full">
      <defs>
        <linearGradient id={id} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor={accent.from} />
          <stop offset="1" stopColor={accent.to} />
        </linearGradient>
      </defs>
      <rect x="100" y="20" width="120" height="170" rx="10" fill="#0b0b10" />
      <rect x="110" y="32" width="100" height="84" rx="4" fill={`url(#${id})`} opacity="0.85" />
      <rect x="110" y="32" width="100" height="84" rx="4" fill="#000" opacity="0.2" />
      <circle cx="125" cy="48" r="3" fill="#fff" opacity="0.6" />
      <circle cx="135" cy="48" r="3" fill="#fff" opacity="0.4" />
      <circle cx="145" cy="48" r="3" fill="#fff" opacity="0.25" />
      <rect x="110" y="124" width="100" height="6" rx="2" fill="#1f1f24" />
      <rect x="110" y="136" width="100" height="6" rx="2" fill="#1f1f24" />
      <rect x="110" y="148" width="100" height="6" rx="2" fill="#1f1f24" />
      <rect x="110" y="160" width="100" height="6" rx="2" fill="#1f1f24" />
      <rect x="110" y="172" width="100" height="6" rx="2" fill="#1f1f24" />
    </svg>
  );
}

function AccessoryArt({ accent }: { accent: Product["accent"] }) {
  const id = `acc-${accent.from.replace("#", "")}-${accent.to.replace("#", "")}`;
  return (
    <svg viewBox="0 0 320 200" className="h-full w-full">
      <defs>
        <linearGradient id={id} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor={accent.from} />
          <stop offset="1" stopColor={accent.to} />
        </linearGradient>
      </defs>
      <rect x="30" y="60" width="260" height="80" rx="10" fill="#0b0b10" />
      <rect x="38" y="68" width="244" height="64" rx="6" fill={`url(#${id})`} opacity="0.85" />
      {Array.from({ length: 14 }).map((_, i) => (
        <rect
          key={i}
          x={48 + i * 16}
          y={82}
          width={10}
          height={10}
          rx={1.5}
          fill="#0b0b10"
          opacity="0.55"
        />
      ))}
      {Array.from({ length: 13 }).map((_, i) => (
        <rect
          key={i}
          x={56 + i * 16}
          y={104}
          width={10}
          height={10}
          rx={1.5}
          fill="#0b0b10"
          opacity="0.55"
        />
      ))}
    </svg>
  );
}

export function ProductVisual({
  product,
  className,
}: {
  product: Product;
  className?: string;
}) {
  const Art =
    product.type === "laptop"
      ? LaptopArt
      : product.type === "desktop"
        ? DesktopArt
        : AccessoryArt;

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-2xl bg-gradient-to-br from-zinc-50 to-zinc-100 dark:from-zinc-900 dark:to-zinc-950",
        className,
      )}
    >
      <div
        className="absolute inset-0 opacity-30 blur-3xl"
        style={{
          background: `radial-gradient(circle at 30% 30%, ${product.accent.from}, transparent 60%), radial-gradient(circle at 70% 70%, ${product.accent.to}, transparent 60%)`,
        }}
        aria-hidden
      />
      <div className="relative flex h-full w-full items-center justify-center p-4">
        <Art accent={product.accent} />
      </div>
    </div>
  );
}
