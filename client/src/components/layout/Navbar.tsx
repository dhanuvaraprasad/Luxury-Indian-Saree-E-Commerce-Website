import { Heart, Search, ShoppingBag, User } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { cn } from "@/lib/cn";
import { useCart } from "@/store/useCart";
import { useUi } from "@/store/useUi";
import { useWishlist } from "@/store/useWishlist";

const links = [
  { to: "/", label: "Home" },
  { to: "/sarees", label: "Sarees" },
  { to: "/collections", label: "Collections" },
  { to: "/bridal", label: "Bridal" },
  { to: "/our-story", label: "Our Story" },
];

export function Navbar() {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(() => window.scrollY > 40);
  const [menu, setMenu] = useState(false);
  const openCart = useCart((s) => s.open);
  const count = useCart((s) => s.items.reduce((n, i) => n + i.quantity, 0));
  const wished = useWishlist((s) => s.ids.length);
  const setSearchOpen = useUi((s) => s.setSearchOpen);
  const overHero = pathname === "/" && !scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 right-0 left-0 z-50 transition-colors duration-500",
        overHero ? "bg-transparent text-ivory" : "bg-ivory/95 text-charcoal shadow-[0_1px_0_rgba(197,164,109,0.35)] backdrop-blur-md",
      )}
    >
      <p
        className={cn(
          "label py-2 text-center",
          overHero ? "bg-black/25 text-ivory/90" : "bg-burgundy text-ivory",
        )}
      >
        New collection arrived | Free shipping on orders above ₹5,000
      </p>
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8">
        <Link to="/" className="font-display text-3xl tracking-[0.22em]">
          VASARA
        </Link>
        <div className="hidden items-center gap-8 lg:flex">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                cn(
                  "label transition-colors hover:text-gold",
                  isActive && "text-gold",
                )
              }
              end={l.to === "/"}
            >
              {l.label}
            </NavLink>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <button
            type="button"
            aria-label="Search"
            className="grid size-10 cursor-pointer place-items-center"
            onClick={() => setSearchOpen(true)}
          >
            <Search className="size-4" />
          </button>
          <Link to="/wishlist" aria-label="Wishlist" className="relative grid size-10 place-items-center">
            <Heart className="size-4" />
            {wished > 0 ? (
              <span className="absolute top-1 right-1 grid size-4 place-items-center rounded-full bg-gold text-[9px] text-charcoal">
                {wished}
              </span>
            ) : null}
          </Link>
          <button
            type="button"
            aria-label="Shopping bag"
            className="relative grid size-10 cursor-pointer place-items-center"
            onClick={openCart}
          >
            <ShoppingBag className="size-4" />
            {count > 0 ? (
              <span className="absolute top-1 right-1 grid size-4 place-items-center rounded-full bg-gold text-[9px] text-charcoal">
                {count}
              </span>
            ) : null}
          </button>
          <Link to="/account" aria-label="Account" className="grid size-10 place-items-center">
            <User className="size-4" />
          </Link>
          <button
            type="button"
            className="ml-1 cursor-pointer lg:hidden"
            aria-label="Open menu"
            onClick={() => setMenu((v) => !v)}
          >
            <span className="label">{menu ? "Close" : "Menu"}</span>
          </button>
        </div>
      </nav>
      {menu ? (
        <div className="border-t border-gold/20 bg-ivory px-5 py-6 text-charcoal lg:hidden">
          {links.map((l) => (
            <Link key={l.to} to={l.to} onClick={() => setMenu(false)} className="block py-3 font-display text-3xl">
              {l.label}
            </Link>
          ))}
        </div>
      ) : null}
    </header>
  );
}
