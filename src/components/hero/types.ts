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
