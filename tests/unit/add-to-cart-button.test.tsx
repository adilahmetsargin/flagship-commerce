import { fireEvent, render, screen } from "@testing-library/react";
import { toast } from "sonner";
import { AddToCartButton } from "@/components/products/add-to-cart-button";
import { products } from "@/lib/db/products";
import { useCartStore } from "@/lib/store/cart-store";

describe("AddToCartButton", () => {
  beforeEach(() => {
    useCartStore.getState().clearCart();
    jest.clearAllMocks();
  });

  it("adds an available product to the cart and shows feedback", () => {
    render(<AddToCartButton product={products[0]} />);

    fireEvent.click(screen.getByRole("button", { name: /add to cart/i }));

    expect(useCartStore.getState().items).toHaveLength(1);
    expect(useCartStore.getState().items[0].productId).toBe(products[0].id);
    expect(toast.success).toHaveBeenCalledWith("Aurora Headphones added to cart");
  });

  it("disables the action for out of stock products", () => {
    const outOfStockProduct = products.find((product) => product.inventory === 0);

    render(<AddToCartButton product={outOfStockProduct ?? products[0]} />);

    expect(screen.getByRole("button", { name: /out of stock/i })).toBeDisabled();
  });
});
