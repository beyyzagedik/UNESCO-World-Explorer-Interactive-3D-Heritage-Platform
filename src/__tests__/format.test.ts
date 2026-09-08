import { describe, it, expect } from "vitest";
import { formatCoordinate, flagUrl, categoryStyles } from "@/lib/format";
import type { HeritageCategory } from "@/lib/types";

/* ------------------------------------------------------------------ */
/*  categoryStyles                                                     */
/* ------------------------------------------------------------------ */
describe("categoryStyles", () => {
  it("Cultural, Natural ve Mixed için style tanımları içermeli", () => {
    const keys: HeritageCategory[] = ["Cultural", "Natural", "Mixed"];
    for (const key of keys) {
      expect(categoryStyles[key]).toBeDefined();
      expect(categoryStyles[key].label).toBe(key);
      expect(categoryStyles[key].chip).toEqual(expect.any(String));
      expect(categoryStyles[key].dot).toEqual(expect.any(String));
      expect(categoryStyles[key].glow).toEqual(expect.any(String));
    }
  });

  it("Cultural kategorisi doğru label döndürmeli", () => {
    expect(categoryStyles.Cultural.label).toBe("Cultural");
  });

  it("Natural kategorisi doğru label döndürmeli", () => {
    expect(categoryStyles.Natural.label).toBe("Natural");
  });

  it("Mixed kategorisi doğru label döndürmeli", () => {
    expect(categoryStyles.Mixed.label).toBe("Mixed");
  });
});

/* ------------------------------------------------------------------ */
/*  formatCoordinate                                                   */
/* ------------------------------------------------------------------ */
describe("formatCoordinate", () => {
  it("pozitif enlem değerini N olarak formatlamalı", () => {
    expect(formatCoordinate(39.0128, "lat")).toBe("39.0128° N");
  });

  it("negatif enlem değerini S olarak formatlamalı", () => {
    expect(formatCoordinate(-33.8688, "lat")).toBe("33.8688° S");
  });

  it("pozitif boylam değerini E olarak formatlamalı", () => {
    expect(formatCoordinate(28.978, "lng")).toBe("28.9780° E");
  });

  it("negatif boylam değerini W olarak formatlamalı", () => {
    expect(formatCoordinate(-75.0, "lng")).toBe("75.0000° W");
  });

  it("sıfır enlemi N olarak göstermeli", () => {
    expect(formatCoordinate(0, "lat")).toBe("0.0000° N");
  });

  it("sıfır boylamı E olarak göstermeli", () => {
    expect(formatCoordinate(0, "lng")).toBe("0.0000° E");
  });

  it("değeri 4 ondalık basamağa yuvarlamalı", () => {
    const result = formatCoordinate(41.12345678, "lat");
    expect(result).toBe("41.1235° N");
  });
});

/* ------------------------------------------------------------------ */
/*  flagUrl                                                            */
/* ------------------------------------------------------------------ */
describe("flagUrl", () => {
  it("varsayılan genişlik 320 ile URL oluşturmalı", () => {
    expect(flagUrl("tr")).toBe("https://flagcdn.com/w320/tr.png");
  });

  it("özel genişlik 80 ile URL oluşturmalı", () => {
    expect(flagUrl("us", 80)).toBe("https://flagcdn.com/w80/us.png");
  });

  it("özel genişlik 160 ile URL oluşturmalı", () => {
    expect(flagUrl("fr", 160)).toBe("https://flagcdn.com/w160/fr.png");
  });

  it("özel genişlik 640 ile URL oluşturmalı", () => {
    expect(flagUrl("jp", 640)).toBe("https://flagcdn.com/w640/jp.png");
  });

  it("ülke kodunu küçük harfle kullanmalı", () => {
    const result = flagUrl("de");
    expect(result).toContain("/de.png");
  });
});
