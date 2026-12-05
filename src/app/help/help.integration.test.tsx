import React from "react";
import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import HelpPage from "./page";

vi.mock("@/hooks", () => ({
  useFaqs: () => ({
    data: [
      {
        _id: "f1",
        question: "How long does Lagos delivery take?",
        answer: "1-2 business days",
      },
    ],
  }),
  useTrackOrder: () => ({ data: undefined, isLoading: false, isError: false }),
  useLoggedInUser: () => ({ data: null }),
  useSubscribeNewsletter: () => ({ mutateAsync: vi.fn(), isPending: false }),
  useProducts: () => ({ data: [] }),
}));

describe("HelpPage Integration", () => {
  it("renders NOVE Help folder tabs, Track Order tab, and reusable Common questions FAQ section", async () => {
    render(<HelpPage />);
    expect(screen.getByText(/Shipping, exchanges/i)).toBeInTheDocument();
    expect(screen.getByText("Common questions")).toBeInTheDocument();
    expect(screen.getByText("Which collection should I choose?")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /Track Order/i }));
    await waitFor(() => {
      expect(screen.getByText(/Track by Order ID/i)).toBeInTheDocument();
    });
  });
});
