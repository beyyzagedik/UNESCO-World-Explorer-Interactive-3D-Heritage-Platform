import { describe, it, expect } from "vitest";
import {
  countriesWithSites,
  getCountry,
  globeMarkers,
  totalSiteCount,
  totalCountryCount,
  sites,
  countries,
} from "@/data";

describe("countriesWithSites", () => {
  it("boş olmamalı", () => {
    expect(countriesWithSites.length).toBeGreaterThan(0);
  });

  it("her girdi sites ve siteCount içermeli", () => {
    for (const c of countriesWithSites) {
      expect(Array.isArray(c.sites)).toBe(true);
      expect(c.siteCount).toBe(c.sites.length);
    }
  });

  it("isimlerine göre sıralı olmalı", () => {
    const names = countriesWithSites.map((c) => c.name);
    const sorted = [...names].sort((a, b) => a.localeCompare(b));
    expect(names).toEqual(sorted);
  });

  it("her ülke içinde site'lar unescoYear'a göre sıralı olmalı", () => {
    for (const country of countriesWithSites) {
      for (let i = 1; i < country.sites.length; i++) {
        const prev = country.sites[i - 1];
        const curr = country.sites[i];
        if (prev.unescoYear === curr.unescoYear) {
          expect(prev.name.localeCompare(curr.name)).toBeLessThanOrEqual(0);
        } else {
          expect(prev.unescoYear).toBeLessThanOrEqual(curr.unescoYear);
        }
      }
    }
  });
});

describe("getCountry", () => {
  it("geçerli slug ile ülke döndürmeli", () => {
    const turkiye = getCountry("turkiye");
    expect(turkiye).toBeDefined();
    expect(turkiye!.code).toBe("tr");
    expect(turkiye!.sites.length).toBeGreaterThan(0);
  });

  it("geçersiz slug undefined döndürmeli", () => {
    expect(getCountry("no-such-country")).toBeUndefined();
  });

  it("tüm slug'lar çalışmalı", () => {
    for (const c of countriesWithSites) {
      expect(getCountry(c.slug)).toBeDefined();
    }
  });
});

describe("globeMarkers", () => {
  it("countriesWithSites ile aynı sayıda olmalı", () => {
    expect(globeMarkers.length).toBe(countriesWithSites.length);
  });

  it("her marker zorunlu alanları içermeli", () => {
    for (const m of globeMarkers) {
      expect(m.slug).toEqual(expect.any(String));
      expect(m.code).toEqual(expect.any(String));
      expect(m.name).toEqual(expect.any(String));
      expect(m.siteCount).toBeGreaterThan(0);
    }
  });
});

describe("totalSiteCount", () => {
  it("sites.length ile eşit olmalı", () => {
    expect(totalSiteCount).toBe(sites.length);
  });
});

describe("totalCountryCount", () => {
  it("countries.length ile eşit olmalı", () => {
    expect(totalCountryCount).toBe(countries.length);
  });
});
