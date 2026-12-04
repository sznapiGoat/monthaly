"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { localize, pick } from "@/lib/i18n";
import { czPath, mapBox, project, skPath } from "@/lib/map-shapes";
import { Sheet, StampCell } from "./Sheet";
import type { HeroProps } from "./types";

// Živá mapa: skutečné realizace z dat se po jedné rozsvěcují, u každé fotka a plocha.
const STEP_MS = 3600;
const seat = project([49.195, 16.608]);

export function MapaRealizaci({ lang, realizations }: HeroProps) {
  const t = pick(lang);
  // Od největších: první, co člověk uvidí, jsou velké haly.
  const list = useMemo(() => [...realizations].sort((a, b) => b.areaM2 - a.areaM2), [realizations]);
  const points = useMemo(() => list.map((r) => ({ ...r, ...project(r.coords) })), [list]);
  const total = realizations.reduce((s, r) => s + r.areaM2, 0);
  const sk = realizations.filter((r) => r.country === "SK").length;
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [onScreen, setOnScreen] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  // Další realizace (a její fotka) se načítá jen, když mapa je vidět a záložka je otevřená.
  useEffect(() => {
    const el = box.current;
    if (!el) return;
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
    if (paused || !onScreen || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setActive((i) => (i + 1) % points.length), STEP_MS);
    return () => clearInterval(id);
  }, [paused, onScreen, points.length]);

  const a = points[active];
  const left = a.x > mapBox.width * 0.62;

  return (
    <Sheet
      stamp={
        <div className="grid grid-cols-3">
          <StampCell label={t("Realizací", "Realizácií")} className="border-r border-white/20">
            {realizations.length}
          </StampCell>
          <StampCell label={t("Plocha hal celkem", "Plocha hál celkom")} className="border-r border-white/20">
            {total.toLocaleString("cs-CZ")} m²
          </StampCell>
          <StampCell label={t("Z toho Slovensko", "Z toho Slovensko")}>{sk}</StampCell>
        </div>
      }
    >
      <div ref={box} className="relative px-3 pb-3 pt-5 sm:px-6" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
        <svg viewBox={`-20 -20 ${mapBox.width + 40} ${mapBox.height + 40}`} className="h-auto w-full overflow-visible" aria-hidden>
          <path d={czPath} className="fill-deep stroke-line-dark" strokeWidth={2} strokeLinejoin="round" />
          <path d={skPath} className="fill-deep stroke-line-dark" strokeWidth={2} strokeLinejoin="round" />
          <circle cx={seat.x} cy={seat.y} r={16} fill="none" stroke="#ffffff" strokeOpacity={0.6} strokeWidth={2.5} />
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
          <g key={a.slug} className="map-ping" style={{ transformOrigin: `${a.x}px ${a.y}px` }}>
            <circle cx={a.x} cy={a.y} r={22} fill="none" stroke="#1bafff" strokeWidth={2.5} />
          </g>
          {/* Vodicí čára od bodu ke štítku. */}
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
        </svg>

        {/* Karta aktivní realizace. */}
        <Link
          key={`c-${a.slug}`}
          href={localize(lang, `/realizace/${a.slug}`)}
          className="map-card group relative mt-3 flex w-full gap-3 border border-white/20 bg-night/85 p-2 backdrop-blur-sm sm:absolute sm:bottom-5 sm:left-6 sm:mt-0 sm:w-[min(300px,calc(100%-24px))]"
        >
          <span className="relative block h-[68px] w-[90px] shrink-0 overflow-hidden">
            <Image src={a.photo} alt="" fill sizes="90px" className="object-cover" />
          </span>
          <span className="min-w-0 text-[12px] leading-snug">
            <span className="block truncate font-semibold text-white">{a.title}</span>
            <span className="block text-white/65">
              {a.areaM2.toLocaleString("cs-CZ")} m²
              {a.assemblyDays
                ? ` · ${t("montáž", "montáž")} ${a.assemblyDays} ${a.assemblyDays === 1 ? t("den", "deň") : a.assemblyDays < 5 ? t("dny", "dni") : t("dnů", "dní")}`
                : ""}
            </span>
            <span className="mt-1 block text-azure underline decoration-azure/40 underline-offset-4 group-hover:decoration-azure">
              {t("Detail realizace", "Detail realizácie")}
            </span>
          </span>
        </Link>
      </div>
    </Sheet>
  );
}
