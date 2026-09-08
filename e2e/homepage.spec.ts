import { test, expect } from "@playwright/test";

test.describe("Ana Sayfa (Globe)", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("sayfa başarıyla yüklenmeli ve başlık görünmeli", async ({ page }) => {
    await expect(page).toHaveTitle(/UNESCO World Explorer/);
    await expect(page.locator("h1")).toContainText("UNESCO World Explorer");
  });

  test("'World Heritage' üst başlığı görünmeli", async ({ page }) => {
    await expect(page.getByText("World Heritage", { exact: true })).toBeVisible();
  });

  test("açıklama metni görünmeli", async ({ page }) => {
    await expect(
      page.getByText(/Spin the globe and open a country/),
    ).toBeVisible();
  });

  test("kullanım ipucu alt metni görünmeli", async ({ page }) => {
    await expect(
      page.getByText(/Drag to rotate/),
    ).toBeVisible();
  });

  test("WebGL canvas mount olmalı", async ({ page }) => {
    // Globe yüklenmesi biraz sürebilir (dynamic import)
    const canvas = page.locator("canvas");
    await expect(canvas).toBeVisible({ timeout: 15_000 });
  });

  test("istatistik kartları (Sites, Countries) görünmeli — desktop", async ({
    page,
  }) => {
    // sm: breakpoint üstünde stat kartları görünür
    const viewport = page.viewportSize();
    if (viewport && viewport.width >= 640) {
      await expect(page.locator("dt").filter({ hasText: "Sites" })).toBeVisible();
      await expect(page.locator("dt").filter({ hasText: "Countries" })).toBeVisible();
    }
  });

  test("globe marker'ları render olmalı", async ({ page }) => {
    // Globe dynamic import ile yükleniyor, WebGL init süresi cihaza bağlı
    // Marker'lar DOM'da .globe-marker class'ı ile ekleniyor
    const markers = page.locator(".globe-marker");
    await expect(markers.first()).toBeVisible({ timeout: 30_000 });

    const count = await markers.count();
    expect(count).toBeGreaterThan(0);
  });

  test("'Browse all countries' butonu görünmeli", async ({ page }) => {
    const button = page.getByRole("button", { name: /Browse all countries/i });
    await expect(button).toBeVisible();
  });

  test("konsol hatası olmamalı", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => {
      errors.push(err.message);
    });

    // Sayfa tamamen yüklensin
    await page.waitForLoadState("networkidle");
    await page.waitForTimeout(3000);

    // Favicon 404'leri gibi önemsiz hataları filtrele
    const significant = errors.filter(
      (e) => !/favicon|404/i.test(e),
    );
    expect(significant).toHaveLength(0);
  });
});
