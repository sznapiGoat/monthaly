"use client";

import { useEffect, useRef, useState } from "react";
import { RealizationCard } from "@/components/Cards";
import type { Realization, RealizationCategory } from "@/lib/data";
import { pick, type Lang } from "@/lib/i18n";
import { btn } from "@/lib/ui";

// Na mobilu se seznam odkrývá po 12, ať není stránka nekonečná. Všechny haly zůstávají v HTML (vyhledávače)
// a od 640 px jsou vidět rovnou. Počet drží i po návratu z detailu, dokud se web nenačte znovu.
const STEP = 12;
let lastShown = STEP;

function Filters<T extends string>({
  options,
  value,
  onChange,
  allLabel,
  groupLabel,
}: {
  options: { id: T; label: string }[];
  value: T | "all";
  onChange: (v: T | "all") => void;
  allLabel: string;
  groupLabel: string;
}) {
  const all = [{ id: "all" as const, label: allLabel }, ...options];
  return (
    <div className="border-b border-line pb-5">
      <div role="group" aria-label={groupLabel} className="-mx-1 flex flex-wrap gap-2">
        {all.map((o) => (
          <button
            key={o.id}
            type="button"
            aria-pressed={value === o.id}
            onClick={() => onChange(o.id)}
            className={`mx-1 rounded-md border px-4 py-2 text-[14px] font-semibold transition-colors ${
              value === o.id ? "border-brand bg-brand text-white" : "border-line text-ink hover:border-brand"
            }`}
          >
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}

// Seznam a kategorie přicházejí ze serveru už v jazyce stránky.
export function RealizationsGrid({
  lang,
  realizations,
  categories,
}: {
  lang: Lang;
  realizations: Realization[];
  categories: { id: RealizationCategory; label: string }[];
}) {
  const t = pick(lang);
  const [cat, setCat] = useState<RealizationCategory | "all">("all");
  const [shown, setShown] = useState(() => lastShown);
  const focusAt = useRef<number | null>(null);
  const grid = useRef<HTMLUListElement>(null);
  const show = (n: number) => {
    lastShown = n;
    setShown(n);
  };

  // Po „Další realizace“ přejde fokus na první nově odkrytou halu, stránka přitom neposkočí.
  useEffect(() => {
    if (focusAt.current === null) return;
    grid.current?.children[focusAt.current]?.querySelector("a")?.focus({ preventScroll: true });
    focusAt.current = null;
  }, [shown]);

  const list = cat === "all" ? realizations : realizations.filter((r) => r.category === cat);
  return (
    <>
      <h2 className="sr-only">{t("Seznam realizací", "Zoznam realizácií")}</h2>
      <Filters
        options={categories}
        value={cat}
        onChange={(v) => {
          setCat(v);
          show(STEP);
        }}
        allLabel={t("Všechny realizace", "Všetky realizácie")}
        groupLabel={t("Filtr", "Filter")}
      />
      <ul ref={grid} className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((r, i) => (
          <li key={r.slug} className={i >= shown ? "max-sm:hidden" : undefined}>
            <RealizationCard lang={lang} item={r} eager={i < 3} />
          </li>
        ))}
      </ul>
      {list.length > shown && (
        <div className="mt-12 sm:hidden">
          <button
            type="button"
            onClick={() => {
              focusAt.current = shown;
              show(shown + STEP);
            }}
            className={`${btn.ghost} w-full`}
          >
            {t("Další realizace", "Ďalšie realizácie")} ({list.length - shown})
          </button>
        </div>
      )}
    </>
  );
}
