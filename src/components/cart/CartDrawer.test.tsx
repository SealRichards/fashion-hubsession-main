import React from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { CartDrawer } from "./CartDrawer";
import { useCartStore } from "@/store/useCartStore";

vi.mock("@/hooks", () => ({
  useProducts: () => ({ data: [] }),
}));

describe("CartDrawer", () => {
  beforeEach(() => {
    useCartStore.getState().clearCart();
    useCartStore.getState().addItem({
      id: "p1",
      productName: "Omodunni Velvet Purse",
      price: 65000,
      quantity: 1,
      image: "https://example.com/purse.jpg",
    });
  });

  it("renders NOVE dark floating bag drawer with item and checkout CTA", () => {
    render(<CartDrawer />);
    expect(screen.getByText(/Your bag/i)).toBeInTheDocument();
    expect(screen.getByText("Omodunni Velvet Purse")).toBeInTheDocument();
    expect(screen.getByText(/Check out · ₦65,000/i)).toBeInTheDocument();
  });
});

