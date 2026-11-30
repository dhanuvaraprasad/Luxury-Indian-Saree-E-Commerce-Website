export type Occasion =
  | "wedding"
  | "heritage"
  | "festive"
  | "contemporary"
  | "atelier";

export type CollectionSlug = string;

export interface ProductColor {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  fabric: string;
  description: string;
  story: string;
  category: CollectionSlug;
  price: number;
  compareAtPrice?: number;
  images: string[];
  colors: ProductColor[];
  sizes: string[];
  rating: number;
  reviewCount: number;
  stock: number;
  bestSeller?: boolean;
  trending?: boolean;
  seasonal?: boolean;
  limited?: boolean;
  occasion: Occasion;
  weave: string;
}

export interface Collection {
  slug: CollectionSlug;
  title: string;
  description: string;
  image: string;
}

export const IMG = {
  boutique: "/images/boutique.jpg",
  editorialTeal: "/images/editorial-teal.jpg",
  bridal: "/images/bridal-portrait.jpg",
  kanjivaram:
    "https://images.unsplash.com/photo-1610030469668-8e9f64185774?auto=format&fit=crop&w=1400&q=80",
  banarasi:
    "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=1400&q=80",
  organza:
    "https://images.unsplash.com/photo-1597983073493-88cd35cf93b0?auto=format&fit=crop&w=1400&q=80",
  festive:
    "https://images.unsplash.com/photo-1609137144813-7d9921338f24?auto=format&fit=crop&w=1400&q=80",
  weave:
    "https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=1400&q=80",
  artisan:
    "https://images.unsplash.com/photo-1604176424472-17cd740f74ea?auto=format&fit=crop&w=1400&q=80",
  gold:
    "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1400&q=80",
  silk:
    "https://images.unsplash.com/photo-1558171813-4c088753af8f?auto=format&fit=crop&w=1400&q=80",
  temple:
    "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1400&q=80",
  jewels:
    "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=1400&q=80",
  drape:
    "https://images.unsplash.com/photo-1583391733981-58b2d6e5d4b2?auto=format&fit=crop&w=1400&q=80",
};

export const collections: Collection[] = [
  {
    slug: "kanjivaram",
    title: "Kanjivaram Silk",
    description: "Temple borders, molten zari, and silks that last generations.",
    image: IMG.boutique,
  },
  {
    slug: "banarasi",
    title: "Banarasi Sarees",
    description: "Jacquard gardens woven on looms older than the city itself.",
    image: IMG.kanjivaram,
  },
  {
    slug: "bridal",
    title: "Bridal Collection",
    description: "Trousseau pieces for the hours that become family lore.",
    image: IMG.bridal,
  },
  {
    slug: "organza",
    title: "Organza Sarees",
    description: "Weightless sheers with hand-placed blooms and quiet gold.",
    image: IMG.editorialTeal,
  },
  {
    slug: "designer",
    title: "Designer Sarees",
    description: "Atelier drapes for evenings that ask for a second look.",
    image: IMG.festive,
  },
  {
    slug: "festive",
    title: "Festive Collection",
    description: "Colour, ritual, and light — ready for every celebration.",
    image: IMG.banarasi,
  },
];

