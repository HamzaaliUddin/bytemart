import type { Category, ProductType } from "@/types/product";

export interface CategoryMeta {
  id: Category;
  label: string;
  description: string;
  icon: string;
}

export const CATEGORIES: CategoryMeta[] = [
  {
    id: "gaming",
    label: "Gaming",
    description: "High-FPS rigs with discrete GPUs",
    icon: "🎮",
  },
  {
    id: "business",
    label: "Business",
    description: "Reliable productivity machines",
    icon: "💼",
  },
  {
    id: "budget",
    label: "Budget",
    description: "Great value, no compromises",
    icon: "💰",
  },
  {
    id: "creator",
    label: "Creator",
    description: "Color-accurate displays & power",
    icon: "🎨",
  },
  {
    id: "ultrabook",
    label: "Ultrabook",
    description: "Thin, light, all-day battery",
    icon: "✈️",
  },
  {
    id: "desktop",
    label: "Desktop",
    description: "Pre-built towers & workstations",
    icon: "🖥️",
  },
  {
    id: "accessory",
    label: "Accessories",
    description: "Mice, keyboards, monitors & more",
    icon: "⌨️",
  },
];

export interface ProductTypeMeta {
  id: ProductType;
  label: string;
}

export const PRODUCT_TYPES: ProductTypeMeta[] = [
  { id: "laptop", label: "Laptops" },
  { id: "desktop", label: "Desktops" },
  { id: "accessory", label: "Accessories" },
];

export function getCategory(id: Category): CategoryMeta | undefined {
  return CATEGORIES.find((c) => c.id === id);
}
