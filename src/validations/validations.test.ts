import { describe, expect, it } from "vitest";
import { loginSchema, registerSchema } from "./auth";
import { giftCardSchema } from "./store";

describe("storefront validations", () => {
  it("validates login and register schemas", () => {
    expect(
      loginSchema.safeParse({
        email: "it.dannybizman@gmail.com",
        password: "SecurePassword123!",
      }).success,
    ).toBe(true);

    expect(
      registerSchema.safeParse({
        firstName: "Danny",
        lastName: "Bizman",
        email: "it.dannybizman@gmail.com",
        password: "SecurePassword123!",
      }).success,
    ).toBe(true);
  });

  it("validates gift card builder schema", () => {
    expect(
      giftCardSchema.safeParse({
        amount: 50000,
        cardType: "digital",
        recipientName: "Tolu",
        recipientEmail: "tolu@example.com",
        senderName: "Danny",
        senderEmail: "it.dannybizman@gmail.com",
        paymentMethod: "paystack",
      }).success,
    ).toBe(true);
  });
});

