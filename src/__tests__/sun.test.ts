import { describe, it, expect } from "vitest";
import { subsolarPoint } from "@/components/globe/sun";

describe("subsolarPoint", () => {
  it("[longitude, latitude] şeklinde bir tuple döndürmeli", () => {
    const result = subsolarPoint(new Date("2024-06-21T12:00:00Z"));
    expect(result).toHaveLength(2);
    expect(typeof result[0]).toBe("number");
    expect(typeof result[1]).toBe("number");
  });

  it("boylam -180 ile 180 arasında olmalı", () => {
    const dates = [
      new Date("2024-01-01T00:00:00Z"),
      new Date("2024-03-20T12:00:00Z"),
      new Date("2024-06-21T18:00:00Z"),
      new Date("2024-09-22T06:00:00Z"),
      new Date("2024-12-21T23:59:59Z"),
    ];

    for (const date of dates) {
      const [lng] = subsolarPoint(date);
      expect(lng).toBeGreaterThanOrEqual(-180);
      expect(lng).toBeLessThanOrEqual(180);
    }
  });

  it("enlem (declination) -23.44 ile 23.44 arasında olmalı", () => {
    // Yıl boyunca güneş eğimi ±23.44° dışına çıkamaz
    const dates = [
      new Date("2024-01-15T12:00:00Z"),
      new Date("2024-04-15T12:00:00Z"),
      new Date("2024-07-15T12:00:00Z"),
      new Date("2024-10-15T12:00:00Z"),
    ];

    for (const date of dates) {
      const [, lat] = subsolarPoint(date);
      expect(lat).toBeGreaterThanOrEqual(-23.5);
      expect(lat).toBeLessThanOrEqual(23.5);
    }
  });

  it("yaz gündönümünde (21 Haziran) enlem pozitif (kuzey) olmalı", () => {
    const [, lat] = subsolarPoint(new Date("2024-06-21T12:00:00Z"));
    expect(lat).toBeGreaterThan(20);
  });

  it("kış gündönümünde (21 Aralık) enlem negatif (güney) olmalı", () => {
    const [, lat] = subsolarPoint(new Date("2024-12-21T12:00:00Z"));
    expect(lat).toBeLessThan(-20);
  });

  it("UTC öğle vakti boylam yaklaşık 0° olmalı", () => {
    // UTC 12:00'da güneş Greenwich meridyeni civarında olmalı
    const [lng] = subsolarPoint(new Date("2024-03-20T12:00:00Z"));
    // Equation of time düzeltmesi nedeniyle tam 0 olmaz ama yakın olmalı
    expect(Math.abs(lng)).toBeLessThan(15);
  });

  it("UTC gece yarısında boylam yaklaşık ±180° olmalı", () => {
    const [lng] = subsolarPoint(new Date("2024-03-20T00:00:00Z"));
    expect(Math.abs(lng)).toBeGreaterThan(160);
  });

  it("farklı tarihler için farklı sonuçlar döndürmeli", () => {
    const a = subsolarPoint(new Date("2024-01-01T12:00:00Z"));
    const b = subsolarPoint(new Date("2024-07-01T12:00:00Z"));
    expect(a[1]).not.toBeCloseTo(b[1], 1);
  });
});
