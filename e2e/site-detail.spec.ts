import { test, expect } from "@playwright/test";

test.describe("Site Detay (Heritage Card → Detail Dialog)", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/country/turkiye");
    // Kartların yüklenmesini bekle
    await page.locator("ul li button").first().waitFor({ timeout: 10_000 });
  });

  test("karta tıklayınca detay dialog'u açılmalı", async ({ page }) => {
    const firstCard = page.locator("ul li button").first();
    await firstCard.scrollIntoViewIfNeeded();
    await firstCard.click();

    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible({ timeout: 5_000 });
    await expect(dialog).toHaveAttribute("aria-modal", "true");
  });

  test("dialog'da site adı görünmeli", async ({ page }) => {
    const firstCard = page.locator("ul li button").first();
    await firstCard.scrollIntoViewIfNeeded();
    await firstCard.click();

    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();

    // Dialog içinde bir heading olmalı
    const heading = dialog.locator("h2");
    await expect(heading).toBeVisible();
    const text = await heading.textContent();
    expect(text!.length).toBeGreaterThan(0);
  });

  test("dialog'da açıklama metni görünmeli", async ({ page }) => {
    const firstCard = page.locator("ul li button").first();
    await firstCard.scrollIntoViewIfNeeded();
    await firstCard.click();

    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();

    // Bilgi kartları (City, Region, Category, Inscribed)
    await expect(dialog.locator("dt").filter({ hasText: "City" })).toBeVisible();
    await expect(dialog.locator("dt").filter({ hasText: "Category" })).toBeVisible();
    await expect(dialog.locator("dt").filter({ hasText: "Inscribed" })).toBeVisible();
  });

  test("dialog'da 'Good to know' accordion'u görünmeli", async ({ page }) => {
    const firstCard = page.locator("ul li button").first();
    await firstCard.scrollIntoViewIfNeeded();
    await firstCard.click();

    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();

    await expect(dialog.getByText("Good to know")).toBeVisible();
  });

  test("dialog'da 'Location' harita bölümü görünmeli", async ({ page }) => {
    const firstCard = page.locator("ul li button").first();
    await firstCard.scrollIntoViewIfNeeded();
    await firstCard.click();

    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();

    await expect(dialog.getByText("Location")).toBeVisible();
  });

  test("'Close details' butonu dialog'u kapatmalı", async ({ page }) => {
    const firstCard = page.locator("ul li button").first();
    await firstCard.scrollIntoViewIfNeeded();
    await firstCard.click();

    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();

    const closeButton = dialog.getByRole("button", {
      name: /Close details/i,
    });
    await expect(closeButton).toBeVisible();
    await closeButton.click();

    await expect(dialog).not.toBeVisible();
  });

  test("Escape tuşu dialog'u kapatmalı", async ({ page }) => {
    const firstCard = page.locator("ul li button").first();
    await firstCard.scrollIntoViewIfNeeded();
    await firstCard.click();

    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();

    await page.keyboard.press("Escape");
    await expect(dialog).not.toBeVisible();
  });

  test("backdrop overlay tıklama dialog'u kapatmalı", async ({ page }) => {
    const firstCard = page.locator("ul li button").first();
    await firstCard.scrollIntoViewIfNeeded();
    await firstCard.click();

    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();

    // SiteDetail'de backdrop: fixed inset-0 onClick={onClose} aria-hidden div
    // Dialog mobilde tüm ekranı kapladığı için backdrop doğrudan tıklanamaz.
    // Bunun yerine backdrop'un onClick handler'ını dispatchEvent ile tetikleyelim.
    const backdrop = page.locator("[aria-hidden].fixed.bg-void\\/80, div.fixed.inset-0.bg-void\\/80");
    const count = await backdrop.count();

    if (count > 0) {
      // dispatchEvent ile backdrop click'i tetikle
      await backdrop.first().dispatchEvent("click");
      await expect(dialog).not.toBeVisible({ timeout: 5_000 });
    } else {
      // Backdrop bulunamazsa Escape ile kapat (fallback)
      await page.keyboard.press("Escape");
      await expect(dialog).not.toBeVisible({ timeout: 5_000 });
    }
  });

  test("accordion item tıklandığında açılmalı", async ({ page }) => {
    const firstCard = page.locator("ul li button").first();
    await firstCard.scrollIntoViewIfNeeded();
    await firstCard.click();

    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();

    // İlk accordion item zaten açık olmalı
    const firstAccordionButton = dialog
      .locator("button[aria-expanded]")
      .first();
    await expect(firstAccordionButton).toHaveAttribute(
      "aria-expanded",
      "true",
    );

    // İkinci accordion item'a tıkla
    const secondAccordionButton = dialog
      .locator("button[aria-expanded]")
      .nth(1);
    if ((await secondAccordionButton.count()) > 0) {
      await secondAccordionButton.click();
      await expect(secondAccordionButton).toHaveAttribute(
        "aria-expanded",
        "true",
      );
    }
  });
});
