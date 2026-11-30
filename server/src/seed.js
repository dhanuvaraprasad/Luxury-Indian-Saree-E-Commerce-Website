import dotenv from "dotenv";
import mongoose from "mongoose";
import { User } from "./models/User.js";
import { Product } from "./models/Product.js";
import { Category } from "./models/Category.js";

dotenv.config();

const IMG = {
  boutique: "/images/boutique.jpg",
  editorialTeal: "/images/editorial-teal.jpg",
  bridal: "/images/bridal-portrait.jpg",
  kanjivaram: "https://images.unsplash.com/photo-1610030469668-8e9f64185774?auto=format&fit=crop&w=1400&q=80",
  banarasi: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=1400&q=80",
  organza: "https://images.unsplash.com/photo-1597983073493-88cd35cf93b0?auto=format&fit=crop&w=1400&q=80",
  festive: "https://images.unsplash.com/photo-1609137144813-7d9921338f24?auto=format&fit=crop&w=1400&q=80",
  weave: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=1400&q=80",
  artisan: "https://images.unsplash.com/photo-1604176424472-17cd740f74ea?auto=format&fit=crop&w=1400&q=80",
  gold: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1400&q=80",
  silk: "https://images.unsplash.com/photo-1558171813-4c088753af8f?auto=format&fit=crop&w=1400&q=80",
  temple: "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1400&q=80",
  jewels: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=1400&q=80",
  drape: "https://images.unsplash.com/photo-1583391733981-58b2d6e5d4b2?auto=format&fit=crop&w=1400&q=80",
};

const base = (name, slug, category, fabric, price, images, occasion, weave, extra = {}) => ({
  name,
  slug,
  category,
  fabric,
  price,
  images,
  occasion,
  weave,
  description: `A considered ${fabric.toLowerCase()} drape, finished by hand in the VASARA atelier.`,
  story: `Woven in small numbers with a close attention to detail, ${name} carries the character of its loom into a new generation.`,
  colors: [{ name: "Wine", hex: "#781C2B" }, { name: "Ivory", hex: "#F7F3EB" }],
  sizes: ["S", "M", "L", "XL"],
  rating: 4.8,
  reviewCount: 0,
  stock: 10,
  ...extra,
});

