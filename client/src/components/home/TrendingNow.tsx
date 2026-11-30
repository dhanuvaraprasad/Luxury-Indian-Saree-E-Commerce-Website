import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import type { Product } from "@/data/catalog";
import { useCatalog } from "@/hooks/useCatalog";
import { ProductCard } from "@/components/product/ProductCard";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { cn } from "@/lib/cn";

const tabs = [
  { id: "day", label: "Trend of the Day", filter: (p: Product) => p.trending },
  { id: "season", label: "Seasonal Specials", filter: (p: Product) => p.seasonal || p.limited },
] as const;

export function TrendingNow() {
  const { products } = useCatalog();
  const track = useRef<HTMLDivElement>(null);
  const [tab, setTab] = useState<(typeof tabs)[number]["id"]>("day");
  const active = tabs.find((t) => t.id === tab)!;
  const list = products.filter(active.filter);
  const move = (direction: -1 | 1) => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.current?.scrollBy({ left: direction * 320, behavior: reduced ? "auto" : "smooth" });
  };

  return (
    <section className="bg-ivory py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeader eyebrow="Now in the salon" title="Trending now" />
        <div className="mt-8 flex items-end justify-between gap-6">
          <div className="flex gap-6" role="tablist" aria-label="Product highlights">
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={tab === t.id}
              onClick={() => setTab(t.id)}
              className={cn(
                "label cursor-pointer pb-2 border-b",
                tab === t.id ? "border-gold text-burgundy" : "border-transparent text-ink/40",
              )}
            >
              {t.label}
            </button>
          ))}
          </div>
          <div className="hidden gap-2 md:flex">
            <button type="button" aria-label="Previous trending sarees" onClick={() => move(-1)} className="grid size-10 cursor-pointer place-items-center border border-charcoal/20 hover:border-burgundy hover:text-burgundy"><ArrowLeft className="size-4" /></button>
            <button type="button" aria-label="Next trending sarees" onClick={() => move(1)} className="grid size-10 cursor-pointer place-items-center border border-charcoal/20 hover:border-burgundy hover:text-burgundy"><ArrowRight className="size-4" /></button>
          </div>
        </div>
        {list.length ? <div ref={track} role="tabpanel" className="mt-10 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 hide-scrollbar">
          {list.map((p) => (
            <div key={p.id} className="min-w-[260px] snap-start md:min-w-[300px]">
              <ProductCard product={p} />
            </div>
          ))}
        </div> : <p className="mt-10 border-t border-beige py-8 text-sm text-ink/55">No pieces in this edit yet. Browse the <Link to="/sarees" className="underline">full collection</Link>.</p>}
      </div>
    </section>
  );
}
