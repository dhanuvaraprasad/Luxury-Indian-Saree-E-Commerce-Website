import { Link } from "react-router-dom";
import { formatINR } from "@/data/catalog";
import { useCatalog } from "@/hooks/useCatalog";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function EditorialShowcase() {
  const { products } = useCatalog();
  const featured = products.slice(0, 4);
  return (
    <section className="relative overflow-hidden bg-beige py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeader
          eyebrow="Woven to be remembered"
          title="An editorial of the season"
          copy="Overlapping silks, as a magazine would place them — not a catalogue."
        />
        <div className="relative mt-16 min-h-[720px]">
          {featured.map((p, i) => {
            const places = [
              "top-0 left-0 w-[58%] md:w-[42%]",
              "top-24 right-0 w-[70%] md:w-[38%]",
              "bottom-0 left-[8%] w-[70%] md:left-[28%] md:w-[34%]",
              "hidden md:block bottom-10 right-[8%] w-[28%]",
            ];
            return (
              <Link
                key={p.id}
                to={`/sarees/${p.slug}`}
                className={`group absolute ${places[i]}`}
              >
                <div className="overflow-hidden">
                  <img
                    src={p.images[0]}
                    alt={p.name}
                    className="aspect-[3/4] w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="mt-3 flex items-end justify-between">
                  <div>
                    <p className="label text-gold">{p.fabric}</p>
                    <h3 className="font-display text-3xl">{p.name}</h3>
                  </div>
                  <p className="text-sm">{formatINR(p.price)}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
