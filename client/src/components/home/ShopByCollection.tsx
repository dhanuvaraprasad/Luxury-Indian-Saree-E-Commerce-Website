import { ArrowLeft, ArrowRight, MoveUpRight } from "lucide-react";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { useCatalog } from "@/hooks/useCatalog";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function ShopByCollection() {
  const { collections } = useCatalog();
  const track = useRef<HTMLDivElement>(null);

  const move = (direction: -1 | 1) => {
    const node = track.current;
    if (!node) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    node.scrollBy({ left: direction * node.clientWidth * 0.72, behavior: reduced ? "auto" : "smooth" });
  };

  return (
    <section id="collections" className="overflow-hidden bg-ivory py-24 md:py-32">
      <div className="mx-auto flex max-w-[1440px] items-end justify-between gap-8 px-5 md:px-12 lg:px-20">
        <SectionHeader
          eyebrow="The house"
          title="A world of silk"
          copy="Six rooms of the maison — temple borders, old city looms, and the softer side of ceremony."
        />
        <div className="mb-1 hidden shrink-0 gap-2 md:flex">
          <button type="button" aria-label="Previous collections" onClick={() => move(-1)} className="grid size-12 cursor-pointer place-items-center border border-charcoal/20 transition-colors hover:border-burgundy hover:text-burgundy">
            <ArrowLeft className="size-4" />
          </button>
          <button type="button" aria-label="Next collections" onClick={() => move(1)} className="grid size-12 cursor-pointer place-items-center border border-charcoal/20 transition-colors hover:border-burgundy hover:text-burgundy">
            <ArrowRight className="size-4" />
          </button>
        </div>
      </div>
      <div
        ref={track}
        className="hide-scrollbar mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-5 md:mt-16 md:gap-6 md:px-12 lg:px-20"
        aria-label="VASARA collections"
      >
        {collections.map((collection, index) => (
          <article key={collection.slug} data-reveal className="group relative h-[min(68vh,670px)] min-h-[470px] min-w-[84vw] snap-center overflow-hidden sm:min-w-[57vw] lg:min-w-[35vw] xl:min-w-[30vw]">
            <Link to={`/collections/${collection.slug}`} className="absolute inset-0" aria-label={`Explore ${collection.title}`}>
              <img
                src={collection.image}
                alt={collection.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.045]"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-[#17090b]/85 via-[#17090b]/15 to-transparent" />
              <span className="absolute inset-x-0 bottom-0 p-6 text-ivory md:p-8">
                <span className="label text-gold">0{index + 1} / the collection</span>
                <span className="font-display mt-3 block text-4xl leading-none md:text-5xl">{collection.title}</span>
                <span className="mt-4 block max-w-[340px] text-xs leading-6 text-ivory/75 md:text-sm">{collection.description}</span>
                <span className="editorial-link mt-6 inline-flex items-center gap-3 text-[0.62rem] tracking-[0.2em] uppercase">
                  Explore the collection <MoveUpRight className="size-3" />
                </span>
              </span>
            </Link>
          </article>
        ))}
      </div>
      <div className="mx-auto mt-2 flex max-w-[1440px] items-center justify-between px-5 text-[0.58rem] tracking-[0.2em] text-ink/50 uppercase md:px-12 lg:px-20">
        <span>Drag to explore</span>
        <span>01 — 06</span>
      </div>
    </section>
  );
}
