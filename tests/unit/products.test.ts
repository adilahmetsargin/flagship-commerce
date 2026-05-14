import { getProductBySlug, listProducts } from "@/lib/db/products";

describe("product repository", () => {
  it("filters products by query, category and stock", () => {
    const result = listProducts({
      query: "speaker",
      category: "audio",
      inStock: true
    });

    expect(result.total).toBe(1);
    expect(result.data[0].slug).toBe("luma-speaker");
  });

  it("paginates products", () => {
    const result = listProducts({ page: 1, limit: 2 });

    expect(result.data).toHaveLength(2);
    expect(result.hasMore).toBe(true);
  });

  it("finds product detail by slug", () => {
    expect(getProductBySlug("aurora-headphones")?.name).toBe("Aurora Headphones");
  });

  it("filters by price range and empty results", () => {
    const result = listProducts({ minPrice: 1000, maxPrice: 2000 });

    expect(result.data).toHaveLength(0);
    expect(result.hasMore).toBe(false);
  });
});
