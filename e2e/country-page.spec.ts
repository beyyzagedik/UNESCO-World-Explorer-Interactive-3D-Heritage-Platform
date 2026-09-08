import { test, expect } from "@playwright/test";

test.describe("Ülke Sayfası (/country/turkiye)", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/country/turkiye");
  });

  test("sayfa başlığı ülke adını içermeli", async ({ page }) => {
    await expect(page).toHaveTitle(/Türkiye/);
  });

  test("ülke adı h1'de görünmeli", async ({ page }) => {
    await expect(page.locator("h1")).toContainText("Türkiye");
  });

  test("bölge bilgisi görünmeli", async ({ page }) => {
    await expect(page.getByText("Western Asia")).toBeVisible();
  });

  test("bayrak resmi yüklenmeli", async ({ page }) => {
    const flag = page.locator('img[alt="Flag of Türkiye"]');
    await expect(flag).toBeVisible({ timeout: 10_000 });
  });

  test("istatistik kartları görünmeli", async ({ page }) => {
    await expect(page.locator("dt").filter({ hasText: "Heritage sites" })).toBeVisible();
    await expect(page.locator("dt").filter({ hasText: "First inscribed" })).toBeVisible();
  });

  test("'World Heritage Sites' bölüm başlığı görünmeli", async ({ page }) => {
    await expect(
      page.getByRole("heading", { name: /World Heritage Sites/i }),
    ).toBeVisible();
  });

  test("heritage kartları render olmalı", async ({ page }) => {
    const cards = page.locator("ul li button");
    await expect(cards.first()).toBeVisible({ timeout: 10_000 });

    const count = await cards.count();
    expect(count).toBeGreaterThan(5); // Türkiye 20 site içeriyor
  });

  test("filtre butonları görünmeli ve çalışmalı", async ({ page }) => {
    const filterGroup = page.getByRole("group", {
      name: /Filter by category/i,
    });
    await expect(filterGroup).toBeVisible();

    // "All" butonu varsayılan olarak seçili
    const allButton = filterGroup.getByRole("button", { name: "All" });
    await expect(allButton).toHaveAttribute("aria-pressed", "true");

    // "Cultural" filtresine tıkla
    const culturalButton = filterGroup.getByRole("button", {
      name: "Cultural",
    });
    await culturalButton.click();
    await expect(culturalButton).toHaveAttribute("aria-pressed", "true");
    await expect(allButton).toHaveAttribute("aria-pressed", "false");
  });

  test("'inscribed properties' sayısı görünmeli", async ({ page }) => {
    await expect(page.getByText(/inscribed propert/i)).toBeVisible();
  });

  test("'Back to the globe' linki ana sayfaya dönmeli", async ({ page }) => {
    const backLink = page.getByRole("link", { name: /Back to the globe/i });
    await expect(backLink).toBeVisible();
    await backLink.click();

    await page.waitForURL("/", { timeout: 15_000 });
  });

  test("footer görünmeli", async ({ page }) => {
    await expect(
      page.getByText(/Not affiliated with UNESCO/),
    ).toBeVisible();
  });

  test("JSON-LD structured data mevcut olmalı", async ({ page }) => {
    const jsonLd = page.locator('script[type="application/ld+json"]');
    await expect(jsonLd).toBeAttached();

    const content = await jsonLd.textContent();
    expect(content).toBeTruthy();

    const data = JSON.parse(content!);
    expect(data["@type"]).toBe("ItemList");
    expect(data.numberOfItems).toBeGreaterThan(0);
  });
});

test.describe("Farklı ülke sayfaları", () => {
  const countrySlugs = ["italy", "japan", "france", "egypt"];

  for (const slug of countrySlugs) {
    test(`/country/${slug} sayfası yüklenmeli`, async ({ page }) => {
      await page.goto(`/country/${slug}`);
      await expect(page.locator("h1")).toBeVisible();

      const cards = page.locator("ul li button");
      await expect(cards.first()).toBeVisible({ timeout: 10_000 });
    });
  }
});
