import { ArrowUpRight, Heart, ShoppingBag, Star } from "lucide-react";
import { Link } from "react-router-dom";
import type { Product } from "@/data/catalog";
import { formatINR } from "@/data/catalog";
import { useCart } from "@/store/useCart";
import { useWishlist } from "@/store/useWishlist";
import { cn } from "@/lib/cn";

interface Props {
  product: Product;
  variant?: "grid" | "editorial";
}

export function ProductCard({ product, variant = "grid" }: Props) {
  const add = useCart((s) => s.add);
  const has = useWishlist((s) => s.has);
  const toggle = useWishlist((s) => s.toggle);
  const wished = has(product.id);
  const discount = product.compareAtPrice && product.compareAtPrice > product.price
    ? Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100)
    : 0;

  return (
    <article data-reveal className={cn("group relative", variant === "editorial" && "md:min-w-[22rem]")}>
      <div className="relative overflow-hidden bg-beige">
        <Link to={`/sarees/${product.slug}`} className="block" aria-label={`View ${product.name}`}>
          <div className="relative aspect-[3/4] overflow-hidden">
            <img
              src={product.images[0]}
              alt={product.name}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]"
            />
            {product.images[1] ? (
              <img
                src={product.images[1]}
                alt=""
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              />
            ) : null}
          </div>
        </Link>
        <div className="pointer-events-none absolute inset-x-4 top-4 flex items-start justify-between">
          {discount > 0 ? (
            <span className="bg-burgundy px-3 py-2 text-[0.57rem] tracking-[0.17em] text-ivory uppercase">-{discount}%</span>
          ) : <span />}
          <button
            type="button"
            aria-label={wished ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
            aria-pressed={wished}
            onClick={() => toggle(product.id)}
            className="pointer-events-auto grid size-10 cursor-pointer place-items-center bg-ivory/95 text-charcoal transition-colors hover:bg-burgundy hover:text-ivory"
          >
            <Heart className={cn("size-4", wished && "fill-current text-burgundy hover:text-ivory")} />
          </button>
        </div>
        <button
          type="button"
          aria-label={`Add ${product.name} to bag`}
          onClick={() => add(product, product.sizes[1] ?? "M", product.colors[0])}
          disabled={product.stock < 1}
          className="absolute inset-x-0 bottom-0 flex h-12 cursor-pointer items-center justify-center gap-3 bg-ivory/95 text-[0.59rem] tracking-[0.19em] text-charcoal uppercase opacity-100 transition-all duration-300 hover:bg-burgundy hover:text-ivory disabled:cursor-not-allowed disabled:bg-charcoal/75 disabled:text-ivory md:translate-y-full md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100"
        >
          <ShoppingBag className="size-3.5" /> {product.stock < 1 ? "Sold out" : "Quick add to bag"}
        </button>
      </div>
      <div className="mt-4 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="label text-[0.57rem] text-gold">{product.fabric}</p>
          <h3 className="font-display mt-2 text-2xl leading-tight md:text-[1.7rem]">
            <Link to={`/sarees/${product.slug}`} className="transition-colors hover:text-burgundy">{product.name}</Link>
          </h3>
          <p className="mt-2 text-sm">
            <span className="text-burgundy">{formatINR(product.price)}</span>
            {product.compareAtPrice ? <span className="ml-2 text-xs text-ink/45 line-through">{formatINR(product.compareAtPrice)}</span> : null}
          </p>
          <p className="mt-2 flex items-center gap-1.5 text-[0.65rem] tracking-wide text-ink/55">
            <Star className="size-3 fill-gold text-gold" aria-hidden="true" />
            <span>{product.rating.toFixed(1)}</span><span aria-hidden="true">·</span><span>{product.reviewCount} notes</span>
          </p>
        </div>
        <Link to={`/sarees/${product.slug}`} aria-label={`View ${product.name}`} className="mt-1 grid size-8 shrink-0 place-items-center border border-beige transition-colors hover:border-gold hover:text-burgundy">
          <ArrowUpRight className="size-4" />
        </Link>
      </div>
    </article>
  );
}
