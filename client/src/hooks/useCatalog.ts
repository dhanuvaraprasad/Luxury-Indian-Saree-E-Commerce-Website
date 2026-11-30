import { useContext } from "react";
import { CatalogContext } from "@/data/catalogContext";

export function useCatalog() {
  return useContext(CatalogContext);
}
