import { describe, expect, it } from "vitest";
import { formatCurrency, formatDate, formatShortId } from "./formatters";

describe("storefront formatters", () => {
  it("formats NGN and USD currency", () => {
    expect(formatCurrency(85000)).toBe("₦85,000");
    expect(formatCurrency(150, "USD")).toBe("$150");
  });

  it("formats short IDs and dates", () => {
    expect(formatShortId("65f1a2b3c4d5e6f7a8b9c0d1")).toBe("#A8B9C0D1");
    expect(formatDate(null)).toBe("—");
    expect(formatDate("2026-12-03T12:00:00Z")).toContain("2026");
  });
});

