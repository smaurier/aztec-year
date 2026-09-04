/**
 * aztec-year. Mexica (Aztec) year names for any date.
 *
 * A Mexica year is written with a number from 1 to 13 and one of four
 * YEAR BEARERS: Tochtli (rabbit), Acatl (reed), Tecpatl (flint), Calli
 * (house). The cycle closes after 52 years (xiuhmolpilli, the "binding of
 * the years").
 *
 * Correlation: 1519, the year Cortes landed, is 1 Acatl; 1521, the fall of
 * Tenochtitlan, is 3 Calli. This is the standard correlation used by
 * Caso and most reference works.
 *
 * The Mexica year did not start on January 1st. Following Caso's
 * correlation it started in mid February; this library switches years on
 * February 13th by default, and lets you choose another day.
 */

export const YEAR_BEARERS = ["acatl", "tecpatl", "calli", "tochtli"] as const;
export type YearBearer = (typeof YEAR_BEARERS)[number];

export const LOCALES = ["nah", "en", "fr", "es"] as const;
/** nah = Nahuatl (classical orthography, no macrons). */
export type Locale = (typeof LOCALES)[number];

/** Names and glosses of the year bearers, per locale. */
export const YEAR_BEARER_INFO: Record<YearBearer, { nahuatl: string; nah: string; en: string; fr: string; es: string }> = {
  acatl: { nahuatl: "Acatl", nah: "Acatl", en: "Reed", fr: "Roseau", es: "Cana" },
  tecpatl: { nahuatl: "Tecpatl", nah: "Tecpatl", en: "Flint", fr: "Silex", es: "Pedernal" },
  calli: { nahuatl: "Calli", nah: "Calli", en: "House", fr: "Maison", es: "Casa" },
  tochtli: { nahuatl: "Tochtli", nah: "Tochtli", en: "Rabbit", fr: "Lapin", es: "Conejo" },
};

/** The numbers 1 to 13 in Nahuatl (classical orthography, no macrons;
 * regional variants exist, for instance eyi / yei, chicuei / chicueyi). */
export const NAHUATL_NUMBERS: readonly string[] = [
  "ce",
  "ome",
  "yei",
  "nahui",
  "macuilli",
  "chicuace",
  "chicome",
  "chicuei",
  "chiconahui",
  "matlactli",
  "matlactli once",
  "matlactli omome",
  "matlactli omei",
];

function capitalize(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

/** The number 1 to 13 as a word in Nahuatl ("Ce", "Ome", ... "Matlactli Omei"). */
export function nahuatlNumber(n: number): string {
  const i = Math.round(n) - 1;
  if (i < 0 || i >= NAHUATL_NUMBERS.length) throw new RangeError("Mexica year numbers go from 1 to 13, got " + n);
  return NAHUATL_NUMBERS[i].split(" ").map(capitalize).join(" ");
}

export type AztecYear = {
  /** 1 to 13. */
  number: number;
  bearer: YearBearer;
  /** Gregorian year in which this Mexica year began. */
  mexicaYear: number;
  /** "1 Tochtli", "13 Calli"... (numeral + Nahuatl bearer). */
  name: string;
  /** Fully in Nahuatl: "Ce Tochtli", "Matlactli Omei Calli". */
  nahuatlName: string;
};

export type AztecYearOptions = {
  /** Month (1 to 12) and day of the Mexica new year. Default: February 13. */
  newYear?: { month: number; day: number };
};

/** 1519 = 1 Acatl. */
const ANCHOR_YEAR = 1519;
const ANCHOR_BEARER_INDEX = 0; // acatl
const DEFAULT_NEW_YEAR = { month: 2, day: 13 };

function mod(a: number, n: number): number {
  return ((a % n) + n) % n;
}

/** Gregorian year in which the Mexica year containing `date` began. */
export function mexicaYearOf(date: Date, options: AztecYearOptions = {}): number {
  const ny = options.newYear ?? DEFAULT_NEW_YEAR;
  const y = date.getFullYear();
  const m = date.getMonth() + 1;
  const d = date.getDate();
  const beforeNewYear = m < ny.month || (m === ny.month && d < ny.day);
  return beforeNewYear ? y - 1 : y;
}

/** Year name for a Gregorian year number (as a Mexica year start). */
export function aztecYearFromMexicaYear(mexicaYear: number): AztecYear {
  const k = mexicaYear - ANCHOR_YEAR;
  const number = mod(k, 13) + 1;
  const bearer = YEAR_BEARERS[mod(ANCHOR_BEARER_INDEX + k, 4)];
  return {
    number,
    bearer,
    mexicaYear,
    name: `${number} ${YEAR_BEARER_INFO[bearer].nahuatl}`,
    nahuatlName: `${nahuatlNumber(number)} ${YEAR_BEARER_INFO[bearer].nahuatl}`,
  };
}

/** Year name in a locale: "Ce Tochtli" (nah), "1 Rabbit" (en), "1 Lapin" (fr),
 * "1 Conejo" (es). Nahuatl writes the number as a word, the others keep the
 * numeral and translate the bearer. */
export function formatYear(year: AztecYear, locale: Locale = "nah"): string {
  if (locale === "nah") return year.nahuatlName;
  return `${year.number} ${YEAR_BEARER_INFO[year.bearer][locale]}`;
}

/** Year name for any date (default: now). */
export function aztecYear(date: Date = new Date(), options: AztecYearOptions = {}): AztecYear {
  return aztecYearFromMexicaYear(mexicaYearOf(date, options));
}

/** Position of a year in the 52-year cycle, 0 to 51 (0 = 1 Acatl). */
export function cyclePosition(year: AztecYear): number {
  return mod(year.mexicaYear - ANCHOR_YEAR, 52);
}

/** Dots of the number, in rows of at most five, as drawn in the codices. */
export function dotRows(n: number): number[] {
  const rows: number[] = [];
  let left = Math.max(0, Math.min(13, Math.round(n)));
  while (left > 0) {
    rows.push(Math.min(5, left));
    left -= 5;
  }
  return rows;
}
