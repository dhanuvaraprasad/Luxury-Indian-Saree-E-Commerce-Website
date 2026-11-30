import { Link } from "react-router-dom";
import { IMG } from "@/data/catalog";
import { Button } from "@/components/ui/Button";

export function BrandStory() {
  return (
    <section className="bg-ivory py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 md:grid-cols-2 md:px-8">
        <div data-reveal className="relative aspect-[4/5]">
          <img src={IMG.weave} alt="Handloom weaving" loading="lazy" className="h-[85%] w-[83%] object-cover" />
          <img
            src={IMG.artisan}
            alt="Artisan craftsmanship"
            loading="lazy"
            className="absolute right-0 bottom-0 h-[47%] w-[47%] border-[8px] border-ivory object-cover shadow-xl md:border-[10px]"
          />
        </div>
        <div data-reveal>
          <p className="label text-gold">The house of VASARA</p>
          <h2 className="font-display mt-4 text-5xl leading-[1.05] md:text-6xl">
            Rooted in Heritage. Designed for Tomorrow.
          </h2>
          <p className="mt-6 max-w-md text-sm leading-7 text-ink/70">
            We work with master weavers in Kanchipuram, Varanasi, and Bengaluru — not as a supply chain, but as a
            continuing studio. Each saree is numbered in the atelier ledger before it leaves the loom.
          </p>
          <Link to="/our-story" className="mt-8 inline-block">
            <Button variant="ghost">Explore Our Story</Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
