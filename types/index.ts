export type UserRole = "admin" | "user";

export type ProductCategory = "audio" | "wearables" | "desk" | "bags";

export interface Product {
  id: string;
  slug: string;
  name: string;
  description: string;
  category: ProductCategory;
  price: number;
  compareAtPrice?: number;
  inventory: number;
  imageUrl: string;
  tags: string[];
  featured: boolean;
  createdAt: string;
}

export interface ProductFilters {
  query?: string;
  category?: ProductCategory | "all";
  minPrice?: number;
  maxPrice?: number;
  inStock?: boolean;
  page?: number;
  limit?: number;
}

export interface CartItem {
  productId: string;
  slug: string;
  name: string;
  price: number;
  imageUrl: string;
  quantity: number;
}

export interface Order {
  id: string;
  userId: string;
  items: CartItem[];
  status: "pending" | "paid" | "packed" | "shipped";
  total: number;
  createdAt: string;
}

export interface SessionUser {
  id: string;
  email: string;
  role: UserRole;
  name: string;
}

export interface PaginatedResult<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  hasMore: boolean;
}
