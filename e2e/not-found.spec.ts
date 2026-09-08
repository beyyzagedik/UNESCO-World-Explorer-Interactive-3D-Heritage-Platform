import { test, expect } from "@playwright/test";

test.describe("404 Sayfası", () => {
  test("var olmayan URL 404 sayfası göstermeli", async ({ page }) => {
    await page.goto("/country/atlantis");

    await expect(page.getByText("Nothing inscribed here")).toBeVisible();
    await expect(page.getByText("Off the map")).toBeVisible();
  });

  test("tamamen geçersiz bir yolda da 404 göstermeli", async ({ page }) => {
    await page.goto("/this-page-does-not-exist");

    await expect(page.getByText("Nothing inscribed here")).toBeVisible();
  });

  test("'Back to the globe' linki çalışmalı", async ({ page }) => {
    await page.goto("/country/atlantis");

    const link = page.getByRole("link", { name: /Back to the globe/i });
    await expect(link).toBeVisible();
    await link.click();

    await page.waitForURL("/", { timeout: 15_000 });
  });
});
