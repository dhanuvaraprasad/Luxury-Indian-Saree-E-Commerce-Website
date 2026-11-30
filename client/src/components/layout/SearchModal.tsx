import { Search, X } from "lucide-react";
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useCatalog } from "@/hooks/useCatalog";
import { useUi } from "@/store/useUi";

export function SearchModal() {
  const { products } = useCatalog();
  const { searchOpen, setSearchOpen } = useUi();
  const [q, setQ] = useState("");
  const results = useMemo(() => {
    const query = q.trim().toLowerCase();
    if (!query) return products.slice(0, 6);
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(query) ||
        p.fabric.toLowerCase().includes(query) ||
        p.category.includes(query),
    );
  }, [q, products]);

  if (!searchOpen) return null;

  return (
    <div className="fixed inset-0 z-80 bg-charcoal/50 p-4">
      <div className="mx-auto mt-16 max-w-2xl bg-ivory p-6 shadow-xl">
        <div className="flex items-center gap-3 border-b border-beige pb-3">
          <Search className="size-4 text-gold" />
          <input
            autoFocus
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search sarees, weaves, collections"
            className="flex-1 bg-transparent text-sm outline-none"
          />
          <button type="button" aria-label="Close search" className="cursor-pointer" onClick={() => setSearchOpen(false)}>
            <X className="size-4" />
          </button>
        </div>
        <ul className="mt-4 space-y-3">
          {results.length === 0 ? (
            <li className="py-8 text-center text-sm text-ink/50">No weaves matched that search.</li>
          ) : (
            results.map((p) => (
              <li key={p.id}>
                <Link
                  to={`/sarees/${p.slug}`}
                  onClick={() => setSearchOpen(false)}
                  className="flex items-center gap-4 hover:text-burgundy"
                >
                  <img src={p.images[0]} alt="" className="h-16 w-12 object-cover" />
                  <span>
                    <span className="block font-display text-xl">{p.name}</span>
                    <span className="text-xs text-ink/50">{p.fabric}</span>
                  </span>
                </Link>
              </li>
            ))
          )}
        </ul>
      </div>
    </div>
  );
}
