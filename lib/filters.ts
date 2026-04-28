import type { Product, ProductFilters } from "@/types/product";

export function filterProducts(products: Product[], filters: ProductFilters): Product[] {
  let result = products;

  if (filters.type && filters.type !== "all") {
    result = result.filter((p) => p.type === filters.type);
  }

  if (filters.category && filters.category !== "all") {
    result = result.filter((p) => p.category === filters.category);
  }

  if (filters.brand) {
    result = result.filter((p) => p.brand === filters.brand);
  }

  if (typeof filters.minPrice === "number") {
    const min = filters.minPrice;
    result = result.filter((p) => p.price >= min);
  }
  if (typeof filters.maxPrice === "number") {
    const max = filters.maxPrice;
    result = result.filter((p) => p.price <= max);
  }

  if (filters.search) {
    const q = filters.search.trim().toLowerCase();
    if (q.length > 0) {
      result = result.filter((p) => {
        const haystack = [
          p.name,
          p.brand,
          p.shortDescription,
          p.description,
          p.category,
          p.type,
          ...p.tags,
          ...p.highlights,
        ]
          .join(" ")
          .toLowerCase();
        return haystack.includes(q);
      });
    }
  }

  switch (filters.sort) {
    case "price-asc":
      result = [...result].sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      result = [...result].sort((a, b) => b.price - a.price);
      break;
    case "rating":
      result = [...result].sort((a, b) => b.rating - a.rating);
      break;
    case "newest":
      result = [...result].sort((a, b) => {
        const an = a.badges?.includes("new") ? 1 : 0;
        const bn = b.badges?.includes("new") ? 1 : 0;
        return bn - an;
      });
      break;
    default:
      break;
  }

  return result;
}
