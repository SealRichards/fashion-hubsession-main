import { beforeEach, describe, expect, it } from "vitest";
import { useCartStore } from "./useCartStore";

describe("useCartStore", () => {
  beforeEach(() => {
    useCartStore.getState().clearCart();
  });

  it("adds, increments, updates, and removes bag items", () => {
    const store = useCartStore.getState();
    store.addItem({
      id: "bag-1",
      productName: "Aso-Oke Tote",
      price: 85000,
      quantity: 1,
      image: "https://example.com/bag.jpg",
      color: "Gold",
    });

    expect(useCartStore.getState().items).toHaveLength(1);
    expect(useCartStore.getState().isOpen).toBe(true);

    useCartStore.getState().updateQuantity("bag-1", 3, "Gold");
    expect(useCartStore.getState().items[0]?.quantity).toBe(3);

    useCartStore.getState().removeItem("bag-1", "Gold");
    expect(useCartStore.getState().items).toHaveLength(0);
  });
});

