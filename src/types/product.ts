export interface Product {
  id: number;
  name: string;
  presentation: string;
  categoryCode: number;
  manufacturerCode: number;
}

export interface CatalogFilter {
  query?: string;
  sort?: "name-asc" | "name-desc";
}