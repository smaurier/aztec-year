# aztec-year

Mexica (Aztec) year names for any date. Pure TypeScript, no dependency, tested.

```sh
npm install aztec-year
# or
pnpm add aztec-year
```

```ts
import { aztecYear, formatYear } from "aztec-year";

const year = aztecYear(new Date(2026, 8, 4));
year.name;              // "1 Tochtli"
year.nahuatlName;       // "Ce Tochtli"
formatYear(year, "en"); // "1 Rabbit"
formatYear(year, "fr"); // "1 Lapin"
formatYear(year, "es"); // "1 Conejo"

aztecYear(new Date(1521, 7, 13)).nahuatlName; // "Yei Calli" (the fall of Tenochtitlan)
```

## What it computes

A Mexica year is written with a number from 1 to 13 and one of four **year bearers**:

| Nahuatl | English | Glyph        |
| ------- | ------- | ------------ |
| Tochtli | Rabbit  | rabbit head  |
| Acatl   | Reed    | reed bundle  |
| Tecpatl | Flint   | flint knife  |
| Calli   | House   | house        |

The bearers rotate every year in the order Acatl, Tecpatl, Calli, Tochtli, while the number counts from 1 to 13. Both cycles meet again after 52 years, the *xiuhmolpilli* ("binding of the years").

## Correlation and new year

- 1519, the year Cortes landed, is **1 Acatl**. 1521, the fall of Tenochtitlan, is **3 Calli**. This is the standard correlation (Caso).
- The Mexica year did not begin on January 1st. Following Caso it began in mid February. By default this library switches years on **February 13th**. You can change it:

```ts
aztecYear(new Date(), { newYear: { month: 3, day: 12 } });
```

Dates before 1519 are handled by the same arithmetic. Historians disagree on correlations for earlier periods, so treat those results as the projection of the 1519 anchor, nothing more.

## Nahuatl first

The library can be used entirely in Nahuatl. Numbers 1 to 13 are available as words (classical orthography, without macrons: *ce, ome, yei, nahui, macuilli, chicuace, chicome, chicuei, chiconahui, matlactli, matlactli once, matlactli omome, matlactli omei*), year names are built from them (`nahuatlName`), and `formatYear` defaults to the `nah` locale. Regional spellings exist (*eyi* for *yei*, *chicueyi* for *chicuei*); if you need another orthography, `NAHUATL_NUMBERS` is a plain array to map from.

Glosses for the bearers are provided in Nahuatl, English, French and Spanish (`YEAR_BEARER_INFO`).

## API

```ts
aztecYear(date?: Date, options?): { number, bearer, mexicaYear, name, nahuatlName }
aztecYearFromMexicaYear(year: number): AztecYear
formatYear(year: AztecYear, locale?: "nah" | "en" | "fr" | "es"): string   // "Ce Tochtli" by default
nahuatlNumber(n: number): string             // "Ce" ... "Matlactli Omei"
mexicaYearOf(date: Date, options?): number   // Gregorian year the current Mexica year began
cyclePosition(year: AztecYear): number       // 0 to 51 in the 52-year cycle
dotRows(n: number): number[]                 // dots by rows of five, as drawn in the codices
YEAR_BEARERS, YEAR_BEARER_INFO, NAHUATL_NUMBERS, LOCALES
```

## Why

Built for [nahual.fr](https://nahual.fr), where the fire serpent Xiuhcoatl carries the year sign on its tail and shows the current Mexica year, computed in the visitor's browser. It felt worth sharing as a standalone piece.

## Not included (yet)

The 260-day *tonalpohualli* (day signs and numbers) and the 365-day *xiuhpohualli* months. Contributions welcome.

## Licence

MIT.
