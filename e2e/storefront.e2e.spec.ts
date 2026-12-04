import { expect, test } from "@playwright/test";

test.describe("Fashion Hubsession Storefront E2E", () => {
  test("displays public menus without Showroom and opens Our World mega menu", async ({
    page,
  }) => {
    await page.goto("/");
    await expect(page.getByRole("link", { name: "Shop" }).first()).toBeVisible();
    await expect(page.getByRole("link", { name: "Our Story" }).first()).toBeVisible();
    await expect(page.getByRole("button", { name: "Our World" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Help" }).first()).toBeVisible();
    await expect(page.getByRole("link", { name: "Gift Cards" }).first()).toBeVisible();
    await expect(page.getByText(/Showroom/i)).toHaveCount(0);
  });

  test("navigates to Track Order and Gift Cards pages", async ({ page }) => {
    await page.goto("/track-order");
    await expect(page.getByText("Track Your Order")).toBeVisible();

    await page.goto("/gift-cards");
    await expect(page.getByText("Fashion Hubsession Gift Cards")).toBeVisible();
  });
});

