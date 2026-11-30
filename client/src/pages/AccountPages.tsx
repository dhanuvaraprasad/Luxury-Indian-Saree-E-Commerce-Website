import { useEffect, useState, type FormEvent } from "react";
import { Link, Navigate } from "react-router-dom";
import { ProductCard } from "@/components/product/ProductCard";
import { Button } from "@/components/ui/Button";
import { formatINR } from "@/data/catalog";
import { useCatalog } from "@/hooks/useCatalog";
import { api, getErrorMessage } from "@/lib/api";
import { useAuth } from "@/store/useAuth";
import { useCart } from "@/store/useCart";
import { useWishlist } from "@/store/useWishlist";

interface Address {
  _id: string;
  name: string;
  phone: string;
  line1: string;
  city: string;
  state: string;
  pincode: string;
}

const blankAddress = { name: "", phone: "", line1: "", city: "", state: "", pincode: "" };
const addressValues = (address: Address) => ({ name: address.name, phone: address.phone, line1: address.line1, city: address.city, state: address.state, pincode: address.pincode });

export function AccountPage() {
  const { user, logout } = useAuth();
  const [orders, setOrders] = useState<Array<{ _id: string; total: number; status: string }>>([]);
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [addressForm, setAddressForm] = useState(blankAddress);
  const [addressError, setAddressError] = useState("");
  const [savingAddress, setSavingAddress] = useState(false);

  useEffect(() => {
    if (!user) return;
    api.get("/orders/mine").then((res) => setOrders(res.data.orders ?? [])).catch(() => setOrders([]));
    api.get("/auth/addresses").then((res) => setAddresses(res.data.addresses ?? [])).catch(() => setAddresses([]));
  }, [user]);

  if (!user) return <Navigate to="/login" replace />;

  return (
    <div className="mx-auto max-w-4xl px-5 pt-40 pb-24">
      <p className="label text-gold">Account</p>
      <h1 className="font-display mt-3 text-5xl">{user.name}</h1>
      <p className="mt-2 text-sm text-ink/60">{user.email}</p>
      <div className="mt-6 flex gap-3">
        <Button variant="ghost" onClick={logout}>
          Log out
        </Button>
        {user.role === "admin" ? (
          <Link to="/admin">
            <Button>Admin atelier</Button>
          </Link>
        ) : null}
      </div>
      <h2 className="font-display mt-16 text-3xl">Orders</h2>
      {orders.length === 0 ? (
        <p className="mt-4 text-sm text-ink/50">No orders yet. The salon is open.</p>
      ) : (
        <ul className="mt-4 space-y-3">
          {orders.map((o) => (
            <li key={o._id} className="flex justify-between border border-beige px-4 py-3 text-sm">
              <span>#{o._id.slice(-6)}</span>
              <span className="capitalize">{o.status}</span>
              <span>{formatINR(o.total)}</span>
            </li>
          ))}
        </ul>
      )}
      <section className="mt-16 border-t border-beige pt-10">
        <p className="label text-gold">Your details</p>
        <h2 className="font-display mt-3 text-3xl">Saved addresses</h2>
        {addresses.length ? (
          <ul className="mt-5 space-y-3">
            {addresses.map((address) => (
              <li key={address._id} className="flex flex-wrap items-start justify-between gap-4 border border-beige p-4 text-sm">
                <p>{address.name} · {address.phone}<br />{address.line1}, {address.city}, {address.state} {address.pincode}</p>
                <button
                  type="button"
                  className="cursor-pointer text-xs tracking-[0.16em] text-burgundy uppercase"
                  onClick={async () => {
                    setAddressError("");
                    try {
                      await api.delete(`/auth/address/${address._id}`);
                      setAddresses((current) => current.filter((item) => item._id !== address._id));
                    } catch (error) {
                      setAddressError(getErrorMessage(error, "The address could not be removed."));
                    }
                  }}
                >Remove</button>
              </li>
            ))}
          </ul>
        ) : <p className="mt-3 text-sm text-ink/50">Your delivery addresses will be kept here.</p>}
        <form
          className="mt-6 grid gap-3 sm:grid-cols-2"
          onSubmit={async (event) => {
            event.preventDefault();
            setAddressError("");
            setSavingAddress(true);
            try {
              const { data } = await api.post("/auth/address", addressForm);
              setAddresses(data.addresses ?? []);
              setAddressForm(blankAddress);
            } catch (error) {
              setAddressError(getErrorMessage(error, "We couldn’t save that address."));
            } finally {
              setSavingAddress(false);
            }
          }}
        >
          {(["name", "phone", "line1", "city", "state", "pincode"] as const).map((key) => (
            <input
              key={key}
              required
              aria-label={key === "line1" ? "Street address" : key === "pincode" ? "PIN code" : key}
              placeholder={key === "line1" ? "Street address" : key === "pincode" ? "PIN code" : key}
              pattern={key === "pincode" ? "[0-9]{6}" : key === "phone" ? "[+0-9 ()-]{8,18}" : undefined}
              value={addressForm[key]}
              onChange={(event) => setAddressForm({ ...addressForm, [key]: event.target.value })}
              className="w-full border border-beige bg-transparent px-3 py-3 text-sm"
            />
          ))}
          <div className="sm:col-span-2">
            {addressError ? <p className="mb-3 text-sm text-burgundy">{addressError}</p> : null}
            <Button type="submit" variant="wine" disabled={savingAddress}>{savingAddress ? "Saving…" : "Save address"}</Button>
          </div>
        </form>
      </section>
    </div>
  );
}

