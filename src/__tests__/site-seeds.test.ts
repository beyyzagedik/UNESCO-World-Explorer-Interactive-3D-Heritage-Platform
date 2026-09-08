import { describe, it, expect } from "vitest";
import { turkiye } from "@/data/sites/turkiye";
import { france, italy, spain } from "@/data/sites/europe-west";
import { germany, greece, russia, unitedKingdom } from "@/data/sites/europe-north";
import { cambodia, china, india, japan, jordan } from "@/data/sites/asia";
import { brazil, mexico, peru, unitedStates } from "@/data/sites/americas";
import { australia, egypt, morocco } from "@/data/sites/africa-oceania";
import type { HeritageSiteSeed } from "@/lib/types";

/** Tüm veri kaynaklarını bir map'te topluyoruz */
const allSeeds: Record<string, HeritageSiteSeed[]> = {
  tr: turkiye,
  it: italy,
  fr: france,
  es: spain,
  gr: greece,
  de: germany,
  gb: unitedKingdom,
  ru: russia,
  cn: china,
  in: india,
  jp: japan,
  kh: cambodia,
  jo: jordan,
  us: unitedStates,
  mx: mexico,
  pe: peru,
  br: brazil,
  eg: egypt,
  ma: morocco,
  au: australia,
};

describe("Heritage site seed verileri", () => {
  it("tüm ülkelerin en az bir site'ı olmalı", () => {
    for (const [code, seeds] of Object.entries(allSeeds)) {
      expect(seeds.length, `${code} ülkesinin site'ı yok`).toBeGreaterThan(0);
    }
  });

  it("tüm site'ların id'si ülke koduyla başlamalı", () => {
    for (const [code, seeds] of Object.entries(allSeeds)) {
      for (const seed of seeds) {
        expect(seed.id, `${seed.id} id'si ${code} ile başlamıyor`).toMatch(
          new RegExp(`^${code}-`),
        );
      }
    }
  });

  it("tüm site id'leri global olarak benzersiz olmalı", () => {
    const allIds = Object.values(allSeeds).flatMap((seeds) =>
      seeds.map((s) => s.id),
    );
    expect(new Set(allIds).size).toBe(allIds.length);
  });

  it("her site'ın geçerli bir kategori değeri olmalı", () => {
    const validCategories = ["Cultural", "Natural", "Mixed"];
    for (const seeds of Object.values(allSeeds)) {
      for (const seed of seeds) {
        expect(validCategories).toContain(seed.category);
      }
    }
  });

  it("her site'ın en az bir interestingFact'ı olmalı", () => {
    for (const seeds of Object.values(allSeeds)) {
      for (const seed of seeds) {
        expect(
          seed.interestingFacts.length,
          `${seed.id} interestingFacts boş`,
        ).toBeGreaterThan(0);
      }
    }
  });

  it("her interestingFact'ın question ve answer'ı olmalı", () => {
    for (const seeds of Object.values(allSeeds)) {
      for (const seed of seeds) {
        for (const fact of seed.interestingFacts) {
          expect(fact.question.length).toBeGreaterThan(0);
          expect(fact.answer.length).toBeGreaterThan(0);
        }
      }
    }
  });

  it("her site'ın unescoYear değeri 1972-2030 aralığında olmalı", () => {
    for (const seeds of Object.values(allSeeds)) {
      for (const seed of seeds) {
        expect(seed.unescoYear).toBeGreaterThanOrEqual(1972);
        expect(seed.unescoYear).toBeLessThanOrEqual(2030);
      }
    }
  });

  it("her site'ın geçerli koordinatları olmalı", () => {
    for (const seeds of Object.values(allSeeds)) {
      for (const seed of seeds) {
        expect(seed.latitude).toBeGreaterThanOrEqual(-90);
        expect(seed.latitude).toBeLessThanOrEqual(90);
        expect(seed.longitude).toBeGreaterThanOrEqual(-180);
        expect(seed.longitude).toBeLessThanOrEqual(180);
      }
    }
  });

  it("her site'ın wikipedia referansı olmalı", () => {
    for (const seeds of Object.values(allSeeds)) {
      for (const seed of seeds) {
        expect(seed.wikipedia.length, `${seed.id} wikipedia boş`).toBeGreaterThan(0);
      }
    }
  });

  it("Türkiye en az 15 site içermeli", () => {
    expect(turkiye.length).toBeGreaterThanOrEqual(15);
  });

  it("İtalya en az 5 site içermeli", () => {
    expect(italy.length).toBeGreaterThanOrEqual(5);
  });
});
