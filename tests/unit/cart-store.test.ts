import { act } from "@testing-library/react";
import { useCartStore } from "@/lib/store/cart-store";
import { products } from "@/lib/db/products";

describe("cart store", () => {
  beforeEach(() => {
    useCartStore.getState().clearCart();
  });

  it("adds items and calculates subtotal", () => {
    act(() => useCartStore.getState().addItem(products[0], 2));

    expect(useCartStore.getState().totalItems()).toBe(2);
    expect(useCartStore.getState().subtotal()).toBe(products[0].price * 2);
  });

  it("updates quantity and removes empty items", () => {
    act(() => useCartStore.getState().addItem(products[0]));
    act(() => useCartStore.getState().updateQuantity(products[0].id, 0));

    expect(useCartStore.getState().items).toHaveLength(0);
  });

  it("merges duplicate items and caps quantity by inventory", () => {
    act(() => useCartStore.getState().addItem(products[0], 20));
    act(() => useCartStore.getState().addItem(products[0], 20));

    expect(useCartStore.getState().items).toHaveLength(1);
    expect(useCartStore.getState().items[0].quantity).toBe(products[0].inventory);
  });
});