const products = [
  base("Ragini Scarlet Kanjivaram", "ragini-scarlet-kanjivaram", "kanjivaram", "Pure Kanjivaram silk", 68400, [IMG.boutique, IMG.kanjivaram, IMG.gold, IMG.silk], "wedding", "Temple korvai with floral zari", { compareAtPrice: 79200, colors: [{ name: "Scarlet", hex: "#781C2B" }, { name: "Maroon", hex: "#5B101C" }], rating: 4.9, reviewCount: 86, stock: 8, bestSeller: true, trending: true }),
  base("Empress Ruby Bridal", "empress-ruby-bridal", "bridal", "Banarasi silk with zardozi", 114900, [IMG.bridal, IMG.jewels, IMG.boutique, IMG.gold], "wedding", "Heavy zari jaal and emerald accents", { colors: [{ name: "Ruby", hex: "#5B101C" }, { name: "Wine", hex: "#781C2B" }], rating: 5, reviewCount: 41, stock: 4, bestSeller: true, limited: true }),
  base("Lotus Teal Organza", "lotus-teal-organza", "organza", "Handcrafted pure silk organza", 42800, [IMG.editorialTeal, IMG.organza, IMG.silk, IMG.drape], "contemporary", "Scattered lotus medallions", { compareAtPrice: 48600, colors: [{ name: "Teal", hex: "#3D6B6A" }, { name: "Ivory", hex: "#F7F3EB" }], rating: 4.8, reviewCount: 112, stock: 14, bestSeller: true, trending: true, seasonal: true }),
  base("Moonlit Zari Banarasi", "moonlit-zari-banarasi", "banarasi", "Handwoven Banarasi silk", 56200, [IMG.kanjivaram, IMG.silk, IMG.gold, IMG.boutique], "heritage", "Silver-gold kadhua butis", { colors: [{ name: "Ivory", hex: "#F7F3EB" }, { name: "Champagne", hex: "#C5A46D" }], rating: 4.7, reviewCount: 64, stock: 9, bestSeller: true }),
  base("Atelier Ivory Paisley", "atelier-ivory-paisley", "designer", "Tissue silk", 88900, [IMG.festive, IMG.editorialTeal, IMG.silk, IMG.drape], "atelier", "Hand-painted paisley with gold piping", { colors: [{ name: "Ivory", hex: "#F7F3EB" }, { name: "Blush", hex: "#E8DED0" }], rating: 4.9, reviewCount: 29, stock: 5, trending: true, limited: true }),
  base("Saffron Festive Weave", "saffron-festive-weave", "festive", "Tussar silk", 34600, [IMG.banarasi, IMG.festive, IMG.temple, IMG.weave], "festive", "Buta field with contrast pallu", { compareAtPrice: 39900, colors: [{ name: "Saffron", hex: "#C45C26" }, { name: "Wine", hex: "#781C2B" }], rating: 4.6, reviewCount: 151, stock: 18, bestSeller: true, seasonal: true }),
  base("Heritage Meenakari", "heritage-meenakari-kanjivaram", "kanjivaram", "Kanjivaram silk", 73600, [IMG.boutique, IMG.bridal, IMG.weave, IMG.gold], "heritage", "Meenakari peacock border", { colors: [{ name: "Wine", hex: "#781C2B" }, { name: "Forest", hex: "#1F3D2B" }], rating: 4.8, reviewCount: 54, stock: 7 }),
  base("Private Gold Veil", "private-gold-veil", "bridal", "Tissue organza", 96800, [IMG.gold, IMG.bridal, IMG.jewels, IMG.editorialTeal], "atelier", "All-over gold dust jaal", { colors: [{ name: "Champagne", hex: "#C5A46D" }, { name: "Ivory", hex: "#F7F3EB" }], rating: 4.9, reviewCount: 18, stock: 3, limited: true }),
  base("The New Drape — Slate", "new-drape-slate", "designer", "Satin organza", 39400, [IMG.drape, IMG.editorialTeal, IMG.silk, IMG.organza], "contemporary", "Minimal zari line", { colors: [{ name: "Slate", hex: "#3A3330" }, { name: "Ivory", hex: "#F7F3EB" }], rating: 4.5, reviewCount: 73, stock: 12, trending: true }),
  base("Festive Garnet Banarasi", "festive-garnet-banarasi", "festive", "Banarasi silk", 51200, [IMG.bridal, IMG.boutique, IMG.kanjivaram, IMG.jewels], "festive", "Floral jaal with contrast blouse", { compareAtPrice: 57800, colors: [{ name: "Garnet", hex: "#5B101C" }, { name: "Gold", hex: "#C5A46D" }], rating: 4.7, reviewCount: 98, stock: 11, bestSeller: true, seasonal: true, trending: true }),
  base("Temple Border Ivory", "temple-border-ivory", "kanjivaram", "Kanjivaram silk", 61400, [IMG.silk, IMG.boutique, IMG.temple, IMG.weave], "heritage", "Classic temple border", { colors: [{ name: "Ivory", hex: "#F7F3EB" }, { name: "Burgundy", hex: "#5B101C" }], rating: 4.8, reviewCount: 47, stock: 6 }),
  base("Seasonal Rose Organza", "seasonal-rose-organza", "organza", "Silk organza", 45900, [IMG.editorialTeal, IMG.organza, IMG.gold, IMG.festive], "festive", "Rose medallions in gold thread", { colors: [{ name: "Rose", hex: "#C4A090" }, { name: "Teal", hex: "#3D6B6A" }], rating: 4.6, reviewCount: 61, stock: 10, seasonal: true, trending: true }),
];

const categories = [
  { slug: "kanjivaram", title: "Kanjivaram Silk", description: "Temple borders, molten zari, and silks that last generations.", image: IMG.boutique },
  { slug: "banarasi", title: "Banarasi Sarees", description: "Jacquard gardens woven on looms older than the city itself.", image: IMG.kanjivaram },
  { slug: "bridal", title: "Bridal Collection", description: "Trousseau pieces for the hours that become family lore.", image: IMG.bridal },
  { slug: "organza", title: "Organza Sarees", description: "Weightless sheers with hand-placed blooms and quiet gold.", image: IMG.editorialTeal },
  { slug: "designer", title: "Designer Sarees", description: "Atelier drapes for evenings that ask for a second look.", image: IMG.festive },
  { slug: "festive", title: "Festive Collection", description: "Colour, ritual, and light — ready for every celebration.", image: IMG.banarasi },
];

async function run() {
  await mongoose.connect(process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/vasara");

  for (const [email, name, role] of [
    ["admin@vasara.in", "Atelier Director", "admin"],
    ["guest@vasara.in", "Guest Patron", "customer"],
  ]) {
    if (!(await User.exists({ email }))) await User.create({ name, email, password: "vasara123", role });
  }

  for (const category of categories) {
    await Category.updateOne({ slug: category.slug }, { $setOnInsert: category }, { upsert: true });
  }
  for (const product of products) {
    await Product.updateOne({ slug: product.slug }, { $setOnInsert: product }, { upsert: true });
  }

  console.log("VASARA catalogue is ready. Seed accounts: admin@vasara.in / vasara123, guest@vasara.in / vasara123");
  await mongoose.disconnect();
}

run().catch((error) => {
  console.error(error);
  process.exit(1);
});