export const products: Product[] = [
  {
    id: "vs-001",
    slug: "ragini-scarlet-kanjivaram",
    name: "Ragini Scarlet Kanjivaram",
    fabric: "Pure Kanjivaram silk",
    weave: "Temple korvai with floral zari",
    description:
      "A ceremonial scarlet silk with a broad gold pallu, temple motifs, and a hand-finished tassel edge.",
    story:
      "Woven in Kanchipuram on a pit loom, Ragini carries a korvai border that joins body and pallu in a single, unrepeatable seam.",
    category: "kanjivaram",
    price: 68400,
    compareAtPrice: 79200,
    images: [IMG.boutique, IMG.kanjivaram, IMG.gold, IMG.silk],
    colors: [
      { name: "Scarlet", hex: "#781C2B" },
      { name: "Maroon", hex: "#5B101C" },
    ],
    sizes: ["S", "M", "L", "XL"],
    rating: 4.9,
    reviewCount: 86,
    stock: 8,
    bestSeller: true,
    trending: true,
    occasion: "wedding",
  },
  {
    id: "vs-002",
    slug: "empress-ruby-bridal",
    name: "Empress Ruby Bridal",
    fabric: "Banarasi silk with zardozi",
    weave: "Heavy zari jaal and emerald accents",
    description:
      "A bridal drape in deep ruby silk, dense gold jaal, and a veil-like pallu edged in antique zari.",
    story:
      "Created for the hour of pheras — the embroidery is placed so jewellery sits against gold rather than against the body.",
    category: "bridal",
    price: 114900,
    images: [IMG.bridal, IMG.jewels, IMG.boutique, IMG.gold],
    colors: [
      { name: "Ruby", hex: "#5B101C" },
      { name: "Wine", hex: "#781C2B" },
    ],
    sizes: ["S", "M", "L", "XL"],
    rating: 5,
    reviewCount: 41,
    stock: 4,
    bestSeller: true,
    limited: true,
    occasion: "wedding",
  },
  {
    id: "vs-003",
    slug: "lotus-teal-organza",
    name: "Lotus Teal Organza",
    fabric: "Handcrafted pure silk organza",
    weave: "Scattered lotus medallions",
    description:
      "A teal organza with hand-placed lotus circles and a champagne blouse pairing.",
    story:
      "Cut from a Queen's Collection study: light enough for summer weddings, formal enough for a portrait.",
    category: "organza",
    price: 42800,
    compareAtPrice: 48600,
    images: [IMG.editorialTeal, IMG.organza, IMG.silk, IMG.drape],
    colors: [
      { name: "Teal", hex: "#3D6B6A" },
      { name: "Ivory", hex: "#F7F3EB" },
    ],
    sizes: ["S", "M", "L", "XL"],
    rating: 4.8,
    reviewCount: 112,
    stock: 14,
    bestSeller: true,
    trending: true,
    seasonal: true,
    occasion: "contemporary",
  },
  {
    id: "vs-004",
    slug: "moonlit-zari-banarasi",
    name: "Moonlit Zari Banarasi",
    fabric: "Handwoven Banarasi silk",
    weave: "Silver-gold kadhua butis",
    description:
      "Ivory silk washed with moonlight zari, paisleys drifting across a barely-there ground.",
    story:
      "A quieter Banarasi — made for receptions where the room should notice the weave before the colour.",
    category: "banarasi",
    price: 56200,
    images: [IMG.kanjivaram, IMG.silk, IMG.gold, IMG.boutique],
    colors: [
      { name: "Ivory", hex: "#F7F3EB" },
      { name: "Champagne", hex: "#C5A46D" },
    ],
    sizes: ["S", "M", "L", "XL"],
    rating: 4.7,
    reviewCount: 64,
    stock: 9,
    bestSeller: true,
    occasion: "heritage",
  },
  {
    id: "vs-005",
    slug: "atelier-ivory-paisley",
    name: "Atelier Ivory Paisley",
    fabric: "Tissue silk",
    weave: "Hand-painted paisley with gold piping",
    description:
      "A translucent ivory tissue with blush paisleys and a slender gold selvage.",
    story:
      "Designed in the private atelier — each paisley is placed by hand so the pallu falls like a painting.",
    category: "designer",
    price: 88900,
    images: [IMG.festive, IMG.editorialTeal, IMG.silk, IMG.drape],
    colors: [
      { name: "Ivory", hex: "#F7F3EB" },
      { name: "Blush", hex: "#E8DED0" },
    ],
    sizes: ["S", "M", "L", "XL"],
    rating: 4.9,
    reviewCount: 29,
    stock: 5,
    trending: true,
    limited: true,
    occasion: "atelier",
  },
  {
    id: "vs-006",
    slug: "saffron-festive-weave",
    name: "Saffron Festive Weave",
    fabric: "Tussar silk",
    weave: "Buta field with contrast pallu",
    description:
      "Warm saffron tussar with a dense buta field and a contrasting wine pallu.",
    story:
      "Made for Navratri evenings and winter weddings — a colour that photographs like firelight.",
    category: "festive",
    price: 34600,
    compareAtPrice: 39900,
    images: [IMG.banarasi, IMG.festive, IMG.temple, IMG.weave],
    colors: [
      { name: "Saffron", hex: "#C45C26" },
      { name: "Wine", hex: "#781C2B" },
    ],
    sizes: ["S", "M", "L", "XL"],
    rating: 4.6,
    reviewCount: 151,
    stock: 18,
    bestSeller: true,
    seasonal: true,
    occasion: "festive",
  },
  {
    id: "vs-007",
    slug: "heritage-meenakari-kanjivaram",
    name: "Heritage Meenakari",
    fabric: "Kanjivaram silk",
    weave: "Meenakari peacock border",
    description:
      "Deep wine silk with a peacock meenakari border and a gold tissue pallu.",
    story:
      "The peacocks are woven, not printed — each colour change is a separate shuttle.",
    category: "kanjivaram",
    price: 73600,
    images: [IMG.boutique, IMG.bridal, IMG.weave, IMG.gold],
    colors: [
      { name: "Wine", hex: "#781C2B" },
      { name: "Forest", hex: "#1F3D2B" },
    ],
    sizes: ["S", "M", "L", "XL"],
    rating: 4.8,
    reviewCount: 54,
    stock: 7,
    occasion: "heritage",
  },
  {
    id: "vs-008",
    slug: "private-gold-veil",
    name: "Private Gold Veil",
    fabric: "Tissue organza",
    weave: "All-over gold dust jaal",
    description:
      "A near-transparent gold veil saree, meant to be worn over a jewelled blouse.",
    story:
      "Commissioned as a reception layer — the jaal catches candlelight without competing with heirloom jewellery.",
    category: "bridal",
    price: 96800,
    images: [IMG.gold, IMG.bridal, IMG.jewels, IMG.editorialTeal],
    colors: [
      { name: "Champagne", hex: "#C5A46D" },
      { name: "Ivory", hex: "#F7F3EB" },
    ],
    sizes: ["S", "M", "L", "XL"],
    rating: 4.9,
    reviewCount: 18,
    stock: 3,
    limited: true,
    occasion: "atelier",
  },
  {
    id: "vs-009",
    slug: "new-drape-slate",
    name: "The New Drape — Slate",
    fabric: "Satin organza",
    weave: "Minimal zari line",
    description:
      "A contemporary slate drape with a single champagne line and a sculptural pallu.",
    story:
      "For women who want the ritual of a saree without the weight of ceremony.",
    category: "designer",
    price: 39400,
    images: [IMG.drape, IMG.editorialTeal, IMG.silk, IMG.organza],
    colors: [
      { name: "Slate", hex: "#3A3330" },
      { name: "Ivory", hex: "#F7F3EB" },
    ],
    sizes: ["S", "M", "L", "XL"],
    rating: 4.5,
    reviewCount: 73,
    stock: 12,
    trending: true,
    occasion: "contemporary",
  },
  {
    id: "vs-010",
    slug: "festive-garnet-banarasi",
    name: "Festive Garnet Banarasi",
    fabric: "Banarasi silk",
    weave: "Floral jaal with contrast blouse",
    description:
      "Garnet ground, gold floral jaal, and a blouse that continues the border motif.",
    story:
      "A festive staple from the winter atelier — rich enough for a sangeet, light enough to dance in.",
    category: "festive",
    price: 51200,
    compareAtPrice: 57800,
    images: [IMG.bridal, IMG.boutique, IMG.kanjivaram, IMG.jewels],
    colors: [
      { name: "Garnet", hex: "#5B101C" },
      { name: "Gold", hex: "#C5A46D" },
    ],
    sizes: ["S", "M", "L", "XL"],
    rating: 4.7,
    reviewCount: 98,
    stock: 11,
    bestSeller: true,
    seasonal: true,
    trending: true,
    occasion: "festive",
  },
  {
    id: "vs-011",
    slug: "temple-border-ivory",
    name: "Temple Border Ivory",
    fabric: "Kanjivaram silk",
    weave: "Classic temple border",
    description:
      "Ivory body, burgundy temple border, and a pallu that reads like architecture.",
    story:
      "A South Indian classic restaged for modern portraits — the contrast is the entire story.",
    category: "kanjivaram",
    price: 61400,
    images: [IMG.silk, IMG.boutique, IMG.temple, IMG.weave],
    colors: [
      { name: "Ivory", hex: "#F7F3EB" },
      { name: "Burgundy", hex: "#5B101C" },
    ],
    sizes: ["S", "M", "L", "XL"],
    rating: 4.8,
    reviewCount: 47,
    stock: 6,
    occasion: "heritage",
  },
  {
    id: "vs-012",
    slug: "seasonal-rose-organza",
    name: "Seasonal Rose Organza",
    fabric: "Silk organza",
    weave: "Rose medallions in gold thread",
    description:
      "A blush-rose organza with circular gold medallions and a champagne blouse.",
    story:
      "Released for the spring wedding calendar — limited looms, numbered pallus.",
    category: "organza",
    price: 45900,
    images: [IMG.editorialTeal, IMG.organza, IMG.gold, IMG.festive],
    colors: [
      { name: "Rose", hex: "#C4A090" },
      { name: "Teal", hex: "#3D6B6A" },
    ],
    sizes: ["S", "M", "L", "XL"],
    rating: 4.6,
    reviewCount: 61,
    stock: 10,
    seasonal: true,
    trending: true,
    occasion: "festive",
  },
];

