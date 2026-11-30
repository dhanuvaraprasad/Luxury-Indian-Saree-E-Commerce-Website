import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { useCatalog } from "@/hooks/useCatalog";
import { useAuth } from "@/store/useAuth";
import { useCart, type CartItem } from "@/store/useCart";
import { useWishlist } from "@/store/useWishlist";
import { products as localProducts } from "@/data/catalog";

interface RemoteCartItem {
  product?: { _id: string; slug: string } | null;
  quantity: number;
  size: string;
  colorName: string;
}

export function useCommerceSync() {
  const userId = useAuth((state) => state.user?.id);
  const { products, loading } = useCatalog();
  const [readyFor, setReadyFor] = useState("");
  const items = useCart((state) => state.items);
  const ids = useWishlist((state) => state.ids);
  const syncKey = userId ? `${userId}:${products.map((product) => product.id).join(",")}` : "";
  const ready = Boolean(userId && !loading && readyFor === syncKey);

  useEffect(() => {
    if (!userId || loading) return;

    let active = true;
    Promise.allSettled([api.get("/cart"), api.get("/wishlist")]).then(([cartResult, wishlistResult]) => {
      if (!active) return;

      const remoteCart = cartResult.status === "fulfilled" ? (cartResult.value.data.cart?.items ?? []) as RemoteCartItem[] : [];
      const cartItems = remoteCart.flatMap((item): CartItem[] => {
        const product = products.find((entry) => entry.id === String(item.product?._id) || entry.slug === item.product?.slug);
        const color = product?.colors.find((entry) => entry.name === item.colorName);
        if (!product || !color) return [];
        return [{
          productId: product.id,
          slug: product.slug,
          name: product.name,
          image: product.images[0] ?? "",
          price: product.price,
          stock: product.stock,
          quantity: Math.min(10, item.quantity, product.stock),
          size: item.size,
          color,
        }];
      });

      const savedCart = useCart.getState().items.flatMap((item): CartItem[] => {
        const product = products.find((entry) => entry.slug === item.slug);
        const color = product?.colors.find((entry) => entry.name === item.color.name) ?? product?.colors[0];
        if (!product || !color || product.stock < 1) return [];
        return [{ ...item, productId: product.id, name: product.name, image: product.images[0] ?? item.image, price: product.price, stock: product.stock, quantity: Math.min(item.quantity, 10, product.stock), color }];
      });
      useCart.setState({ items: remoteCart.length ? cartItems : savedCart });
      const remoteWishlist = wishlistResult.status === "fulfilled" ? wishlistResult.value.data.wishlist?.products ?? [] : [];
      const savedWishlist = useWishlist.getState().ids.flatMap((id) => {
        const current = products.find((product) => product.id === id);
        if (current) return [current.id];
        const oldProduct = localProducts.find((product) => product.id === id);
        const matching = oldProduct && products.find((product) => product.slug === oldProduct.slug);
        return matching ? [matching.id] : [];
      });
      useWishlist.setState({ ids: remoteWishlist.length ? remoteWishlist.map((item: { _id: string }) => String(item._id)) : savedWishlist });
      setReadyFor(syncKey);
    });

    return () => { active = false; };
  }, [userId, loading, products, syncKey]);

  useEffect(() => {
    if (!userId || !ready) return;
    const timeout = window.setTimeout(() => {
      void Promise.allSettled([
        api.put("/cart", { items: items.map((item) => ({ productId: item.productId, quantity: item.quantity, size: item.size, colorName: item.color.name })) }),
        api.put("/wishlist", { products: ids }),
      ]);
    }, 400);
    return () => window.clearTimeout(timeout);
  }, [userId, ready, items, ids]);
}
