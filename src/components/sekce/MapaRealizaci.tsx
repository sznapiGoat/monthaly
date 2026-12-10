"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { company } from "@/lib/company";
import { days, localize, pick } from "@/lib/i18n";
import { czPath, mapBox, project, skPath } from "@/lib/map-shapes";
import { buildPlaces } from "@/lib/mista";
import { Sheet, StampCell } from "./Sheet";
import type { HeroProps } from "./types";

// Živá mapa: skutečné realizace z dat se po jedné rozsvěcují, u každé fotka a plocha.
const STEP_MS = 3600;
// Obec bez diakritiky a velikosti písmen, ať „Černá hora“ ze seznamu sedí na „Černá Hora“ v realizacích.
const norm = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

export function MapaRealizaci({ lang, realizations }: HeroProps) {
  const t = pick(lang);
  // Od největších: první, co člověk uvidí, jsou velké haly.
  const list = useMemo(() => [...realizations].sort((a, b) => b.areaM2 - a.areaM2), [realizations]);
  const points = useMemo(() => list.map((r) => ({ ...r, ...project(r.coords) })), [list]);
  // Místa ze seznamu klienta, která ještě nemají realizaci: menší body bez odkazu a bez karty.
  const others = useMemo(() => {
    const known = new Set(realizations.map((r) => norm(r.place)));
    return buildPlaces.filter((p) => !known.has(norm(p.place))).map((p) => ({ ...p, ...project(p.coords) }));
  }, [realizations]);
  const [active, setActive] = useState(0);
  const [hover, setHover] = useState<number | null>(null);
  // Střídání stojí pod myší, při fokusu uvnitř mapy a po zastavení tlačítkem (WCAG 2.2.2, i pro klávesnici a dotyk).
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [stopped, setStopped] = useState(false);
  const [motionOk, setMotionOk] = useState(false);
  const paused = hovered || focused || stopped;
  const [onScreen, setOnScreen] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  // Další realizace (a její fotka) se načítá jen, když mapa je vidět a záložka je otevřená.
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    setMotionOk(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    let inView = false;
    const update = () => setOnScreen(inView && !document.hidden);
    const io = new IntersectionObserver(([e]) => {
      inView = e.isIntersecting;
      update();
    });
    io.observe(el);
    document.addEventListener("visibilitychange", update);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  useEffect(() => {
    if (paused || !onScreen || !motionOk) return;
    const id = setInterval(() => setActive((i) => (i + 1) % points.length), STEP_MS);
    return () => clearInterval(id);
  }, [paused, onScreen, motionOk, points.length]);

  const a = points[active];
  const left = a.x > mapBox.width * 0.62;

  return (
    <Sheet
      stamp={
        // Počty jen zaokrouhleně (company.realizations, company.placesSk), přesná čísla klient nechce.
        <div className="grid grid-cols-2">
          <StampCell label={t("Realizací", "Realizácií")} className="border-r border-white/20">
            {company.realizations}
          </StampCell>
          <StampCell label={t("Míst na Slovensku", "Miest na Slovensku")}>{company.placesSk}</StampCell>
        </div>
      }
    >
      <div
        ref={box}
        className="relative px-3 pb-3 pt-5 sm:px-6"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setFocused(true)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false);
        }}
      >
        <div className="mb-2 flex flex-wrap items-center justify-end gap-x-5 gap-y-1 text-[12px] text-white/65">
          {motionOk && (
            <button
              type="button"
              onClick={() => setStopped((v) => !v)}
              aria-pressed={stopped}
              className="mr-auto font-semibold text-white/80 underline decoration-white/30 underline-offset-4 hover:text-white"
            >
              {stopped ? t("Spustit střídání", "Spustiť striedanie") : t("Zastavit střídání", "Zastaviť striedanie")}
            </button>
          )}
          <span className="inline-flex items-center gap-1.5">
            <span className="size-2.5 rounded-full bg-azure" aria-hidden />
            {t("Realizace s fotkami", "Realizácie s fotkami")}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="size-2 rounded-full bg-white/40" aria-hidden />
            {t("Další místa, kde jsme stavěli", "Ďalšie miesta, kde sme stavali")}
          </span>
        </div>
        <svg viewBox={`-20 -20 ${mapBox.width + 40} ${mapBox.height + 40}`} className="h-auto w-full overflow-visible" aria-hidden>
          <path d={czPath} className="fill-deep stroke-line-dark" strokeWidth={2} strokeLinejoin="round" />
          <path d={skPath} className="fill-deep stroke-line-dark" strokeWidth={2} strokeLinejoin="round" />
          {others.map((p, i) => (
            <g key={p.place} onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)}>
              <circle cx={p.x} cy={p.y} r={14} fill="transparent" />
              <circle cx={p.x} cy={p.y} r={hover === i ? 6 : 4.5} className={`transition-[r] duration-200 ${hover === i ? "fill-white" : "fill-white/40"}`} />
            </g>
          ))}
          {points.map((p, i) => (
            <circle
              key={p.slug}
              cx={p.x}
              cy={p.y}
              r={i === active ? 9 : 6}
              className={`cursor-pointer transition-[r,fill-opacity] duration-300 ${i === active ? "fill-azure" : "fill-azure/45 hover:fill-azure"}`}
              onMouseEnter={() => setActive(i)}
            />
          ))}
          {hover !== null && (
            <text
              x={others[hover].x}
              y={others[hover].y - 16}
              textAnchor="middle"
              paintOrder="stroke"
              strokeWidth={6}
              className="pointer-events-none fill-white stroke-night text-[22px] font-semibold"
            >
              {others[hover].place}
            </text>
          )}
          <g key={a.slug} className="map-ping" style={{ transformOrigin: `${a.x}px ${a.y}px` }}>
            <circle cx={a.x} cy={a.y} r={22} fill="none" stroke="#1bafff" strokeWidth={2.5} />
          </g>
          {/* Vodicí čára a štítek aktivní realizace, schované, když je myš na jiném místě. */}
          {hover === null && (
            <>
              <path
                key={`l-${a.slug}`}
                d={`M${a.x} ${a.y} L${a.x + (left ? -60 : 60)} ${a.y - 60} L${a.x + (left ? -150 : 150)} ${a.y - 60}`}
                fill="none"
                stroke="#ffffff"
                strokeOpacity={0.7}
                strokeWidth={1.8}
                pathLength={1}
                className="map-leader"
              />
              <text
                key={`t-${a.slug}`}
                x={a.x + (left ? -158 : 158)}
                y={a.y - 52}
                textAnchor={left ? "end" : "start"}
                className="map-label fill-white text-[26px] font-semibold"
              >
                {a.place}
              </text>
            </>
          )}
        </svg>

        {/* Karta aktivní realizace. Odkaz zůstává stejný prvek (fokus z klávesnice nespadne), při změně se odkryje jen obsah. */}
        <Link
          href={localize(lang, `/realizace/${a.slug}`)}
          className="group relative mt-3 flex w-full border border-white/20 bg-night/85 p-2 backdrop-blur-sm sm:absolute sm:bottom-5 sm:left-6 sm:mt-0 sm:w-[min(300px,calc(100%-24px))]"
        >
          <span key={a.slug} className="map-card flex min-w-0 flex-1 gap-3">
            <span className="relative block h-[68px] w-[90px] shrink-0 overflow-hidden">
              <Image src={a.photo} alt="" fill sizes="90px" className="object-cover" />
            </span>
            <span className="min-w-0 text-[12px] leading-snug">
              <span className="line-clamp-2 font-semibold leading-snug text-white">{a.title}</span>
              <span className="block text-white/65">
                {a.areaM2.toLocaleString("cs-CZ")} m²
                {a.assemblyDays ? ` · ${t("montáž", "montáž")} ${days(lang, a.assemblyDays)}` : ""}
              </span>
              <span className="mt-1 block text-azure underline decoration-azure/40 underline-offset-4 group-hover:decoration-azure">
                {t("Detail realizace", "Detail realizácie")}
              </span>
            </span>
          </span>
        </Link>
      </div>
    </Sheet>
  );
}
