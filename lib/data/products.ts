import type { Product } from "@/types/product";

export const PRODUCTS: Product[] = [
  {
    id: "p-001",
    slug: "byte-blade-x16",
    name: "Byte Blade X16",
    brand: "ByteMart",
    type: "laptop",
    category: "gaming",
    price: 2499,
    originalPrice: 2899,
    rating: 4.8,
    reviewCount: 412,
    stock: 12,
    shortDescription: "16-inch QHD+ 240Hz gaming flagship with RTX 5080.",
    description:
      "The Byte Blade X16 brings desktop-class gaming to a 16-inch frame. The 240Hz QHD+ panel pairs with an RTX 5080 GPU and a 24-core processor for smooth play in every modern title. Vapor-chamber cooling keeps surfaces calm under sustained load.",
    highlights: [
      "RTX 5080 (140W TGP)",
      "Intel Core Ultra 9 24-core",
      "32GB DDR5-6400",
      "2TB Gen5 NVMe SSD",
      "16\" 240Hz QHD+ Mini-LED",
      "Per-key RGB keyboard",
    ],
    specs: [
      { label: "CPU", value: "Intel Core Ultra 9 285HX" },
      { label: "GPU", value: "NVIDIA GeForce RTX 5080 16GB" },
      { label: "Memory", value: "32GB DDR5-6400" },
      { label: "Storage", value: "2TB PCIe Gen5 NVMe" },
      { label: "Display", value: "16\" 2560×1600 240Hz Mini-LED" },
      { label: "Battery", value: "99Wh" },
      { label: "Weight", value: "2.45 kg" },
      { label: "Ports", value: "2× TB5, 2× USB-A, HDMI 2.1, SD" },
    ],
    tags: ["gaming", "rtx", "240hz", "flagship"],
    accent: { from: "#7c3aed", to: "#06b6d4" },
    badges: ["bestseller", "deal"],
  },
  {
    id: "p-002",
    slug: "aero-prism-14",
    name: "Aero Prism 14",
    brand: "Aero",
    type: "laptop",
    category: "ultrabook",
    price: 1399,
    originalPrice: 1599,
    rating: 4.7,
    reviewCount: 289,
    stock: 30,
    shortDescription: "Sub-1kg ultrabook with OLED touch and 22h battery.",
    description:
      "The Aero Prism 14 is engineered for movement. A magnesium-lithium chassis weighs in at 0.99 kg, and the 14-inch 3K OLED panel renders 100% DCI-P3 with deep, true blacks. Two Thunderbolt 5 ports and a fanless design make it a quiet travel companion.",
    highlights: [
      "Snapdragon X Elite Gen 2",
      "16GB LPDDR5x",
      "1TB NVMe",
      "14\" 3K OLED touch",
      "0.99 kg, fanless",
      "Up to 22h battery",
    ],
    specs: [
      { label: "CPU", value: "Snapdragon X Elite Gen 2" },
      { label: "GPU", value: "Adreno integrated" },
      { label: "Memory", value: "16GB LPDDR5x" },
      { label: "Storage", value: "1TB NVMe" },
      { label: "Display", value: "14\" 2880×1800 OLED 120Hz" },
      { label: "Battery", value: "70Wh — up to 22h" },
      { label: "Weight", value: "0.99 kg" },
      { label: "Ports", value: "2× TB5, 1× USB-A, 3.5mm" },
    ],
    tags: ["ultrabook", "oled", "lightweight"],
    accent: { from: "#06b6d4", to: "#a78bfa" },
    badges: ["bestseller"],
  },
  {
    id: "p-003",
    slug: "axiom-pro-15-creator",
    name: "Axiom Pro 15 Creator",
    brand: "Axiom",
    type: "laptop",
    category: "creator",
    price: 2199,
    rating: 4.9,
    reviewCount: 178,
    stock: 8,
    shortDescription: "Color-accurate workstation laptop for video & 3D.",
    description:
      "Built for creators, the Axiom Pro 15 ships with a factory-calibrated 4K OLED display covering 99% Adobe RGB. The RTX 5070 GPU and 64GB ECC memory take heavy timelines and Blender scenes in stride.",
    highlights: [
      "AMD Ryzen 9 AI Max+ 16-core",
      "RTX 5070 12GB",
      "64GB DDR5 ECC",
      "4TB NVMe",
      "15.6\" 4K OLED, ΔE<1",
      "SD Express card slot",
    ],
    specs: [
      { label: "CPU", value: "AMD Ryzen 9 AI Max+ 395" },
      { label: "GPU", value: "NVIDIA GeForce RTX 5070 12GB" },
      { label: "Memory", value: "64GB DDR5-5600 ECC" },
      { label: "Storage", value: "4TB NVMe" },
      { label: "Display", value: "15.6\" 4K OLED 120Hz, ΔE<1" },
      { label: "Color", value: "100% DCI-P3 / 99% Adobe RGB" },
      { label: "Weight", value: "1.85 kg" },
    ],
    tags: ["creator", "oled", "4k", "color-accurate"],
    accent: { from: "#f97316", to: "#ec4899" },
    badges: ["new"],
  },
  {
    id: "p-004",
    slug: "nimbus-air-13",
    name: "Nimbus Air 13",
    brand: "Nimbus",
    type: "laptop",
    category: "budget",
    price: 649,
    originalPrice: 799,
    rating: 4.4,
    reviewCount: 1342,
    stock: 87,
    shortDescription: "Affordable everyday 13-inch laptop with all-day battery.",
    description:
      "The Nimbus Air 13 hits the sweet spot of price, weight, and battery. A 13.3-inch 1080p IPS panel, 16GB RAM, and a 512GB SSD make it ready for school, work, and long video calls.",
    highlights: [
      "Intel Core 5 120U",
      "16GB LPDDR5",
      "512GB NVMe",
      "13.3\" 1080p IPS",
      "1.25 kg",
      "Up to 16h battery",
    ],
    specs: [
      { label: "CPU", value: "Intel Core 5 120U" },
      { label: "GPU", value: "Intel Graphics" },
      { label: "Memory", value: "16GB LPDDR5" },
      { label: "Storage", value: "512GB NVMe" },
      { label: "Display", value: "13.3\" 1920×1200 IPS" },
      { label: "Battery", value: "Up to 16h" },
      { label: "Weight", value: "1.25 kg" },
    ],
    tags: ["budget", "student", "everyday"],
    accent: { from: "#22c55e", to: "#06b6d4" },
    badges: ["deal"],
  },
  {
    id: "p-005",
    slug: "fortis-thinkbook-14",
    name: "Fortis ThinkBook 14",
    brand: "Fortis",
    type: "laptop",
    category: "business",
    price: 1499,
    rating: 4.6,
    reviewCount: 521,
    stock: 22,
    shortDescription: "MIL-STD-810H business laptop with vPro security.",
    description:
      "The Fortis ThinkBook 14 is a business workhorse: spill-resistant keyboard, IR camera with privacy shutter, fingerprint reader, and Intel vPro for managed-fleet security. The 14-inch matte panel is easy on the eyes during long meetings.",
    highlights: [
      "Intel Core Ultra 7 vPro",
      "32GB DDR5",
      "1TB NVMe",
      "14\" WUXGA matte",
      "MIL-STD-810H tested",
      "IR + fingerprint",
    ],
    specs: [
      { label: "CPU", value: "Intel Core Ultra 7 165U vPro" },
      { label: "Memory", value: "32GB DDR5-5600" },
      { label: "Storage", value: "1TB NVMe Opal 2" },
      { label: "Display", value: "14\" 1920×1200 IPS matte" },
      { label: "Security", value: "TPM 2.0, IR cam, fingerprint" },
      { label: "Weight", value: "1.36 kg" },
    ],
    tags: ["business", "vpro", "secure"],
    accent: { from: "#0ea5e9", to: "#1e293b" },
  },
  {
    id: "p-006",
    slug: "halo-stealth-17",
    name: "Halo Stealth 17",
    brand: "Halo",
    type: "laptop",
    category: "gaming",
    price: 3299,
    rating: 4.8,
    reviewCount: 96,
    stock: 5,
    shortDescription: "17-inch desktop replacement with RTX 5090 mobile.",
    description:
      "The Halo Stealth 17 is a no-compromise desktop replacement. The 17-inch 4K 240Hz Mini-LED panel is paired with an RTX 5090 mobile GPU and a 24-core CPU, with a quad-fan cooling system rated to 280W of sustained power.",
    highlights: [
      "RTX 5090 mobile (175W)",
      "Intel Core Ultra 9 HX",
      "64GB DDR5-6400",
      "4TB Gen5 NVMe",
      "17\" 4K 240Hz Mini-LED",
      "Mechanical low-profile keys",
    ],
    specs: [
      { label: "CPU", value: "Intel Core Ultra 9 285HX" },
      { label: "GPU", value: "NVIDIA GeForce RTX 5090 24GB" },
      { label: "Memory", value: "64GB DDR5-6400" },
      { label: "Storage", value: "4TB PCIe Gen5 NVMe" },
      { label: "Display", value: "17\" 3840×2400 240Hz Mini-LED" },
      { label: "Weight", value: "3.1 kg" },
    ],
    tags: ["gaming", "flagship", "desktop-replacement"],
    accent: { from: "#dc2626", to: "#7c3aed" },
    badges: ["limited", "new"],
  },
  {
    id: "p-007",
    slug: "vortex-cube-rtx",
    name: "Vortex Cube RTX",
    brand: "Vortex",
    type: "desktop",
    category: "gaming",
    price: 2799,
    originalPrice: 3099,
    rating: 4.7,
    reviewCount: 244,
    stock: 14,
    shortDescription: "Compact ITX gaming PC with full-size GPU.",
    description:
      "The Vortex Cube RTX fits a full-size RTX 5080 inside a 14-liter chassis. Tempered-glass side, vertical GPU mount, and a 360mm AIO keep things cool and silent at idle.",
    highlights: [
      "Ryzen 9 9900X",
      "RTX 5080 16GB",
      "32GB DDR5-6000",
      "2TB Gen5 NVMe",
      "360mm AIO",
      "850W Platinum PSU",
    ],
    specs: [
      { label: "CPU", value: "AMD Ryzen 9 9900X" },
      { label: "GPU", value: "NVIDIA GeForce RTX 5080 16GB" },
      { label: "Memory", value: "32GB DDR5-6000 CL30" },
      { label: "Storage", value: "2TB PCIe Gen5 NVMe" },
      { label: "Cooling", value: "360mm AIO + 4× 120mm fans" },
      { label: "PSU", value: "850W 80+ Platinum" },
      { label: "Chassis", value: "14L ITX, tempered glass" },
    ],
    tags: ["desktop", "gaming", "itx"],
    accent: { from: "#7c3aed", to: "#22d3ee" },
    badges: ["bestseller", "deal"],
  },
  {
    id: "p-008",
    slug: "studio-pro-workstation",
    name: "Studio Pro Workstation",
    brand: "ByteMart",
    type: "desktop",
    category: "creator",
    price: 4799,
    rating: 4.9,
    reviewCount: 67,
    stock: 4,
    shortDescription: "Dual-GPU workstation tuned for 3D, AI, and 8K editing.",
    description:
      "The Studio Pro Workstation pairs a Threadripper CPU with dual RTX 5070 Ti GPUs for serious 3D rendering, simulation, and on-device AI. ECC memory and redundant Gen5 storage make it a reliable daily driver for studios.",
    highlights: [
      "Threadripper 7965WX 24-core",
      "2× RTX 5070 Ti 16GB",
      "128GB DDR5 ECC",
      "4TB Gen5 + 8TB NVMe",
      "1200W Titanium PSU",
    ],
    specs: [
      { label: "CPU", value: "AMD Threadripper PRO 7965WX" },
      { label: "GPU", value: "2× NVIDIA RTX 5070 Ti 16GB" },
      { label: "Memory", value: "128GB DDR5-5200 ECC RDIMM" },
      { label: "Storage", value: "4TB Gen5 OS + 8TB NVMe scratch" },
      { label: "PSU", value: "1200W 80+ Titanium" },
    ],
    tags: ["workstation", "creator", "ai", "render"],
    accent: { from: "#1e293b", to: "#f97316" },
    badges: ["new"],
  },
  {
    id: "p-009",
    slug: "core-mini-office",
    name: "Core Mini Office PC",
    brand: "Core",
    type: "desktop",
    category: "business",
    price: 749,
    originalPrice: 899,
    rating: 4.5,
    reviewCount: 803,
    stock: 64,
    shortDescription: "Tiny 0.7L office PC with vPro and triple displays.",
    description:
      "The Core Mini packs a quiet, energy-efficient PC into a 0.7L chassis. With Intel vPro, a TPM 2.0 chip, and triple display output, it's purpose-built for fleets and home offices.",
    highlights: [
      "Intel Core 7 vPro",
      "16GB DDR5",
      "512GB NVMe",
      "Triple 4K displays",
      "0.7L footprint",
      "VESA mount included",
    ],
    specs: [
      { label: "CPU", value: "Intel Core 7 165 vPro" },
      { label: "Memory", value: "16GB DDR5-5200" },
      { label: "Storage", value: "512GB NVMe" },
      { label: "Outputs", value: "2× DP 1.4, HDMI 2.1" },
      { label: "Network", value: "Wi-Fi 7, 2.5GbE" },
      { label: "Volume", value: "0.7L" },
    ],
    tags: ["mini-pc", "business", "office"],
    accent: { from: "#0ea5e9", to: "#22c55e" },
    badges: ["deal"],
  },
  {
    id: "p-010",
    slug: "lumen-32-uhd-monitor",
    name: "Lumen 32 UHD Monitor",
    brand: "Lumen",
    type: "accessory",
    category: "accessory",
    price: 729,
    originalPrice: 849,
    rating: 4.6,
    reviewCount: 318,
    stock: 41,
    shortDescription: "32\" 4K 144Hz IPS with KVM and 90W USB-C.",
    description:
      "A 32-inch 4K productivity monitor that doesn't sleep on gaming. 144Hz refresh, HDR 600, and a built-in KVM let you switch between two machines from the front panel.",
    highlights: [
      "32\" 3840×2160 IPS",
      "144Hz, 1ms",
      "HDR 600",
      "USB-C 90W PD",
      "Built-in KVM",
      "Height/tilt/swivel",
    ],
    specs: [
      { label: "Panel", value: "32\" IPS 3840×2160" },
      { label: "Refresh", value: "144Hz" },
      { label: "HDR", value: "VESA DisplayHDR 600" },
      { label: "Inputs", value: "2× HDMI 2.1, DP 1.4, USB-C 90W" },
      { label: "Stand", value: "Height/tilt/swivel/pivot" },
    ],
    tags: ["monitor", "4k", "144hz"],
    accent: { from: "#a78bfa", to: "#0ea5e9" },
    badges: ["bestseller", "deal"],
  },
  {
    id: "p-011",
    slug: "tactile-75-wireless",
    name: "Tactile 75 Wireless Keyboard",
    brand: "Tactile",
    type: "accessory",
    category: "accessory",
    price: 169,
    rating: 4.8,
    reviewCount: 1124,
    stock: 120,
    shortDescription: "Hot-swap 75% mechanical with low-latency 2.4G wireless.",
    description:
      "A premium 75% layout with gasket-mounted typing feel, hot-swap sockets, per-key RGB, and a tri-mode connection (USB-C / 2.4 GHz / Bluetooth). Ships with linear switches; tactile/clicky available.",
    highlights: [
      "75% layout, hot-swap",
      "Tri-mode: USB-C / 2.4G / BT",
      "Gasket mount, foam-dampened",
      "Per-key RGB",
      "Aluminum top plate",
    ],
    specs: [
      { label: "Layout", value: "75% (82 keys)" },
      { label: "Switches", value: "Linear, hot-swap MX-style" },
      { label: "Connection", value: "USB-C, 2.4 GHz, Bluetooth 5.3" },
      { label: "Polling", value: "1000 Hz wired, 1000 Hz 2.4G" },
      { label: "Battery", value: "4000 mAh — up to 200h" },
    ],
    tags: ["keyboard", "mechanical", "wireless"],
    accent: { from: "#f97316", to: "#dc2626" },
    badges: ["bestseller"],
  },
  {
    id: "p-012",
    slug: "glide-pro-mouse",
    name: "Glide Pro Wireless Mouse",
    brand: "Glide",
    type: "accessory",
    category: "accessory",
    price: 129,
    originalPrice: 149,
    rating: 4.7,
    reviewCount: 642,
    stock: 78,
    shortDescription: "63g esports mouse with 8K polling and 36k DPI sensor.",
    description:
      "A featherweight 63g shape designed by competitive players. The 36,000 DPI sensor and 8K polling are paired with optical switches rated for 100M clicks.",
    highlights: [
      "63 g weight",
      "36,000 DPI sensor",
      "8000 Hz polling",
      "Optical switches",
      "USB-C charging dock",
    ],
    specs: [
      { label: "Sensor", value: "Custom 36,000 DPI" },
      { label: "Polling", value: "Up to 8000 Hz wireless" },
      { label: "Weight", value: "63 g" },
      { label: "Battery", value: "Up to 90h (1000 Hz)" },
      { label: "Switches", value: "Optical, 100M clicks" },
    ],
    tags: ["mouse", "esports", "lightweight"],
    accent: { from: "#22c55e", to: "#0ea5e9" },
    badges: ["deal"],
  },
];

