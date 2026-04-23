import { useMemo, useState } from "react";
import type { Product, ProductCategory, ProductFilters } from "../types";

// Static product catalog — will be replaced by backend actor calls once bindgen is complete
export const PRODUCTS: Product[] = [
  {
    id: "p1",
    name: "The AURA Modular Sofa",
    category: "Sectionals",
    price: 145000,
    originalPrice: 178000,
    description:
      "A statement piece crafted for the modern Indian living room. The AURA Modular Sofa combines deep indigo upholstery with precision-cut high-density foam for unparalleled comfort and style.",
    images: [
      "/assets/images/sofa-aura-1.jpg",
      "/assets/images/sofa-aura-2.jpg",
    ],
    dimensions: { length: 335, width: 170, height: 85 },
    material: "Premium Velvet",
    colors: ["Midnight Indigo", "Forest Green", "Warm Ivory"],
    inStock: true,
    stockCount: 8,
    rating: 4.8,
    reviewCount: 124,
    tags: ["bestseller", "modular", "velvet"],
    featured: true,
    sku: "NL-AURA-SEC-001",
  },
  {
    id: "p2",
    name: "VALOR Leather Sofa",
    category: "Sofas",
    price: 188000,
    originalPrice: 220000,
    description:
      "Full-grain Italian leather meets Indian craftsmanship. The VALOR is built with a solid sheesham wood frame and hand-stitched leather for a heritage feel with modern proportions.",
    images: [
      "/assets/images/sofa-valor-1.jpg",
      "/assets/images/sofa-valor-2.jpg",
    ],
    dimensions: { length: 230, width: 92, height: 82 },
    material: "Full-Grain Italian Leather",
    colors: ["Cognac Brown", "Jet Black", "Saddle Tan"],
    inStock: true,
    stockCount: 5,
    rating: 4.9,
    reviewCount: 87,
    tags: ["leather", "luxury", "premium"],
    featured: true,
    sku: "NL-VALOR-SOF-002",
  },
  {
    id: "p3",
    name: "ZIRA Accent Chair",
    category: "Accent Chairs",
    price: 52000,
    originalPrice: 64000,
    description:
      "The ZIRA Accent Chair is a sculptural seat that doubles as art. Its curved silhouette and solid teak legs bring warmth and character to any corner of your home.",
    images: [
      "/assets/images/chair-zira-1.jpg",
      "/assets/images/chair-zira-2.jpg",
    ],
    dimensions: { length: 75, width: 80, height: 88 },
    material: "Boucle Fabric",
    colors: ["Cream White", "Dusty Rose", "Sage Green"],
    inStock: true,
    stockCount: 15,
    rating: 4.7,
    reviewCount: 63,
    tags: ["accent", "boucle", "compact"],
    featured: false,
    sku: "NL-ZIRA-ACC-003",
  },
  {
    id: "p4",
    name: "NOVA Velvet Sofa",
    category: "Sofas",
    price: 169000,
    originalPrice: 195000,
    description:
      "Channelling the grandeur of mid-century design, the NOVA Velvet Sofa features deep button tufting and solid brass feet. A conversation starter in every room.",
    images: [
      "/assets/images/sofa-nova-1.jpg",
      "/assets/images/sofa-nova-2.jpg",
    ],
    dimensions: { length: 229, width: 92, height: 85 },
    material: "Crushed Velvet",
    colors: ["Royal Blue", "Emerald Green", "Dusty Mauve"],
    inStock: true,
    stockCount: 6,
    rating: 4.6,
    reviewCount: 95,
    tags: ["velvet", "tufted", "mid-century"],
    featured: true,
    sku: "NL-NOVA-SOF-004",
  },
  {
    id: "p5",
    name: "SERENE Sectional",
    category: "Sectionals",
    price: 225000,
    originalPrice: 275000,
    description:
      "The Serene Indigo Sectional redefines family living. With its L-shape configuration and modular add-on capability, it grows with your family and your home.",
    images: [
      "/assets/images/sofa-serene-1.jpg",
      "/assets/images/sofa-serene-2.jpg",
    ],
    dimensions: { length: 310, width: 210, height: 80 },
    material: "Performance Fabric",
    colors: ["Serene Indigo", "Stone Grey", "Warm Beige"],
    inStock: true,
    stockCount: 4,
    rating: 4.9,
    reviewCount: 156,
    tags: ["sectional", "family", "modular", "bestseller"],
    featured: true,
    sku: "NL-SRNE-SEC-005",
  },
  {
    id: "p6",
    name: "DRIFT Ottoman",
    category: "Ottomans",
    price: 28000,
    originalPrice: 35000,
    description:
      "The DRIFT Ottoman is a versatile companion — use it as a footrest, extra seating, or a coffee table with a tray. Upholstered in durable fabric with a solid mango wood base.",
    images: ["/assets/images/ottoman-drift-1.jpg"],
    dimensions: { length: 100, width: 60, height: 40 },
    material: "Textured Linen",
    colors: ["Natural Linen", "Mustard Yellow", "Terracotta"],
    inStock: true,
    stockCount: 22,
    rating: 4.5,
    reviewCount: 44,
    tags: ["ottoman", "versatile", "compact"],
    featured: false,
    sku: "NL-DRFT-OTT-006",
  },
  {
    id: "p7",
    name: "HAVEN Recliner",
    category: "Recliners",
    price: 95000,
    originalPrice: 115000,
    description:
      "The HAVEN Recliner combines luxury and functionality. With whisper-quiet reclining mechanism, built-in cup holder, and premium leatherette upholstery, it is your personal sanctuary.",
    images: ["/assets/images/recliner-haven-1.jpg"],
    dimensions: { length: 100, width: 92, height: 105 },
    material: "Premium Leatherette",
    colors: ["Chocolate Brown", "Black"],
    inStock: true,
    stockCount: 10,
    rating: 4.7,
    reviewCount: 78,
    tags: ["recliner", "luxury", "functional"],
    featured: false,
    sku: "NL-HVNN-RCL-007",
  },
  {
    id: "p8",
    name: "LUMA Sofa Bed",
    category: "Sofa Beds",
    price: 78000,
    originalPrice: 92000,
    description:
      "Perfect for the urban Indian home, the LUMA Sofa Bed converts from a stylish 3-seater to a comfortable queen bed in seconds. Includes a built-in storage compartment.",
    images: ["/assets/images/sofabed-luma-1.jpg"],
    dimensions: { length: 215, width: 95, height: 88 },
    material: "Microfiber",
    colors: ["Slate Grey", "Navy Blue", "Blush Pink"],
    inStock: true,
    stockCount: 7,
    rating: 4.4,
    reviewCount: 52,
    tags: ["sofa-bed", "storage", "space-saving"],
    featured: false,
    sku: "NL-LUMA-SBD-008",
  },
];

