import { describe, expect, it } from "vitest";
import { aztecYear, aztecYearFromMexicaYear, cyclePosition, dotRows, mexicaYearOf, YEAR_BEARERS } from "./index";

describe("mexicaYearOf (the Mexica year switches on February 13 by default)", () => {
  it("before the new year we are still in the previous year", () => {
    expect(mexicaYearOf(new Date(2026, 0, 15))).toBe(2025);
    expect(mexicaYearOf(new Date(2026, 1, 12))).toBe(2025);
    expect(mexicaYearOf(new Date(2026, 1, 13))).toBe(2026);
    expect(mexicaYearOf(new Date(2026, 8, 4))).toBe(2026);
  });

  it("the switch day can be changed", () => {
    expect(mexicaYearOf(new Date(2026, 0, 15), { newYear: { month: 1, day: 1 } })).toBe(2026);
    expect(mexicaYearOf(new Date(2026, 2, 1), { newYear: { month: 3, day: 12 } })).toBe(2025);
  });
});

describe("aztecYear (number 1 to 13 + bearer, correlation 1519 = 1 Acatl)", () => {
  it("1519, Cortes lands: 1 Acatl", () => {
    expect(aztecYear(new Date(1519, 6, 1))).toMatchObject({ number: 1, bearer: "acatl", mexicaYear: 1519, name: "1 Acatl" });
  });

  it("1521, the fall of Tenochtitlan: 3 Calli", () => {
    expect(aztecYear(new Date(1521, 7, 13))).toMatchObject({ number: 3, bearer: "calli", name: "3 Calli" });
  });

  it("2026: 1 Tochtli, 2027: 2 Acatl, 2028: 3 Tecpatl", () => {
    expect(aztecYear(new Date(2026, 8, 4)).name).toBe("1 Tochtli");
    expect(aztecYear(new Date(2027, 8, 4)).name).toBe("2 Acatl");
    expect(aztecYear(new Date(2028, 8, 4)).name).toBe("3 Tecpatl");
  });

  it("the cycle closes after 52 years and not before", () => {
    const a = aztecYearFromMexicaYear(2026);
    expect(aztecYearFromMexicaYear(2078)).toMatchObject({ number: a.number, bearer: a.bearer });
    for (let k = 1; k < 52; k++) {
      const c = aztecYearFromMexicaYear(2026 + k);
      expect(c.number === a.number && c.bearer === a.bearer).toBe(false);
    }
  });

  it("stays in range, before 1519 too", () => {
    for (let y = 1300; y < 2300; y += 3) {
      const r = aztecYearFromMexicaYear(y);
      expect(r.number).toBeGreaterThanOrEqual(1);
      expect(r.number).toBeLessThanOrEqual(13);
      expect(YEAR_BEARERS).toContain(r.bearer);
    }
  });

  it("cyclePosition: 0 for 1 Acatl, 51 for the year before", () => {
    expect(cyclePosition(aztecYearFromMexicaYear(1519))).toBe(0);
    expect(cyclePosition(aztecYearFromMexicaYear(1518))).toBe(51);
    expect(cyclePosition(aztecYearFromMexicaYear(1571))).toBe(0);
  });
});

describe("dotRows (rows of five, as in the codices)", () => {
  it("1 to 5 on one row, 6 to 10 on two, 11 to 13 on three", () => {
    expect(dotRows(1)).toEqual([1]);
    expect(dotRows(5)).toEqual([5]);
    expect(dotRows(6)).toEqual([5, 1]);
    expect(dotRows(10)).toEqual([5, 5]);
    expect(dotRows(13)).toEqual([5, 5, 3]);
    expect(dotRows(0)).toEqual([]);
  });
});
