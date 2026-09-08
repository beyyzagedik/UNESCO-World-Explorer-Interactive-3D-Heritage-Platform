import { test, expect } from "@playwright/test";

test.describe("Country Directory (Browse all countries)", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("dialog açılıp kapanmalı", async ({ page }) => {
    const trigger = page.getByRole("button", { name: /Browse all countries/i });
    await trigger.click();

    const dialog = page.getByRole("dialog", { name: /Browse countries/i });
    await expect(dialog).toBeVisible();

    // Kapat butonuna tıkla
    const closeButton = dialog.getByRole("button", { name: /Close/i });
    await closeButton.click();

    await expect(dialog).not.toBeVisible();
  });

  test("Escape tuşu ile kapanmalı", async ({ page }) => {
    const trigger = page.getByRole("button", { name: /Browse all countries/i });
    await trigger.click();

    const dialog = page.getByRole("dialog", { name: /Browse countries/i });
    await expect(dialog).toBeVisible();

    await page.keyboard.press("Escape");
    await expect(dialog).not.toBeVisible();
  });

  test("ülke listesi görünmeli", async ({ page }) => {
    const trigger = page.getByRole("button", { name: /Browse all countries/i });
    await trigger.click();

    const dialog = page.getByRole("dialog", { name: /Browse countries/i });
    const items = dialog.locator("ul li");

    await expect(items.first()).toBeVisible();
    const count = await items.count();
    expect(count).toBeGreaterThan(10); // 20 ülke var
  });

  test("arama çalışmalı", async ({ page }) => {
    const trigger = page.getByRole("button", { name: /Browse all countries/i });
    await trigger.click();

    const dialog = page.getByRole("dialog", { name: /Browse countries/i });
    const searchInput = dialog.getByPlaceholder(/Search countries/i);
    await expect(searchInput).toBeVisible();

    await searchInput.fill("Türkiye");
    await page.waitForTimeout(300);

    const items = dialog.locator("ul li");
    const count = await items.count();
    expect(count).toBe(1);

    await expect(items.first()).toContainText("Türkiye");
  });

  test("arama sonucu bulunamadığında mesaj gösterilmeli", async ({ page }) => {
    const trigger = page.getByRole("button", { name: /Browse all countries/i });
    await trigger.click();

    const dialog = page.getByRole("dialog", { name: /Browse countries/i });
    const searchInput = dialog.getByPlaceholder(/Search countries/i);
    await searchInput.fill("Atlantis");

    await expect(dialog.getByText(/No countries match/)).toBeVisible();
  });

  test("ülke linkine tıklayınca ülke sayfasına gitmeli", async ({ page }) => {
    const trigger = page.getByRole("button", { name: /Browse all countries/i });
    await trigger.click();

    const dialog = page.getByRole("dialog", { name: /Browse countries/i });
    const searchInput = dialog.getByPlaceholder(/Search countries/i);
    await searchInput.fill("Italy");

    const link = dialog.getByRole("link", { name: /Italy/i });
    await expect(link).toBeVisible();
    await link.click();

    await page.waitForURL(/\/country\/italy/, { timeout: 15_000 });
    await expect(page).toHaveURL(/\/country\/italy/);
  });
});
