import { Link } from "react-router-dom";
import { occasions } from "@/data/catalog";

export function Occasions() {
  return (
    <section className="bg-charcoal py-24 text-ivory">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <p className="label text-gold">Shop by occasion</p>
        <h2 className="font-display mt-4 text-5xl md:text-7xl">Rooms of the maison</h2>
        <div className="mt-12 grid gap-4 md:grid-cols-6">
          {occasions.map((o, i) => (
            <Link
              key={o.slug}
              to={`/sarees?occasion=${o.slug}`}
              className={`group relative min-h-[420px] overflow-hidden ${i < 2 ? "md:col-span-3" : "md:col-span-2"}`}
            >
              <img src={o.image} alt={o.title} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-charcoal/35 group-hover:bg-charcoal/20" />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <h3 className="font-display text-4xl">{o.title}</h3>
                <p className="mt-2 max-w-sm text-sm text-ivory/80">{o.copy}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
