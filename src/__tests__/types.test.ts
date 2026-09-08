import { describe, it, expect } from "vitest";
import type {
  HeritageCategory,
  InterestingFact,
  HeritageSite,
  HeritageSiteSeed,
  Country,
  CountryWithSites,
  GlobeMarker,
} from "@/lib/types";

/**
 * Type-level testler — derleme zamanında tip uyumluluğunu doğrular.
 * Runtime'da her test sadece basit bir assertion yapar; asıl değer
 * bu dosyanın TypeScript tarafından hatasız derlenmesidir.
 */

describe("Type kontrolleri", () => {
  it("HeritageCategory yalnızca geçerli değerler kabul etmeli", () => {
    const categories: HeritageCategory[] = ["Cultural", "Natural", "Mixed"];
    expect(categories).toHaveLength(3);
  });

  it("InterestingFact doğru yapıda olmalı", () => {
    const fact: InterestingFact = {
      question: "Neden eklendi?",
      answer: "Kültürel değer.",
    };
    expect(fact.question).toBeDefined();
    expect(fact.answer).toBeDefined();
  });

  it("HeritageSite tüm alanları içermeli", () => {
    const site: HeritageSite = {
      id: "test-id",
      country: "Test Country",
      countryCode: "tc",
      city: "Test City",
      name: "Test Site",
      description: "A test site.",
      category: "Cultural",
      unescoYear: 2000,
      latitude: 40,
      longitude: 30,
      heroImage: "/hero.webp",
      gallery: ["/g1.webp"],
      interestingFacts: [{ question: "Q?", answer: "A." }],
      location: "Test Region",
      wikipedia: "Test_Site",
    };
    expect(site.id).toBe("test-id");
  });

  it("HeritageSiteSeed, heroImage ve gallery hariç HeritageSite gibi olmalı", () => {
    const seed: HeritageSiteSeed = {
      id: "test-seed",
      city: "City",
      name: "Name",
      description: "Desc",
      category: "Natural",
      unescoYear: 1990,
      latitude: 35,
      longitude: 25,
      interestingFacts: [],
      location: "Region",
      wikipedia: "Wiki",
    };
    expect(seed.id).toBe("test-seed");
    // @ts-expect-error — heroImage, HeritageSiteSeed'de olmamalı
    void (seed as HeritageSiteSeed & { heroImage: string }).heroImage;
  });

  it("Country doğru yapıda olmalı", () => {
    const country: Country = {
      code: "tc",
      name: "Test",
      nativeName: "Test",
      slug: "test",
      flagEmoji: "🏳",
      latitude: 0,
      longitude: 0,
      description: "Desc",
      region: "Region",
    };
    expect(country.code).toBe("tc");
  });

  it("CountryWithSites, Country'yi sites ve siteCount ile genişletmeli", () => {
    const cws: CountryWithSites = {
      code: "tc",
      name: "Test",
      nativeName: "Test",
      slug: "test",
      flagEmoji: "🏳",
      latitude: 0,
      longitude: 0,
      description: "Desc",
      region: "Region",
      sites: [],
      siteCount: 0,
    };
    expect(cws.sites).toEqual([]);
    expect(cws.siteCount).toBe(0);
  });

  it("GlobeMarker doğru yapıda olmalı", () => {
    const marker: GlobeMarker = {
      slug: "test",
      code: "tc",
      name: "Test",
      flagEmoji: "🏳",
      lat: 0,
      lng: 0,
      siteCount: 1,
    };
    expect(marker.siteCount).toBe(1);
  });
});
