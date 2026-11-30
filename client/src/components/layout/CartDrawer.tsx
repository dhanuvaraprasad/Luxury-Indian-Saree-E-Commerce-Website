import { X } from "lucide-react";
import { Link } from "react-router-dom";
import { formatINR } from "@/data/catalog";
import { useCart } from "@/store/useCart";
import { Button } from "@/components/ui/Button";

export function CartDrawer() {
  const { items, isOpen, close, remove, updateQty, subtotal } = useCart();
  const total = subtotal();

  return (
    <>
      {isOpen ? (
        <button
          type="button"
          aria-label="Close bag"
          className="fixed inset-0 z-60 bg-charcoal/40"
          onClick={close}
        />
      ) : null}
      <aside
        className={`fixed top-0 right-0 z-70 flex h-full w-full max-w-md flex-col bg-ivory text-charcoal shadow-2xl transition-transform duration-500 ${isOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="flex items-center justify-between border-b border-beige px-6 py-5">
          <h2 className="font-display text-3xl">Shopping bag</h2>
          <button type="button" aria-label="Close" className="cursor-pointer p-2" onClick={close}>
            <X className="size-5" />
          </button>
        </div>
        <div className="flex-1 overflow-auto px-6 py-4">
          {items.length === 0 ? (
            <p className="py-16 text-center text-sm text-ink/60">Your bag is waiting for a drape.</p>
          ) : (
            <ul className="space-y-5">
              {items.map((item) => (
                <li key={`${item.productId}-${item.size}-${item.color.name}`} className="flex gap-4">
                  <img src={item.image} alt="" className="h-28 w-20 object-cover" />
                  <div className="flex-1">
                    <p className="font-display text-xl leading-tight">{item.name}</p>
                    <p className="mt-1 text-xs text-ink/50">
                      {item.color.name} · Blouse {item.size}
                    </p>
                    <p className="mt-2 text-sm">{formatINR(item.price)}</p>
                    <div className="mt-3 flex items-center gap-3">
                      <button
                        type="button"
                        className="cursor-pointer px-2"
                        onClick={() => updateQty(item.productId, item.size, item.color.name, item.quantity - 1)}
                      >
                        −
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        type="button"
                        className="cursor-pointer px-2"
                        onClick={() => updateQty(item.productId, item.size, item.color.name, item.quantity + 1)}
                        disabled={item.quantity >= Math.min(10, item.stock || 10)}
                        aria-label={`Increase ${item.name} quantity`}
                      >
                        +
                      </button>
                      <button
                        type="button"
                        className="ml-auto cursor-pointer text-xs tracking-widest uppercase"
                        onClick={() => remove(item.productId, item.size, item.color.name)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="border-t border-beige p-6">
          <div className="mb-4 flex justify-between text-sm">
            <span>Subtotal</span>
            <span>{formatINR(total)}</span>
          </div>
          <Link
            to="/checkout"
            onClick={close}
            className={`block text-center ${!items.length ? "pointer-events-none opacity-50" : ""}`}
          >
            <Button className="w-full" variant="wine" disabled={!items.length}>
              Checkout
            </Button>
          </Link>
        </div>
      </aside>
    </>
  );
}
