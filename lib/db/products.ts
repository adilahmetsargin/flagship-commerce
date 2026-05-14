import type { PaginatedResult, Product, ProductFilters } from "@/types";

export const products: Product[] = [
  {
    id: "prd_aurora_headphones",
    slug: "aurora-headphones",
    name: "Aurora Headphones",
    description: "Adaptive noise cancelling headphones tuned for focused work and high fidelity listening.",
    category: "audio",
    price: 329,
    compareAtPrice: 399,
    inventory: 24,
    imageUrl: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1200&q=80",
    tags: ["wireless", "anc", "premium"],
    featured: true,
    createdAt: "2026-01-15T10:00:00.000Z"
  },
  {
    id: "prd_nova_watch",
    slug: "nova-watch",
    name: "Nova Watch",
    description: "A ceramic smartwatch with recovery metrics, cellular support and a week-long battery.",
    category: "wearables",
    price: 449,
    inventory: 12,
    imageUrl: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1200&q=80",
    tags: ["health", "cellular", "ceramic"],
    featured: true,
    createdAt: "2026-02-01T10:00:00.000Z"
  },
  {
    id: "prd_studio_dock",
    slug: "studio-dock",
    name: "Studio Dock",
    description: "Thunderbolt desk dock with fast charging, dual display output and a machined aluminum body.",
    category: "desk",
    price: 219,
    inventory: 36,
    imageUrl: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80",
    tags: ["workspace", "thunderbolt", "aluminum"],
    featured: false,
    createdAt: "2026-02-14T10:00:00.000Z"
  },
  {
    id: "prd_axis_pack",
    slug: "axis-pack",
    name: "Axis Pack",
    description: "Weather resistant commuter backpack with laptop protection and modular internal storage.",
    category: "bags",
    price: 179,
    inventory: 0,
    imageUrl: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=1200&q=80",
    tags: ["travel", "waterproof", "modular"],
    featured: false,
    createdAt: "2026-03-02T10:00:00.000Z"
  },
  {
    id: "prd_luma_speaker",
    slug: "luma-speaker",
    name: "Luma Speaker",
    description: "Compact spatial speaker with room sensing calibration and a warm woven finish.",
    category: "audio",
    price: 249,
    inventory: 18,
    imageUrl: "https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=1200&q=80",
    tags: ["spatial", "home", "wireless"],
    featured: true,
    createdAt: "2026-03-20T10:00:00.000Z"
  },
  {
    id: "prd_arc_lamp",
    slug: "arc-lamp",
    name: "Arc Lamp",
    description: "Task lamp with precise dimming, sunrise mode and a low profile counterbalanced arm.",
    category: "desk",
    price: 139,
    inventory: 42,
    imageUrl: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=1200&q=80",
    tags: ["lighting", "desk", "focus"],
    featured: false,
    createdAt: "2026-04-05T10:00:00.000Z"
  }
];

export function listProducts(filters: ProductFilters = {}): PaginatedResult<Product> {
  const page = filters.page ?? 1;
  const limit = filters.limit ?? 6;
  const query = filters.query?.trim().toLowerCase();

  const filtered = products.filter((product) => {
    const matchesQuery =
      !query ||
      product.name.toLowerCase().includes(query) ||
      product.description.toLowerCase().includes(query) ||
      product.tags.some((tag) => tag.includes(query));
    const matchesCategory = !filters.category || filters.category === "all" || product.category === filters.category;
    const matchesMin = filters.minPrice === undefined || product.price >= filters.minPrice;
    const matchesMax = filters.maxPrice === undefined || product.price <= filters.maxPrice;
    const matchesStock = !filters.inStock || product.inventory > 0;

    return matchesQuery && matchesCategory && matchesMin && matchesMax && matchesStock;
  });

  const start = (page - 1) * limit;
  const data = filtered.slice(start, start + limit);

  return {
    data,
    total: filtered.length,
    page,
    limit,
    hasMore: start + limit < filtered.length
  };
}

export function getProductBySlug(slug: string) {
  return products.find((product) => product.slug === slug);
}