export const occasions = [
  {
    slug: "wedding" as const,
    title: "Wedding Edit",
    copy: "Scarlet, ruby, and gold for the days that become lineage.",
    image: IMG.bridal,
  },
  {
    slug: "heritage" as const,
    title: "Heritage Weaves",
    copy: "Looms, korvai, and kadhua — craft that refuses shortcuts.",
    image: IMG.weave,
  },
  {
    slug: "festive" as const,
    title: "Festive Radiance",
    copy: "Colour as ritual. Silk as celebration.",
    image: IMG.festive,
  },
  {
    slug: "contemporary" as const,
    title: "The New Drape",
    copy: "Lighter grounds, quieter gold, a modern silhouette.",
    image: IMG.editorialTeal,
  },
  {
    slug: "atelier" as const,
    title: "Private Atelier",
    copy: "Pieces made in small numbers, for rooms that notice.",
    image: IMG.gold,
  },
];

export const instagram = [
  IMG.boutique,
  IMG.editorialTeal,
  IMG.bridal,
  IMG.kanjivaram,
  IMG.gold,
  IMG.festive,
];

export const formatINR = (value: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);

export const getProduct = (slug: string) =>
  products.find((p) => p.slug === slug);

export const getByCategory = (slug: string) =>
  products.filter((p) => p.category === slug);

export const getByOccasion = (slug: string) =>
  products.filter((p) => p.occasion === slug);
