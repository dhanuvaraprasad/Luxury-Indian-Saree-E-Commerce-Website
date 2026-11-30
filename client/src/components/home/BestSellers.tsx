import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useCatalog } from "@/hooks/useCatalog";
import { ProductCard } from "@/components/product/ProductCard";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function BestSellers() {
  const { products } = useCatalog();
  const list = products.filter((p) => p.bestSeller).slice(0, 6);
  return (
    <section className="bg-ivory py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="flex items-end justify-between gap-6">
          <SectionHeader eyebrow="Most desired" title="Best sellers" />
          <Link to="/sarees" className="editorial-link label mb-1 hidden items-center gap-2 text-charcoal md:inline-flex">View all sarees <ArrowRight className="size-3" /></Link>
        </div>
        {list.length ? (
          <div className="mt-14 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        ) : <p className="mt-12 border-t border-beige py-10 text-sm text-ink/55">New pieces are being prepared in the atelier. <Link to="/sarees" className="ml-2 underline">Browse the full collection</Link></p>}
      </div>
    </section>
  );
}
