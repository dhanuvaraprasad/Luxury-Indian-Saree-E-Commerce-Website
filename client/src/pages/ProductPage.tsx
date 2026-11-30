import { Heart, Minus, Plus } from "lucide-react";
import { lazy, Suspense, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { formatINR } from "@/data/catalog";
import { useCatalog } from "@/hooks/useCatalog";
import { Button } from "@/components/ui/Button";
import { ProductCard } from "@/components/product/ProductCard";
import { useCart } from "@/store/useCart";
import { useWishlist } from "@/store/useWishlist";
import { cn } from "@/lib/cn";

const SilkHero = lazy(() =>
  import("@/components/three/SilkHero").then((m) => ({ default: m.SilkHero })),
);

export function ProductPage() {
  const { slug } = useParams();
  return <ProductDetail key={slug ?? ""} slug={slug ?? ""} />;
}

function ProductDetail({ slug }: { slug: string }) {
  const { products, loading } = useCatalog();
  const navigate = useNavigate();
  const product = products.find((item) => item.slug === slug);
  const add = useCart((s) => s.add);
  const { has, toggle } = useWishlist();
  const [active, setActive] = useState(0);
  const [size, setSize] = useState("");
  const [colorName, setColorName] = useState("");
  const [qty, setQty] = useState(1);
  const [view3d, setView3d] = useState(false);
  const selectedSize = product?.sizes.includes(size) ? size : product?.sizes[1] ?? product?.sizes[0] ?? "M";
  const color = product?.colors.find((entry) => entry.name === colorName) ?? product?.colors[0];

  const related = useMemo(
    () => products.filter((p) => p.category === product?.category && p.id !== product?.id).slice(0, 3),
    [product, products],
  );

  if (!product || !color) {
    if (loading) return <div className="px-8 pt-40 pb-24 text-center text-sm text-ink/60">Preparing the atelier…</div>;
    return (
      <div className="px-8 pt-40 pb-24 text-center">
        <p>This drape is no longer in the salon.</p>
        <Link to="/sarees" className="mt-4 inline-block underline">
          Return to sarees
        </Link>
      </div>
    );
  }

  const addBag = () => add(product, selectedSize, color, qty);

  return (
    <div className="bg-ivory pt-32 pb-24">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 md:grid-cols-[1.1fr_0.9fr] md:px-8">
        <div>
          <div className="relative aspect-[4/5] overflow-hidden bg-beige">
            {view3d ? (
              <Suspense fallback={<p className="p-8">Preparing silk...</p>}>
                <SilkHero color={color.hex} />
              </Suspense>
            ) : (
              <img
                key={product.images[active]}
                src={product.images[active]}
                alt={product.name}
                className="h-full w-full object-cover animate-[fade_0.5s_ease]"
              />
            )}
          </div>
          <div className="mt-4 flex gap-3">
            {product.images.map((img, i) => (
              <button
                key={img}
                type="button"
              aria-label={`View ${product.name} photograph ${i + 1}`}
                onClick={() => {
                  setView3d(false);
                  setActive(i);
                }}
                className={cn("h-24 w-16 cursor-pointer overflow-hidden", !view3d && active === i && "ring-1 ring-gold")}
              >
                <img src={img} alt="" className="h-full w-full object-cover" />
              </button>
            ))}
            <button
              type="button"
              aria-label="View the silk in 3D"
              onClick={() => setView3d(true)}
              className={cn("h-24 w-16 cursor-pointer bg-charcoal text-[0.6rem] tracking-widest text-ivory uppercase", view3d && "ring-1 ring-gold")}
            >
              Silk<br />view
            </button>
          </div>
        </div>
        <div className="md:pt-6">
          <p className="label text-gold">{product.fabric}</p>
          <h1 className="font-display mt-3 text-5xl md:text-6xl">{product.name}</h1>
          <p className="mt-4 text-xl text-burgundy">{formatINR(product.price)}</p>
          <p className="mt-6 text-sm leading-7 text-ink/70">{product.description}</p>
          <p className="mt-4 text-sm italic text-ink/60">{product.story}</p>
          <p className="mt-4 text-sm">
            <strong>Weave:</strong> {product.weave}
          </p>

          <div className="mt-8">
            <p className="label">Colour</p>
            <div className="mt-3 flex gap-3">
              {product.colors.map((c) => (
                <button
                  key={c.name}
                  type="button"
                  aria-label={c.name}
                  onClick={() => setColorName(c.name)}
                  className={cn("size-8 cursor-pointer rounded-full border border-white/60", color.name === c.name ? "ring-1 ring-gold ring-offset-2" : "")}
                  style={{ background: c.hex }}
                />
              ))}
            </div>
            <p className="mt-2 text-xs text-ink/50">{color.name}</p>
          </div>

          <div className="mt-8">
            <p className="label">Blouse size</p>
            <div className="mt-3 flex gap-2">
              {product.sizes.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSize(s)}
                  className={cn(
                    "h-10 w-12 cursor-pointer border text-sm",
                    selectedSize === s ? "border-burgundy bg-burgundy text-ivory" : "border-beige",
                  )}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 flex items-center gap-4">
            <div className="flex items-center border border-beige">
              <button type="button" aria-label="Decrease quantity" className="cursor-pointer p-3" onClick={() => setQty((q) => Math.max(1, q - 1))}>
                <Minus className="size-4" />
              </button>
              <span className="w-8 text-center">{qty}</span>
              <button type="button" aria-label="Increase quantity" disabled={qty >= Math.min(product.stock, 10)} className="cursor-pointer p-3 disabled:cursor-not-allowed disabled:opacity-40" onClick={() => setQty((q) => Math.min(Math.min(product.stock, 10), q + 1))}>
                <Plus className="size-4" />
              </button>
            </div>
            <Button variant="wine" className="flex-1" disabled={product.stock < 1} onClick={addBag}>
              {product.stock < 1 ? "Sold out" : "Add to cart"}
            </Button>
          </div>
          <div className="mt-3 flex gap-3">
            <Button
              className="flex-1"
              disabled={product.stock < 1}
              onClick={() => {
                addBag();
                useCart.getState().close();
                navigate("/checkout");
              }}
            >
              Buy now
            </Button>
            <button
              type="button"
              aria-label="Wishlist"
              className="grid size-12 cursor-pointer place-items-center border border-beige"
              aria-pressed={has(product.id)}
              onClick={() => toggle(product.id)}
            >
              <Heart className={cn("size-4", has(product.id) && "fill-burgundy text-burgundy")} />
            </button>
          </div>
        </div>
      </div>
      {related.length ? (
        <div className="mx-auto mt-24 max-w-7xl px-5 md:px-8">
          <h2 className="font-display text-4xl">You may also drape</h2>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}
