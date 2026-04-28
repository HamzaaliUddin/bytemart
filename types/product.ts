export type Category =
  | "gaming"
  | "business"
  | "budget"
  | "creator"
  | "ultrabook"
  | "desktop"
  | "accessory";

export type ProductType = "laptop" | "desktop" | "accessory";

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  brand: string;
  type: ProductType;
  category: Category;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  stock: number;
  shortDescription: string;
  description: string;
  highlights: string[];
  specs: ProductSpec[];
  tags: string[];
  accent: { from: string; to: string };
  badges?: ("bestseller" | "deal" | "new" | "limited")[];
}

export interface CartLine {
  productId: string;
  quantity: number;
}

export interface ProductFilters {
  category?: Category | "all";
  type?: ProductType | "all";
  search?: string;
  minPrice?: number;
  maxPrice?: number;
  brand?: string;
  sort?: "featured" | "price-asc" | "price-desc" | "rating" | "newest";
}
