import { expect, test } from "@playwright/test";

test("home page loads and opens bag drawer within 1500ms", async ({ page }) => {
  const start = Date.now();
  await page.goto("/");
  await page.getByRole("button", { name: "Open bag" }).click();
  await expect(page.getByText(/Your bag/i)).toBeVisible();
  expect(Date.now() - start).toBeLessThan(1500);
});

