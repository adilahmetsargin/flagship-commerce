import { productFormSchema } from "@/lib/validations/product";

describe("product validation", () => {
  it("accepts valid admin product input", () => {
    const result = productFormSchema.safeParse({
      name: "Test Product",
      slug: "test-product",
      description: "A polished product description for admin creation.",
      category: "desk",
      price: 99,
      inventory: 10,
      imageUrl: "https://images.unsplash.com/photo-1",
      tags: "desk, focus",
      featured: true
    });

    expect(result.success).toBe(true);
  });

  it("rejects invalid slugs", () => {
    const result = productFormSchema.safeParse({
      name: "Test Product",
      slug: "Invalid Slug",
      description: "A polished product description for admin creation.",
      category: "desk",
      price: 99,
      inventory: 10,
      imageUrl: "https://images.unsplash.com/photo-1",
      tags: "",
      featured: false
    });

    expect(result.success).toBe(false);
  });
});
