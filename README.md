# aztec-year

Mexica (Aztec) year names for any date. Pure TypeScript, no dependency, tested.

```ts
import { aztecYear } from "aztec-year";

aztecYear(new Date(2026, 8, 4)).name; // "1 Tochtli"
aztecYear(new Date(1521, 7, 13)).name; // "3 Calli" (the fall of Tenochtitlan)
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

## API

```ts
aztecYear(date?: Date, options?): { number, bearer, mexicaYear, name }
aztecYearFromMexicaYear(year: number): AztecYear
mexicaYearOf(date: Date, options?): number   // Gregorian year the current Mexica year began
cyclePosition(year: AztecYear): number       // 0 to 51 in the 52-year cycle
dotRows(n: number): number[]                 // dots by rows of five, as drawn in the codices
YEAR_BEARERS, YEAR_BEARER_INFO               // names and glosses (en, fr, es)
```

## Why

Built for [nahual.fr](https://nahual.fr), where the fire serpent Xiuhcoatl carries the year sign on its tail and shows the current Mexica year, computed in the visitor's browser. It felt worth sharing as a standalone piece.

## Not included (yet)

The 260-day *tonalpohualli* (day signs and numbers) and the 365-day *xiuhpohualli* months. Contributions welcome.

## Licence

MIT.
