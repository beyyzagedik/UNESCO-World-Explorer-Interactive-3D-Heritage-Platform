import { describe, it, expect } from "vitest";
import { countries, countryByCode, countryBySlug } from "@/data/countries";

describe("countries", () => {
  it("boş olmayan bir dizi olmalı", () => {
    expect(Array.isArray(countries)).toBe(true);
    expect(countries.length).toBeGreaterThan(0);
  });

  it("her ülke zorunlu alanları içermeli", () => {
    for (const country of countries) {
      expect(country.code).toEqual(expect.any(String));
      expect(country.code.length).toBe(2);
      expect(country.name).toEqual(expect.any(String));
      expect(country.name.length).toBeGreaterThan(0);
      expect(country.nativeName).toEqual(expect.any(String));
      expect(country.slug).toEqual(expect.any(String));
      expect(country.slug.length).toBeGreaterThan(0);
      expect(country.flagEmoji).toEqual(expect.any(String));
      expect(country.latitude).toEqual(expect.any(Number));
      expect(country.longitude).toEqual(expect.any(Number));
      expect(country.region).toEqual(expect.any(String));
      expect(country.description).toEqual(expect.any(String));
    }
  });

  it("her ülke kodunun benzersiz olmalı", () => {
    const codes = countries.map((c) => c.code);
    expect(new Set(codes).size).toBe(codes.length);
  });

  it("her slug'ın benzersiz olmalı", () => {
    const slugs = countries.map((c) => c.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("enlem -90 ile 90 arasında olmalı", () => {
    for (const country of countries) {
      expect(country.latitude).toBeGreaterThanOrEqual(-90);
      expect(country.latitude).toBeLessThanOrEqual(90);
    }
  });

  it("boylam -180 ile 180 arasında olmalı", () => {
    for (const country of countries) {
      expect(country.longitude).toBeGreaterThanOrEqual(-180);
      expect(country.longitude).toBeLessThanOrEqual(180);
    }
  });

  it("Türkiye'yi içermeli", () => {
    const turkiye = countries.find((c) => c.code === "tr");
    expect(turkiye).toBeDefined();
    expect(turkiye!.name).toBe("Türkiye");
    expect(turkiye!.slug).toBe("turkiye");
  });
});

describe("countryByCode", () => {
  it("Map olmalı", () => {
    expect(countryByCode).toBeInstanceOf(Map);
  });

  it("countries ile aynı sayıda girdi içermeli", () => {
    expect(countryByCode.size).toBe(countries.length);
  });

  it("'tr' kodu ile Türkiye'yi döndürmeli", () => {
    const turkiye = countryByCode.get("tr");
    expect(turkiye).toBeDefined();
    expect(turkiye!.name).toBe("Türkiye");
  });

  it("geçersiz kod için undefined döndürmeli", () => {
    expect(countryByCode.get("zz")).toBeUndefined();
  });
});

describe("countryBySlug", () => {
  it("Map olmalı", () => {
    expect(countryBySlug).toBeInstanceOf(Map);
  });

  it("countries ile aynı sayıda girdi içermeli", () => {
    expect(countryBySlug.size).toBe(countries.length);
  });

  it("'turkiye' slug'ı ile doğru ülkeyi döndürmeli", () => {
    const turkiye = countryBySlug.get("turkiye");
    expect(turkiye).toBeDefined();
    expect(turkiye!.code).toBe("tr");
  });

  it("geçersiz slug için undefined döndürmeli", () => {
    expect(countryBySlug.get("nonexistent")).toBeUndefined();
  });
});
