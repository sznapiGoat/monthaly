"use client";

import { useMemo, useState } from "react";
import { RealizationsGrid } from "@/components/RealizationsGrid";
import type { Realization, RealizationCategory } from "@/lib/data";
import { pick, type Lang } from "@/lib/i18n";
import { MapaRealizaci } from "./MapaRealizaci";
import { toSummary } from "./types";

// Přehled realizací: seznam s filtry, nebo živá mapa. Mapa je druhý pohled na tatáž data, ne další sekce.
export function RealizaceVypis({
  lang,
  realizations,
  categories,
}: {
  lang: Lang;
  realizations: Realization[];
  categories: { id: RealizationCategory; label: string }[];
}) {
  const t = pick(lang);
  // Výtah pro mapu vzniká až tady z dat seznamu, ať se realizace neposílají do prohlížeče dvakrát.
  const summary = useMemo(() => realizations.map(toSummary), [realizations]);
  const [view, setView] = useState<"seznam" | "mapa">("seznam");
  const views = [
    { id: "seznam" as const, label: t("Seznam", "Zoznam") },
    { id: "mapa" as const, label: t("Mapa", "Mapa") },
  ];

  return (
    <>
      <div role="group" aria-label={t("Zobrazení", "Zobrazenie")} className="mb-8 inline-flex rounded-md border border-line p-1">
        {views.map((v) => (
          <button
            key={v.id}
            type="button"
            aria-pressed={view === v.id}
            onClick={() => setView(v.id)}
            className={`rounded px-5 py-2 text-[14px] font-semibold transition-colors ${
              view === v.id ? "bg-night text-white" : "text-ink hover:text-brand"
            }`}
          >
            {v.label}
          </button>
        ))}
      </div>
      {view === "seznam" ? (
        <RealizationsGrid lang={lang} realizations={realizations} categories={categories} />
      ) : (
        <div className="grid items-center gap-10 rounded-md bg-night p-6 text-white sm:p-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
          <p className="max-w-[40ch] text-[17px] leading-relaxed text-white/75">
            {t(
              "Po celém Česku a na Slovensku, ze sídla v Brně. Výrazné body mají fotky a detail realizace, menší ukazují další místa, kde jsme stavěli.",
              "Po celom Česku a na Slovensku, zo sídla v Brne. Výrazné body majú fotky a detail realizácie, menšie ukazujú ďalšie miesta, kde sme stavali.",
            )}
          </p>
          <MapaRealizaci lang={lang} realizations={summary} />
        </div>
      )}
    </>
  );
}
