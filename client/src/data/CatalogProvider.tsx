import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import { api } from "@/lib/api";
import { collections as localCollections, products as localProducts, type Collection, type Product } from "@/data/catalog";
import { CatalogContext } from "@/data/catalogContext";

function normalizeProduct(value: Record<string, unknown>): Product {
  const slug = String(value.slug ?? "");
  const fallback = localProducts.find((product) => product.slug === slug);
  const product = { ...fallback, ...value } as Record<string, unknown>;
  return {
    id: String(product.id ?? product._id ?? fallback?.id ?? slug),
    slug,
    name: String(product.name ?? "Untitled saree"),
    fabric: String(product.fabric ?? fallback?.fabric ?? "Handwoven silk"),
    description: String(product.description ?? fallback?.description ?? "Made by hand in the VASARA atelier."),
    story: String(product.story ?? fallback?.story ?? "A considered weave from the VASARA collection."),
    category: String(product.category ?? fallback?.category ?? "designer"),
    price: Number(product.price ?? 0),
    compareAtPrice: product.compareAtPrice ? Number(product.compareAtPrice) : fallback?.compareAtPrice,
    images: Array.isArray(product.images) && product.images.length ? product.images.map(String) : fallback?.images ?? [],
    colors: Array.isArray(product.colors) && product.colors.length ? product.colors as Product["colors"] : fallback?.colors ?? [{ name: "Wine", hex: "#781C2B" }],
    sizes: Array.isArray(product.sizes) && product.sizes.length ? product.sizes.map(String) : fallback?.sizes ?? ["S", "M", "L", "XL"],
    rating: Number(product.rating ?? fallback?.rating ?? 4.8),
    reviewCount: Number(product.reviewCount ?? fallback?.reviewCount ?? 0),
    stock: Number(product.stock ?? 0),
    bestSeller: Boolean(product.bestSeller ?? fallback?.bestSeller),
    trending: Boolean(product.trending ?? fallback?.trending),
    seasonal: Boolean(product.seasonal ?? fallback?.seasonal),
    limited: Boolean(product.limited ?? fallback?.limited),
    occasion: String(product.occasion ?? fallback?.occasion ?? "contemporary") as Product["occasion"],
    weave: String(product.weave ?? fallback?.weave ?? "Hand finished in the atelier"),
  };
}

export function CatalogProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState(localProducts);
  const [collections, setCollections] = useState(localCollections);
  const [loading, setLoading] = useState(true);
  const [reload, setReload] = useState(0);
  const refresh = useCallback(() => {
    setLoading(true);
    setReload((value) => value + 1);
  }, []);

  useEffect(() => {
    let live = true;
    Promise.allSettled([
      api.get("/products", { params: { limit: 1000 } }),
      api.get("/products/categories"),
    ]).then(([productResult, categoryResult]) => {
      if (!live) return;
      if (productResult.status === "fulfilled" && Array.isArray(productResult.value.data.products)) {
        setProducts(productResult.value.data.products.map((item: Record<string, unknown>) => normalizeProduct(item)));
      }
      if (categoryResult.status === "fulfilled" && Array.isArray(categoryResult.value.data.categories) && categoryResult.value.data.categories.length > 0) {
        setCollections(categoryResult.value.data.categories.map((category: Collection) => ({
          slug: category.slug,
          title: category.title,
          description: category.description ?? "Discover the collection.",
          image: category.image ?? localCollections.find((item) => item.slug === category.slug)?.image ?? localCollections[0].image,
        })));
      }
      setLoading(false);
    }).catch(() => { if (live) setLoading(false); });

    return () => { live = false; };
  }, [reload]);

  const value = useMemo(() => ({ products, collections, loading, refresh }), [products, collections, loading, refresh]);
  return <CatalogContext.Provider value={value}>{children}</CatalogContext.Provider>;
}
