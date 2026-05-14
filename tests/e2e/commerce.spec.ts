import { test, expect } from "@playwright/test";

test("customer can add a product and simulate checkout", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: /add to cart/i }).first().click();
  await page.getByRole("link", { name: /cart/i }).click();
  await expect(page.getByRole("heading", { name: "Cart" })).toBeVisible();
  await page.getByRole("button", { name: /simulate payment/i }).click();
  await expect(page.getByText(/payment simulated successfully/i)).toBeVisible();
});

test("admin can see product operations", async ({ page }) => {
  await page.goto("/admin");
  await expect(page.getByRole("heading", { name: "Admin Dashboard" })).toBeVisible();
  await page.getByRole("link", { name: /manage products/i }).click();
  await expect(page.getByRole("heading", { name: "Products" })).toBeVisible();
});
