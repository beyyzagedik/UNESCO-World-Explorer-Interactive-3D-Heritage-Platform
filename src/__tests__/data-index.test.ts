import { describe, it, expect } from "vitest";
import {
  sites,
  siteById,
  countriesWithSites,
  getCountry,
  globeMarkers,
  totalSiteCount,
  totalCountryCount,
  countries,
} from "@/data";

describe("sites", () => {
  it("boş olmayan bir dizi olmalı", () => {
    expect(Array.isArray(sites)).toBe(true);
    expect(sites.length).toBeGreaterThan(0);
  });

  it("her site zorunlu alanları içermeli", () => {
    for (const site of sites) {
      expect(site.id).toEqual(expect.any(String));
      expect(site.id.length).toBeGreaterThan(0);
      expect(site.name).toEqual(expect.any(String));
      expect(site.country).toEqual(expect.any(String));
      expect(site.countryCode.length).toBe(2);
      expect(["Cultural", "Natural", "Mixed"]).toContain(site.category);
      expect(site.unescoYear).toBeGreaterThanOrEqual(1972);
      expect(site.latitude).toBeGreaterThanOrEqual(-90);
      expect(site.latitude).toBeLessThanOrEqual(90);
      expect(site.longitude).toBeGreaterThanOrEqual(-180);
      expect(site.longitude).toBeLessThanOrEqual(180);
      expect(Array.isArray(site.gallery)).toBe(true);
      expect(Array.isArray(site.interestingFacts)).toBe(true);
    }
  });

  it("her site id benzersiz olmalı", () => {
    const ids = sites.map((s) => s.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("Türkiye site'ları bulunmalı", () => {
    expect(sites.filter((s) => s.countryCode === "tr").length).toBeGreaterThan(0);
  });

  it("İstanbul site'ı bulunmalı", () => {
    const istanbul = sites.find((s) => s.id === "tr-istanbul");
    expect(istanbul).toBeDefined();
    expect(istanbul!.name).toBe("Historic Areas of Istanbul");
    expect(istanbul!.country).toBe("Türkiye");
  });
});

describe("siteById", () => {
  it("Map olmalı ve sites ile aynı boyutta olmalı", () => {
    expect(siteById).toBeInstanceOf(Map);
    expect(siteById.size).toBe(sites.length);
  });

  it("id ile site bulunabilmeli", () => {
    expect(siteById.get(sites[0].id)).toBe(sites[0]);
  });

  it("geçersiz id undefined döndürmeli", () => {
    expect(siteById.get("nonexistent")).toBeUndefined();
  });
});
