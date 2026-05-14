"use client";

import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { ProductCard } from "@/components/products/product-card";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { useDebounce } from "@/hooks/use-debounce";
import { listProducts } from "@/lib/db/products";
import type { ProductCategory } from "@/types";

const categories: Array<ProductCategory | "all"> = ["all", "audio", "wearables", "desk", "bags"];

export function ProductGrid() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<ProductCategory | "all">("all");
  const [inStock, setInStock] = useState(false);
  const [page, setPage] = useState(1);
  const debouncedQuery = useDebounce(query);

  const filters = useMemo(
    () => ({ query: debouncedQuery, category, inStock, page, limit: 6 }),
    [debouncedQuery, category, inStock, page]
  );

  const { data } = useQuery({
    queryKey: ["products", filters],
    queryFn: () => listProducts(filters),
    initialData: listProducts(filters)
  });

  return (
    <section className="container py-10">
      <div className="mb-8 grid gap-3 md:grid-cols-[1fr_180px_140px]">
        <Input
          aria-label="Search products"
          placeholder="Search premium products..."
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setPage(1);
          }}
        />
        <Select
          aria-label="Filter by category"
          value={category}
          onChange={(event) => {
            setCategory(event.target.value as ProductCategory | "all");
            setPage(1);
          }}
        >
          {categories.map((item) => (
            <option key={item} value={item}>
              {item === "all" ? "All categories" : item}
            </option>
          ))}
        </Select>
        <Button variant={inStock ? "default" : "outline"} onClick={() => setInStock((value) => !value)}>
          In stock
        </Button>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {data.data.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      <div className="mt-8 flex items-center justify-between text-sm text-muted-foreground">
        <span>
          Showing {data.data.length} of {data.total} products
        </span>
        <div className="flex gap-2">
          <Button variant="outline" disabled={page === 1} onClick={() => setPage((value) => value - 1)}>
            Previous
          </Button>
          <Button variant="outline" disabled={!data.hasMore} onClick={() => setPage((value) => value + 1)}>
            Next
          </Button>
        </div>
      </div>
    </section>
  );
}
