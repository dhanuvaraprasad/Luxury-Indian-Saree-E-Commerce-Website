import { useRef } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { IMG, formatINR } from "@/data/catalog";
import { useCatalog } from "@/hooks/useCatalog";
import { Button } from "@/components/ui/Button";

export function BridalBand() {
  const { products } = useCatalog();
  const track = useRef<HTMLDivElement>(null);
  const bridal = products.filter((p) => p.category === "bridal" || p.occasion === "wedding");

  const move = (direction: -1 | 1) => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.current?.scrollBy({ left: direction * 300, behavior: reduced ? "auto" : "smooth" });
  };

  return (
    <section className="bg-burgundy text-ivory">
      <div className="grid lg:grid-cols-[0.95fr_1.05fr]">
        <div data-reveal className="relative min-h-[70vh]">
          <img src={IMG.bridal} alt="Bridal portrait" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-burgundy/20" />
        </div>
        <div data-reveal className="flex flex-col justify-center py-16 pl-6 md:pl-12">
          <p className="label text-gold">For the hours of pheras</p>
          <h2 className="font-display mt-4 text-5xl md:text-7xl">The Bridal Collection</h2>
          <p className="mt-4 max-w-md text-ivory/75">For the moments that become memories.</p>
          <Link to="/bridal" className="mt-8 w-fit">
            <Button>Explore Bridal Collection</Button>
          </Link>
          <div className="mb-5 mt-12 flex justify-end gap-2 pr-6">
            <button type="button" aria-label="Previous bridal pieces" onClick={() => move(-1)} className="grid size-10 cursor-pointer place-items-center border border-gold/45 transition-colors hover:bg-gold hover:text-charcoal"><ArrowLeft className="size-4" /></button>
            <button type="button" aria-label="Next bridal pieces" onClick={() => move(1)} className="grid size-10 cursor-pointer place-items-center border border-gold/45 transition-colors hover:bg-gold hover:text-charcoal"><ArrowRight className="size-4" /></button>
          </div>
          {bridal.length ? (
            <div ref={track} className="hide-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto pr-6 pb-4">
              {bridal.map((p) => (
                <Link key={p.id} to={`/sarees/${p.slug}`} className="group min-w-[220px] snap-start">
                  <div className="overflow-hidden"><img src={p.images[0]} alt={p.name} loading="lazy" className="h-72 w-full object-cover transition-transform duration-700 group-hover:scale-105" /></div>
                  <p className="font-display mt-3 text-2xl">{p.name}</p>
                  <p className="text-sm text-gold">{formatINR(p.price)}</p>
                </Link>
              ))}
            </div>
          ) : <p className="py-8 text-sm text-ivory/70">The next bridal pieces are being prepared in the atelier.</p>}
        </div>
      </div>
    </section>
  );
}
