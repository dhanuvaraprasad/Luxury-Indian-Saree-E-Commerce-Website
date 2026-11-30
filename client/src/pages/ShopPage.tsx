import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { useCatalog } from "@/hooks/useCatalog";
import { ProductCard } from "@/components/product/ProductCard";

export function ShopPage() {
  const { products, collections } = useCatalog();
  const [params, setParams] = useSearchParams();
  const category = params.get("category") ?? "";
  const occasion = params.get("occasion") ?? "";
  const sort = params.get("sort") ?? "featured";
  const max = Number(params.get("max") ?? 200000);

  const list = useMemo(() => {
    let items = products.filter((p) => p.price <= max);
    if (category) items = items.filter((p) => p.category === category);
    if (occasion) items = items.filter((p) => p.occasion === occasion);
    if (sort === "price-asc") items = [...items].sort((a, b) => a.price - b.price);
    if (sort === "price-desc") items = [...items].sort((a, b) => b.price - a.price);
    if (sort === "rating") items = [...items].sort((a, b) => b.rating - a.rating);
    return items;
  }, [category, occasion, sort, max, products]);

  const set = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next);
  };

  return (
    <div className="bg-ivory pt-36 pb-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <p className="label text-gold">The salon</p>
        <h1 className="font-display mt-3 text-5xl md:text-7xl">Sarees</h1>
        <div className="mt-10 flex flex-wrap gap-4 border-y border-beige py-4 text-sm">
          <select
            value={category}
            onChange={(e) => set("category", e.target.value)}
            className="cursor-pointer bg-transparent"
          >
            <option value="">All collections</option>
            {collections.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.title}
              </option>
            ))}
          </select>
          <select value={sort} onChange={(e) => set("sort", e.target.value)} className="cursor-pointer bg-transparent">
            <option value="featured">Featured</option>
            <option value="price-asc">Price · low to high</option>
            <option value="price-desc">Price · high to low</option>
            <option value="rating">Rating</option>
          </select>
          <label className="flex items-center gap-3">
            Up to ₹{max.toLocaleString("en-IN")}
            <input
              type="range"
              min={20000}
              max={120000}
              step={5000}
              value={max}
              onChange={(e) => set("max", e.target.value)}
            />
          </label>
        </div>
        {list.length === 0 ? (
          <p className="py-24 text-center text-ink/50">No sarees match these filters.</p>
        ) : (
          <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
