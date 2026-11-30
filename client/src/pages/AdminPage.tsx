import { useEffect, useState, type FormEvent } from "react";
import { Navigate } from "react-router-dom";
import { Button } from "@/components/ui/Button";
import { formatINR } from "@/data/catalog";
import { useCatalog } from "@/hooks/useCatalog";
import { api, getErrorMessage } from "@/lib/api";
import { useAuth } from "@/store/useAuth";
import { cn } from "@/lib/cn";

interface AdminProduct {
  _id: string;
  slug: string;
  name: string;
  price: number;
  stock: number;
  category: string;
  fabric?: string;
  images?: string[];
  description?: string;
  weave?: string;
}

interface AdminOrder {
  _id: string;
  total: number;
  status: string;
  user?: { name?: string };
}

interface AdminCustomer {
  _id: string;
  name: string;
  email: string;
  role: string;
}

interface AdminCategory {
  _id: string;
  slug: string;
  title: string;
  description?: string;
  image?: string;
}

type Tab = "products" | "collections" | "orders" | "customers";
const blankProduct = { name: "", slug: "", price: "", category: "kanjivaram", fabric: "Pure silk", image: "", stock: "5", description: "", weave: "" };
const blankCategory = { title: "", slug: "", description: "", image: "" };

export function AdminPage() {
  const { user } = useAuth();
  const { collections, refresh } = useCatalog();
  const [tab, setTab] = useState<Tab>("products");
  const [products, setProducts] = useState<AdminProduct[]>([]);
  const [orders, setOrders] = useState<AdminOrder[]>([]);
  const [customers, setCustomers] = useState<AdminCustomer[]>([]);
  const [categories, setCategories] = useState<AdminCategory[]>([]);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [editingProduct, setEditingProduct] = useState("");
  const [editingCategory, setEditingCategory] = useState("");
  const [form, setForm] = useState(blankProduct);
  const [categoryForm, setCategoryForm] = useState(blankCategory);

  useEffect(() => {
    if (user?.role !== "admin") return;
    Promise.allSettled([
      api.get("/admin/products"),
      api.get("/admin/orders"),
      api.get("/admin/customers"),
      api.get("/admin/categories"),
    ]).then(([productResult, orderResult, customerResult, categoryResult]) => {
      if (productResult.status === "fulfilled") setProducts(productResult.value.data.products ?? []);
      else setError(getErrorMessage(productResult.reason, "Could not load products."));
      if (orderResult.status === "fulfilled") setOrders(orderResult.value.data.orders ?? []);
      if (customerResult.status === "fulfilled") setCustomers(customerResult.value.data.customers ?? []);
      if (categoryResult.status === "fulfilled") setCategories(categoryResult.value.data.categories ?? []);
    });
  }, [user]);

  if (!user) return <Navigate to="/login" state={{ from: "/admin" }} replace />;
  if (user.role !== "admin") return <Navigate to="/account" replace />;

  const uploadImage = async (file?: File) => {
    if (!file) return "";
    const data = new FormData();
    data.append("image", file);
    setError("");
    setUploading(true);
    try {
      const result = await api.post("/admin/uploads", data);
      return String(result.data.image ?? "");
    } catch (uploadError) {
      setError(getErrorMessage(uploadError, "Image upload failed."));
      return "";
    } finally {
      setUploading(false);
    }
  };

  const saveProduct = async (event: FormEvent) => {
    event.preventDefault();
    setError("");
    setNotice("");
    setSaving(true);
    const payload = {
      name: form.name.trim(),
      slug: form.slug.trim(),
      price: Number(form.price),
      category: form.category,
      fabric: form.fabric.trim(),
      images: [form.image.trim()],
      stock: Number(form.stock),
      description: form.description.trim(),
      weave: form.weave.trim(),
      colors: [{ name: "Wine", hex: "#781C2B" }, { name: "Ivory", hex: "#F7F3EB" }],
      sizes: ["S", "M", "L", "XL"],
    };
    try {
      const { data } = editingProduct
        ? await api.patch(`/admin/products/${editingProduct}`, payload)
        : await api.post("/admin/products", payload);
      setProducts((current) => editingProduct
        ? current.map((product) => product._id === editingProduct ? data.product : product)
        : [data.product, ...current]);
      setForm(blankProduct);
      setEditingProduct("");
      setNotice(editingProduct ? "Product details updated." : "Product added to the collection.");
      refresh();
    } catch (saveError) {
      setError(getErrorMessage(saveError, "The product could not be saved."));
    } finally {
      setSaving(false);
    }
  };

  const editProduct = (product: AdminProduct) => {
    setEditingProduct(product._id);
    setForm({
      name: product.name,
      slug: product.slug,
      price: String(product.price),
      category: product.category,
      fabric: product.fabric ?? "Handwoven silk",
      image: product.images?.[0] ?? "",
      stock: String(product.stock),
      description: product.description ?? "",
      weave: product.weave ?? "",
    });
    setTab("products");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const removeProduct = async (product: AdminProduct) => {
    if (!window.confirm(`Remove “${product.name}” from the catalogue?`)) return;
    setError("");
    try {
      await api.delete(`/admin/products/${product._id}`);
      setProducts((current) => current.filter((item) => item._id !== product._id));
      refresh();
    } catch (deleteError) {
      setError(getErrorMessage(deleteError, "The product could not be removed."));
    }
  };

  const saveCategory = async (event: FormEvent) => {
    event.preventDefault();
    setError("");
    setNotice("");
    setSaving(true);
    try {
      const { data } = editingCategory
        ? await api.patch(`/admin/categories/${editingCategory}`, categoryForm)
        : await api.post("/admin/categories", categoryForm);
      setCategories((current) => editingCategory
        ? current.map((category) => category._id === editingCategory ? data.category : category)
        : [...current, data.category]);
      setCategoryForm(blankCategory);
      setEditingCategory("");
      setNotice(editingCategory ? "Collection details updated." : "Collection created.");
      refresh();
    } catch (saveError) {
      setError(getErrorMessage(saveError, "The collection could not be saved."));
    } finally {
      setSaving(false);
    }
  };

  const editCategory = (category: AdminCategory) => {
    setEditingCategory(category._id);
    setCategoryForm({ title: category.title, slug: category.slug, description: category.description ?? "", image: category.image ?? "" });
  };

  const removeCategory = async (category: AdminCategory) => {
    setError("");
    try {
      await api.delete(`/admin/categories/${category._id}`);
      setCategories((current) => current.filter((item) => item._id !== category._id));
      refresh();
    } catch (deleteError) {
      setError(getErrorMessage(deleteError, "The collection could not be removed."));
    }
  };

  const setOrderStatus = async (id: string, status: string) => {
    setError("");
    try {
      await api.patch(`/admin/orders/${id}`, { status });
      setOrders((current) => current.map((order) => order._id === id ? { ...order, status } : order));
    } catch (statusError) {
      setError(getErrorMessage(statusError, "The order status could not be updated."));
    }
  };

  const updateProductForm = (key: keyof typeof blankProduct, value: string) => {
    setForm((current) => ({
      ...current,
      [key]: value,
      ...(key === "name" && !editingProduct ? { slug: value.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") } : {}),
    }));
  };

  const updateCategoryForm = (key: keyof typeof blankCategory, value: string) => {
    setCategoryForm((current) => ({
      ...current,
      [key]: value,
      ...(key === "title" && !editingCategory ? { slug: value.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") } : {}),
    }));
  };

  const tabs: Tab[] = ["products", "collections", "orders", "customers"];

  return (
    <div className="mx-auto max-w-6xl px-5 pt-40 pb-24 md:px-8">
      <p className="label text-gold">VASARA · private atelier</p>
      <h1 className="font-display mt-3 text-5xl md:text-6xl">Atelier desk</h1>
      <div className="mt-8 flex flex-wrap gap-6 border-b border-beige">
        {tabs.map((item) => (
          <button key={item} type="button" aria-current={tab === item ? "page" : undefined} className={cn("label cursor-pointer border-b pb-3 capitalize transition-colors", tab === item ? "border-burgundy text-burgundy" : "border-transparent text-ink/45 hover:text-burgundy")} onClick={() => setTab(item)}>
            {item}
          </button>
        ))}
      </div>
      {error ? <p role="alert" className="mt-5 text-sm text-burgundy">{error}</p> : null}
      {notice ? <p aria-live="polite" className="mt-5 text-sm text-burgundy">{notice}</p> : null}

      {tab === "products" ? (
        <div className="mt-10 grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <form className="space-y-3" onSubmit={saveProduct}>
            <div className="mb-5 flex items-end justify-between">
              <div><h2 className="font-display text-3xl">{editingProduct ? "Edit a saree" : "Add a saree"}</h2><p className="mt-1 text-xs text-ink/50">Changes appear in the public catalogue.</p></div>
              {editingProduct ? <button type="button" className="cursor-pointer text-xs uppercase" onClick={() => { setEditingProduct(""); setForm(blankProduct); }}>Cancel</button> : null}
            </div>
            <input required value={form.name} placeholder="Product name" onChange={(event) => updateProductForm("name", event.target.value)} className="w-full border border-beige bg-transparent px-3 py-3" />
            <input required pattern="[a-z0-9]+(-[a-z0-9]+)*" value={form.slug} placeholder="product-slug" onChange={(event) => updateProductForm("slug", event.target.value)} className="w-full border border-beige bg-transparent px-3 py-3 text-sm" />
            <div className="grid grid-cols-2 gap-3">
              <input required type="number" min="1" step="1" value={form.price} placeholder="Price in INR" onChange={(event) => updateProductForm("price", event.target.value)} className="w-full border border-beige bg-transparent px-3 py-3" />
              <input required type="number" min="0" max="500" step="1" value={form.stock} placeholder="Stock" onChange={(event) => updateProductForm("stock", event.target.value)} className="w-full border border-beige bg-transparent px-3 py-3" />
            </div>
            <select value={form.category} onChange={(event) => updateProductForm("category", event.target.value)} className="w-full border border-beige bg-ivory px-3 py-3">
              {collections.map((collection) => <option key={collection.slug} value={collection.slug}>{collection.title}</option>)}
            </select>
            <input required value={form.fabric} placeholder="Fabric" onChange={(event) => updateProductForm("fabric", event.target.value)} className="w-full border border-beige bg-transparent px-3 py-3" />
            <input value={form.weave} placeholder="Weave details" onChange={(event) => updateProductForm("weave", event.target.value)} className="w-full border border-beige bg-transparent px-3 py-3" />
            <textarea value={form.description} placeholder="Product description" onChange={(event) => updateProductForm("description", event.target.value)} className="min-h-24 w-full border border-beige bg-transparent px-3 py-3 text-sm" />
            <input required value={form.image} placeholder="Image URL or /images/..." onChange={(event) => updateProductForm("image", event.target.value)} className="w-full border border-beige bg-transparent px-3 py-3 text-sm" />
            <label className="block border border-dashed border-gold/60 p-4 text-xs text-ink/60">
              <span className="mb-2 block tracking-[0.15em] uppercase">Product photography · JPG, PNG, WebP, AVIF · 8 MB max</span>
              <input type="file" accept="image/jpeg,image/png,image/webp,image/avif" disabled={uploading} onChange={async (event) => { const url = await uploadImage(event.target.files?.[0]); if (url) updateProductForm("image", url); event.target.value = ""; }} />
              {uploading ? <span className="mt-2 block text-burgundy">Uploading to Cloudinary…</span> : null}
            </label>
            {form.image ? <img src={form.image} alt="Product preview" className="h-40 w-32 object-cover" /> : null}
            <Button type="submit" variant="wine" disabled={saving || uploading}>{saving ? "Saving…" : editingProduct ? "Update product" : "Save product"}</Button>
          </form>
          <div>
            <h2 className="font-display text-3xl">The catalogue <span className="font-sans text-sm text-ink/45">({products.length})</span></h2>
            {products.length ? (
              <ul className="mt-5 divide-y divide-beige">
                {products.map((product) => (
                  <li key={product._id} className="flex items-center gap-4 py-4">
                    <img src={product.images?.[0]} alt="" className="h-16 w-12 shrink-0 object-cover" />
                    <div className="min-w-0 flex-1">
                      <p className="font-display text-xl leading-tight">{product.name}</p>
                      <p className="mt-1 text-xs text-ink/50">{formatINR(product.price)} · {product.stock} in stock</p>
                    </div>
                    <button type="button" className="cursor-pointer px-2 py-2 text-xs uppercase hover:text-burgundy" onClick={() => editProduct(product)}>Edit</button>
                    <button type="button" className="cursor-pointer px-2 py-2 text-xs uppercase text-ink/45 hover:text-burgundy" onClick={() => void removeProduct(product)}>Delete</button>
                  </li>
                ))}
              </ul>
            ) : <p className="mt-5 text-sm text-ink/50">No products yet. Add the first piece to the atelier catalogue.</p>}
          </div>
        </div>
      ) : null}

      {tab === "collections" ? (
        <div className="mt-10 grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <form className="space-y-3" onSubmit={saveCategory}>
            <h2 className="font-display mb-5 text-3xl">{editingCategory ? "Edit collection" : "Add a collection"}</h2>
            <input required value={categoryForm.title} placeholder="Collection title" onChange={(event) => updateCategoryForm("title", event.target.value)} className="w-full border border-beige bg-transparent px-3 py-3" />
            <input required pattern="[a-z0-9]+(-[a-z0-9]+)*" value={categoryForm.slug} placeholder="collection-slug" onChange={(event) => updateCategoryForm("slug", event.target.value)} className="w-full border border-beige bg-transparent px-3 py-3 text-sm" />
            <textarea value={categoryForm.description} placeholder="Collection description" onChange={(event) => updateCategoryForm("description", event.target.value)} className="min-h-20 w-full border border-beige bg-transparent px-3 py-3 text-sm" />
            <input value={categoryForm.image} placeholder="Image URL" onChange={(event) => updateCategoryForm("image", event.target.value)} className="w-full border border-beige bg-transparent px-3 py-3 text-sm" />
            <div className="flex gap-3"><Button type="submit" variant="wine" disabled={saving}>{saving ? "Saving…" : editingCategory ? "Update collection" : "Save collection"}</Button>{editingCategory ? <Button type="button" variant="ghost" onClick={() => { setEditingCategory(""); setCategoryForm(blankCategory); }}>Cancel</Button> : null}</div>
          </form>
          <div>
            <h2 className="font-display text-3xl">Collections</h2>
            {categories.length ? <ul className="mt-5 divide-y divide-beige">
              {categories.map((category) => <li key={category._id} className="flex items-center gap-4 py-4">
                {category.image ? <img src={category.image} alt="" className="h-16 w-16 object-cover" /> : <span className="grid size-16 place-items-center bg-beige text-xs">VASARA</span>}
                <div className="min-w-0 flex-1"><p className="font-display text-xl">{category.title}</p><p className="text-xs text-ink/50">/{category.slug}</p></div>
                <button type="button" className="cursor-pointer px-2 py-2 text-xs uppercase hover:text-burgundy" onClick={() => editCategory(category)}>Edit</button>
                <button type="button" className="cursor-pointer px-2 py-2 text-xs uppercase text-ink/45 hover:text-burgundy" onClick={() => void removeCategory(category)}>Delete</button>
              </li>)}
            </ul> : <p className="mt-5 text-sm text-ink/50">No collections have been created.</p>}
          </div>
        </div>
      ) : null}

      {tab === "orders" ? (
        orders.length ? <ul className="mt-10 divide-y divide-beige">
          {orders.map((order) => <li key={order._id} className="flex flex-wrap items-center justify-between gap-3 py-4">
            <span>#{order._id.slice(-6)} · {order.user?.name ?? "Customer"}</span>
            <span>{formatINR(order.total)}</span>
            <select value={order.status} onChange={(event) => void setOrderStatus(order._id, event.target.value)} className="border border-beige bg-ivory px-3 py-2 text-sm">
              {["pending", "paid", "shipped", "delivered", "cancelled"].map((status) => <option key={status}>{status}</option>)}
            </select>
          </li>)}
        </ul> : <p className="mt-10 text-sm text-ink/50">No orders have been placed yet.</p>
      ) : null}

      {tab === "customers" ? (
        customers.length ? <ul className="mt-10 divide-y divide-beige">
          {customers.map((customer) => <li key={customer._id} className="flex flex-wrap items-center justify-between gap-3 py-4 text-sm">
            <span>{customer.name}</span><span className="text-ink/60">{customer.email}</span><span className="label text-gold">{customer.role}</span>
          </li>)}
        </ul> : <p className="mt-10 text-sm text-ink/50">No customers have registered yet.</p>
      ) : null}
    </div>
  );
}
