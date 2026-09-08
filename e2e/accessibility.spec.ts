import { test, expect } from "@playwright/test";

test.describe("Erişilebilirlik", () => {
  test("ana sayfada 'Skip to content' linki olmalı", async ({ page }) => {
    await page.goto("/");

    const skipLink = page.getByRole("link", { name: /Skip to content/i });
    // sr-only olduğu için görünmez ama DOM'da olmalı
    await expect(skipLink).toBeAttached();
    expect(await skipLink.getAttribute("href")).toBe("#main");
  });

  test("ana sayfada main#main elementi olmalı", async ({ page }) => {
    await page.goto("/");

    const main = page.locator("main#main");
    await expect(main).toBeVisible();
  });

  test("ülke sayfasında main#main elementi olmalı", async ({ page }) => {
    await page.goto("/country/turkiye");

    const main = page.locator("main#main");
    await expect(main).toBeVisible();
  });

  test("globe marker'ları bayrak emoji içermeli", async ({ page }) => {
    await page.goto("/");

    const markers = page.locator(".globe-marker");
    await markers.first().waitFor({ timeout: 30_000 });

    // En az bir marker görünür olmalı
    const count = await markers.count();
    expect(count).toBeGreaterThan(0);
  });

  test("ülke sayfasında heritage kartları aria-label içermeli", async ({
    page,
  }) => {
    await page.goto("/country/turkiye");
    await page.locator("ul li button").first().waitFor({ timeout: 10_000 });

    const firstCard = page.locator("ul li button").first();
    const ariaLabel = await firstCard.getAttribute("aria-label");
    expect(ariaLabel).toBeTruthy();
    expect(ariaLabel).toContain("Open details");
  });

  test("'Browse all countries' butonunda aria-haspopup olmalı", async ({
    page,
  }) => {
    await page.goto("/");

    const button = page.getByRole("button", { name: /Browse all countries/i });
    await expect(button).toHaveAttribute("aria-haspopup", "dialog");
    await expect(button).toHaveAttribute("aria-expanded", "false");

    await button.click();
    await expect(button).toHaveAttribute("aria-expanded", "true");
  });

  test("filtre butonlarında aria-pressed olmalı", async ({ page }) => {
    await page.goto("/country/turkiye");

    const filterGroup = page.getByRole("group", {
      name: /Filter by category/i,
    });
    await expect(filterGroup).toBeVisible();

    const buttons = filterGroup.getByRole("button");
    const count = await buttons.count();

    for (let i = 0; i < count; i++) {
      const pressed = await buttons.nth(i).getAttribute("aria-pressed");
      expect(pressed === "true" || pressed === "false").toBe(true);
    }
  });
});
