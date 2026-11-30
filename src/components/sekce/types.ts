import type { Realization } from "@/lib/data";
import type { Lang } from "@/lib/i18n";

/** Výtah z realizace pro koncepty hero: jen to, co se posílá do prohlížeče. */
export type HeroRealization = {
  slug: string;
  place: string;
  title: string;
  areaM2: number;
  dimensions?: string;
  year?: number;
  assemblyDays?: number;
  coords: [number, number];
  photo: string;
  country?: "SK";
};

export type HeroProps = {
  lang: Lang;
  realizations: HeroRealization[];
};

/** Realizace na výkresu v sekci Od výkresu po halu (souřadnice výkresu jsou odměřené z její fotky). */
export const VYKRES_SLUG = "skladova-hala-lhotka-nad-becvou";

export const toSummary = (r: Realization): HeroRealization => ({
  slug: r.slug,
  place: r.place,
  title: r.title,
  areaM2: r.areaM2,
  dimensions: r.dimensions,
  year: r.year,
  assemblyDays: r.assemblyDays,
  coords: r.coords,
  photo: r.photos[0].src,
  country: r.country,
});