export function WishlistPage() {
  const { products } = useCatalog();
  const ids = useWishlist((s) => s.ids);
  const list = products.filter((p) => ids.includes(p.id));
  return (
    <div className="mx-auto max-w-7xl px-5 pt-40 pb-24 md:px-8">
      <h1 className="font-display text-5xl">Wishlist</h1>
      {list.length === 0 ? (
        <p className="mt-8 text-ink/50">Nothing saved. Wander the collections.</p>
      ) : (
        <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}

export function CheckoutPage() {
  const { user } = useAuth();
  return user ? <CheckoutForm /> : <Navigate to="/login" state={{ from: "/checkout" }} replace />;
}

function CheckoutForm() {
  const { user } = useAuth();
  const items = useCart((s) => s.items);
  const subtotal = useCart((s) => s.subtotal);
  const clear = useCart((s) => s.clear);
  const [status, setStatus] = useState<"idle" | "paying" | "done" | "error">("idle");
  const [message, setMessage] = useState("");
  const [form, setForm] = useState(blankAddress);
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [selectedAddress, setSelectedAddress] = useState("");
  const [serverTotal, setServerTotal] = useState<number | null>(null);
  const [serverItems, setServerItems] = useState<Array<{ slug: string; size: string; color: string; price: number }>>([]);
  const total = subtotal();
  const displayTotal = serverTotal ?? total;

  useEffect(() => {
    if (!user) return;
    api.get("/auth/addresses").then(({ data }) => {
      const saved = (data.addresses ?? []) as Address[];
      setAddresses(saved);
      if (saved[0]) {
        setSelectedAddress(saved[0]._id);
        setForm(addressValues(saved[0]));
      }
    }).catch(() => undefined);
  }, [user]);

  const rememberAddress = async () => {
    if (selectedAddress) return true;
    try {
      const { data } = await api.post("/auth/address", form);
      setAddresses(data.addresses ?? []);
      return true;
    } catch {
      return false;
    }
  };

  const pay = async (event: FormEvent) => {
    event.preventDefault();
    setMessage("");
    setServerTotal(null);
    setServerItems([]);
    setStatus("paying");
    try {
      const { data } = await api.post("/payments/create-order", {
        items,
        address: form,
      });
      setServerTotal(Number(data.total));
      setServerItems(data.items ?? []);
      if (data.demo) {
        await api.post("/payments/verify", { demo: true, orderId: data.localOrderId });
        const addressSaved = await rememberAddress();
        clear();
        setStatus("done");
        setMessage(addressSaved
          ? "Order confirmed. This local checkout is in preview mode until Razorpay keys are configured."
          : "Order confirmed. This checkout is in preview mode; save your address later from your account.");
        return;
      }
      await loadRazorpay();
      const RazorpayCtor = window.Razorpay;
      const rzp = new RazorpayCtor({
        key: data.keyId,
        amount: data.amount,
        currency: "INR",
        name: "VASARA",
        order_id: data.razorpayOrderId,
        handler: async (response: {
          razorpay_order_id: string;
          razorpay_payment_id: string;
          razorpay_signature: string;
        }) => {
          try {
            await api.post("/payments/verify", { ...response, localOrderId: data.localOrderId });
            const addressSaved = await rememberAddress();
            clear();
            setStatus("done");
            setMessage(addressSaved ? "Payment received. Your order is in your account." : "Payment received. Your order is in your account; save this address from your profile.");
          } catch (error) {
            setStatus("error");
            setMessage(getErrorMessage(error, "We could not verify the payment. Contact the VASARA salon before paying again."));
          }
        },
        modal: { ondismiss: () => setStatus("idle") },
      });
      rzp.open();
    } catch (error) {
      setStatus("error");
      setMessage(getErrorMessage(error, "Checkout failed. Please try again."));
    }
  };

  if (!items.length && status !== "done") {
    return (
      <div className="px-8 pt-40 text-center">
        Your bag is empty. <Link to="/sarees">Shop sarees</Link>
      </div>
    );
  }

  return (
    <div className="mx-auto grid max-w-5xl gap-10 px-5 pt-40 pb-24 md:grid-cols-2">
      <form onSubmit={pay}>
        <h1 className="font-display text-5xl">Checkout</h1>
        {addresses.length ? (
          <fieldset className="mt-7 space-y-2">
            <legend className="label mb-3">Delivery address</legend>
            {addresses.map((address) => (
              <label key={address._id} className="flex cursor-pointer gap-3 border border-beige p-3 text-sm">
                <input
                  type="radio"
                  name="saved-address"
                  checked={selectedAddress === address._id}
                  onChange={() => {
                    setSelectedAddress(address._id);
                    setForm(addressValues(address));
                  }}
                />
                <span>{address.name} · {address.phone}<br />{address.line1}, {address.city}, {address.state} {address.pincode}</span>
              </label>
            ))}
            <label className="flex cursor-pointer items-center gap-3 py-2 text-sm">
              <input type="radio" name="saved-address" checked={!selectedAddress} onChange={() => { setSelectedAddress(""); setForm(blankAddress); }} />
              Use a new address
            </label>
          </fieldset>
        ) : null}
        <div className="mt-8 space-y-3">
          {(["name", "phone", "line1", "city", "state", "pincode"] as const).map((key) => (
            <input
              key={key}
              required
              type={key === "phone" || key === "pincode" ? "tel" : "text"}
              autoComplete={key === "line1" ? "street-address" : key === "pincode" ? "postal-code" : key}
              inputMode={key === "phone" || key === "pincode" ? "numeric" : undefined}
              pattern={key === "pincode" ? "[0-9]{6}" : key === "phone" ? "[+0-9 ()-]{8,18}" : undefined}
              placeholder={key === "line1" ? "Street address" : key === "pincode" ? "PIN code" : key}
              value={form[key]}
              onChange={(e) => { setSelectedAddress(""); setForm({ ...form, [key]: e.target.value }); }}
              className="w-full border border-beige px-3 py-3"
            />
          ))}
        </div>
        <Button type="submit" className="mt-6 w-full" variant="wine" disabled={status === "paying" || status === "done"}>
          {status === "paying" ? "Opening payment..." : `Pay ${formatINR(total)}`}
        </Button>
        {message ? <p aria-live="polite" className={`mt-4 text-sm ${status === "error" ? "text-burgundy" : "text-ink/70"}`}>{message}</p> : null}
      </form>
      <aside className="bg-beige p-6">
          {items.map((i) => {
          const serverItem = serverItems.find((entry) => entry.slug === i.slug && entry.size === i.size && entry.color === i.color.name);
          return <p key={`${i.slug}-${i.size}-${i.color.name}`} className="flex justify-between py-2 text-sm">
            <span>
              {i.name} × {i.quantity}
            </span>
            <span>{formatINR((serverItem?.price ?? i.price) * i.quantity)}</span>
          </p>;
        })}
        <p className="mt-4 flex justify-between font-medium">
          <span>Total</span>
          <span>{formatINR(displayTotal)}</span>
        </p>
      </aside>
    </div>
  );
}

declare global {
  interface Window {
    Razorpay: new (options: Record<string, unknown>) => { open: () => void };
  }
}

async function loadRazorpay() {
  if (window.Razorpay) return;
  await new Promise<void>((resolve, reject) => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve();
    script.onerror = () => reject(new Error("Razorpay failed to load"));
    document.body.appendChild(script);
  });
}