export function useProducts(filters?: ProductFilters) {
  const [localFilters, setFilters] = useState<ProductFilters>(filters ?? {});

  const filtered = useMemo(() => {
    let result = [...PRODUCTS];

    if (localFilters.category) {
      result = result.filter((p) => p.category === localFilters.category);
    }
    if (localFilters.search) {
      const q = localFilters.search.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.tags.some((t) => t.includes(q)),
      );
    }
    if (localFilters.minPrice !== undefined) {
      result = result.filter((p) => p.price >= (localFilters.minPrice ?? 0));
    }
    if (localFilters.maxPrice !== undefined) {
      result = result.filter(
        (p) => p.price <= (localFilters.maxPrice ?? Number.POSITIVE_INFINITY),
      );
    }
    if (localFilters.inStock) {
      result = result.filter((p) => p.inStock);
    }

    switch (localFilters.sortBy) {
      case "price_asc":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price_desc":
        result.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        result.sort((a, b) => b.rating - a.rating);
        break;
      default:
        // Default: featured first, then by review count
        result.sort((a, b) => {
          if (a.featured && !b.featured) return -1;
          if (!a.featured && b.featured) return 1;
          return b.reviewCount - a.reviewCount;
        });
    }

    return result;
  }, [localFilters]);

  const featuredProducts = PRODUCTS.filter((p) => p.featured);

  const getProduct = (id: string) => PRODUCTS.find((p) => p.id === id);

  const categories: ProductCategory[] = [
    "Sectionals",
    "Sofas",
    "Accent Chairs",
    "Ottomans",
    "Recliners",
    "Sofa Beds",
  ];

  return {
    products: filtered,
    featuredProducts,
    allProducts: PRODUCTS,
    isLoading: false,
    error: null,
    filters: localFilters,
    setFilters,
    getProduct,
    categories,
  };
}