export function getAllProducts(): Product[] {
  return PRODUCTS;
}

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}

export function getFeaturedProducts(limit = 4): Product[] {
  return [...PRODUCTS]
    .sort((a, b) => b.rating * b.reviewCount - a.rating * a.reviewCount)
    .slice(0, limit);
}

export function getDeals(limit = 6): Product[] {
  return PRODUCTS.filter((p) => p.originalPrice && p.originalPrice > p.price)
    .sort((a, b) => {
      const da = (a.originalPrice! - a.price) / a.originalPrice!;
      const db = (b.originalPrice! - b.price) / b.originalPrice!;
      return db - da;
    })
    .slice(0, limit);
}

export function getBestSellers(limit = 4): Product[] {
  return PRODUCTS.filter((p) => p.badges?.includes("bestseller")).slice(0, limit);
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  return PRODUCTS.filter(
    (p) => p.id !== product.id && (p.category === product.category || p.type === product.type),
  ).slice(0, limit);
}

export function getBrands(): string[] {
  return Array.from(new Set(PRODUCTS.map((p) => p.brand))).sort();
}

export function getPriceRange(): { min: number; max: number } {
  const prices = PRODUCTS.map((p) => p.price);
  return { min: Math.min(...prices), max: Math.max(...prices) };
}
