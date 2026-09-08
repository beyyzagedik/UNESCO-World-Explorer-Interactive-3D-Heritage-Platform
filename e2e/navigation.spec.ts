import { test, expect } from "@playwright/test";

test.describe("Navigasyon Akışları", () => {
  test("ana sayfa → ülke → ana sayfa geri dönüş", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("h1")).toContainText("UNESCO World Explorer");

    // Directory üzerinden ülke sayfasına git
    await page.getByRole("button", { name: /Browse all countries/i }).click();
    const dialog = page.getByRole("dialog", { name: /Browse countries/i });
    await expect(dialog).toBeVisible();

    const searchInput = dialog.getByPlaceholder(/Search countries/i);
    await searchInput.fill("Japan");
    await dialog.getByRole("link", { name: /Japan/i }).click();

    await page.waitForURL(/\/country\/japan/, { timeout: 15_000 });
    await expect(page.locator("h1")).toContainText("Japan");

    // Geri dön
    await page.getByRole("link", { name: /Back to the globe/i }).click();
    await page.waitForURL("/", { timeout: 15_000 });
    await expect(page).toHaveURL("/");
  });

  test("ülke sayfası → kart tıkla → dialog kapat → geri dön", async ({
    page,
  }) => {
    await page.goto("/country/france");

    // Kartın yüklenmesini bekle
    const firstCard = page.locator("ul li button").first();
    await firstCard.waitFor({ timeout: 10_000 });
    await firstCard.scrollIntoViewIfNeeded();
    await firstCard.click();

    // Dialog açıldı
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();

    // Kapat
    await page.keyboard.press("Escape");
    await expect(dialog).not.toBeVisible();

    // Sayfa hâlâ France
    await expect(page).toHaveURL(/\/country\/france/);
  });

  test("footer'daki 'Return to the globe' linki çalışmalı", async ({
    page,
  }) => {
    await page.goto("/country/egypt");

    const returnLink = page.getByRole("link", {
      name: /Return to the globe/i,
    });
    await returnLink.scrollIntoViewIfNeeded();
    await returnLink.click();

    await page.waitForURL("/", { timeout: 15_000 });
    await expect(page).toHaveURL("/");
  });

  test("doğrudan URL ile ülke sayfasına erişim çalışmalı", async ({
    page,
  }) => {
    await page.goto("/country/morocco");
    await expect(page.locator("h1")).toContainText("Morocco");
  });
});
