import productRows from "@/data/products.json";
import type { CatalogFilter, Product } from "@/types/product";
import { normalizeText } from "@/utils/text";

const products = productRows as Product[];

export const PRODUCTS: readonly Product[] = products;

export function getProductById(id: number): Product | undefined {
  return products.find((product) => product.id === id);
}

export function getFeaturedProducts(limit = 8): Product[] {
  const chosen: Product[] = [];
  const seenCategories = new Set<number>();

  const ordered = [...products].sort(
    (a, b) =>
      a.categoryCode - b.categoryCode ||
      a.name.localeCompare(b.name, "es"),
  );

  for (const product of ordered) {
    if (seenCategories.has(product.categoryCode)) continue;

    seenCategories.add(product.categoryCode);
    chosen.push(product);

    if (chosen.length >= limit) break;
  }

  return chosen;
}

export function filterAndSortProducts(filter: CatalogFilter): Product[] {
  const query = normalizeText(filter.query ?? "");
  const tokens = query.split(/\s+/).filter(Boolean);

  const filtered = products.filter((product) => {
    if (tokens.length === 0) return true;

    const searchable = normalizeText(
      [product.name, product.presentation].join(" "),
    );

    return tokens.every((token) => searchable.includes(token));
  });

  return [...filtered].sort((a, b) => {
    if (filter.sort === "name-desc") {
      return b.name.localeCompare(a.name, "es");
    }

    return a.name.localeCompare(b.name, "es");
  });
}