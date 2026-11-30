import { Link, useParams } from "react-router-dom";
import { useCatalog } from "@/hooks/useCatalog";
import { ProductCard } from "@/components/product/ProductCard";
import { Button } from "@/components/ui/Button";

export function CollectionsPage() {
  const { slug } = useParams();
  const { collections, products, loading } = useCatalog();
  if (slug) {
    const collection = collections.find((c) => c.slug === slug);
    const list = products.filter((product) => product.category === slug);
    if (!collection && loading) return <div className="px-8 pt-40 pb-24 text-center text-sm text-ink/60">Preparing the collection…</div>;
    if (!collection) return <p className="pt-40 text-center">Collection not found.</p>;
    return (
      <div className="bg-ivory pt-32 pb-24">
        <div className="relative h-[50vh] min-h-[360px]">
          <img src={collection.image} alt={collection.title} className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-charcoal/40" />
          <div className="absolute inset-0 mx-auto flex max-w-7xl flex-col justify-end px-5 pb-12 text-ivory md:px-8">
            <p className="label text-gold">Collection</p>
            <h1 className="font-display text-6xl">{collection.title}</h1>
            <p className="mt-3 max-w-lg text-ivory/80">{collection.description}</p>
          </div>
        </div>
        <div className="mx-auto mt-16 grid max-w-7xl gap-10 px-5 sm:grid-cols-2 lg:grid-cols-3 md:px-8">
          {list.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-ivory pt-36 pb-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <h1 className="font-display text-6xl">Collections</h1>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {collections.map((c) => (
            <article key={c.slug} className="relative min-h-[420px] overflow-hidden">
              <img src={c.image} alt={c.title} className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-charcoal/40" />
              <div className="absolute inset-x-0 bottom-0 p-8 text-ivory">
                <h2 className="font-display text-4xl">{c.title}</h2>
                <p className="mt-2 max-w-sm text-sm">{c.description}</p>
                <Link to={`/collections/${c.slug}`} className="mt-5 inline-block">
                  <Button variant="ivory">Explore</Button>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}

export function BridalPage() {
  const { products } = useCatalog();
  const list = products.filter((p) => p.category === "bridal" || p.occasion === "wedding");
  return (
    <div className="bg-burgundy pt-32 text-ivory">
      <div className="mx-auto max-w-7xl px-5 py-16 md:px-8">
        <p className="label text-gold">Trousseau</p>
        <h1 className="font-display mt-4 text-6xl md:text-8xl">The Bridal Collection</h1>
        <p className="mt-4 max-w-xl text-ivory/75">For the moments that become memories.</p>
      </div>
      <div className="bg-ivory py-20 text-charcoal">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:grid-cols-2 lg:grid-cols-3 md:px-8">
          {list.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </div>
  );
}
