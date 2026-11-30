import { createContext } from "react";
import { collections, products, type Collection, type Product } from "@/data/catalog";

export interface CatalogValue {
  products: Product[];
  collections: Collection[];
  loading: boolean;
  refresh: () => void;
}

export const CatalogContext = createContext<CatalogValue>({
  products,
  collections,
  loading: false,
  refresh: () => undefined,
});
