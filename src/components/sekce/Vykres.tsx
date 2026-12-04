"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { days, localize, pick, type Lang } from "@/lib/i18n";
import { Sheet, StampCell } from "./Sheet";
import type { HeroRealization } from "./types";

// Výkres → hala (úvod sekce Realizace): obrys skutečné haly z Lhotky nad Bečvou se nakreslí jako technický výkres
// a pak se pod ním objeví fotka. Souřadnice jsou odměřené z fotky lhotka.webp (1600 × 1200),
// zadní hrany dopočtené z úběžníku. Kóty odpovídají rozměrům z dat (15 × 30 m).

const VP = [198.7, 694.7] as const;
const K = 0.374; // poměr zadní stěny k přední (perspektiva)
type P = readonly [number, number];
const back = (p: P): P => [VP[0] + (p[0] - VP[0]) * K, VP[1] + (p[1] - VP[1]) * K];
const at = (p: P, f: number): P => [VP[0] + (p[0] - VP[0]) * f, VP[1] + (p[1] - VP[1]) * f];

const FLB: P = [320, 833.3];
const FLT: P = [342.7, 400];
const AP: P = [850.7, 290.7];
const FRT: P = [1186.7, 496];
const FRB: P = [1190.7, 797.3];
const BLB = back(FLB);
const BLT = back(FLT);
const BAP = back(AP);
const BRT = back(FRT);
const BRB = back(FRB);

const d = (...pts: P[]) => "M" + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(" L");

// Rámy po 5 m na boční stěně (30 m = 6 polí), hloubka v perspektivě 1 / z.
const frames = [1, 2, 3, 4, 5].map((i) => {
  const f = 1 / (1 + (i / 6) * (1 / K - 1));
  return d(at(FLB, f), at(FLT, f));
});

// Viditelné hrany v pořadí kreslení: [cesta, zpoždění v s].
const visible: [string, number][] = [
  [d(FLB, FRB), 0],
  [d(FLB, FLT), 0.25],
  [d(FRB, FRT), 0.25],
  [d(FLT, FRT), 0.5],
  [d(FLT, AP, FRT), 0.75],
  [d(FLB, BLB), 0.9],
  [d(FLT, BLT), 0.9],
  [d(BLB, BLT), 1.25],
  ...frames.map((f, i): [string, number] => [f, 1.3 + i * 0.08]),
  [d([716, 517], [963, 537], [963, 800], [716, 811], [716, 517]), 1.4],
  [d([608, 819], [608, 676], [679, 676], [679, 816]), 1.55],
];

// Skryté hrany (čárkovaně, jako na výkresu).
const hidden = [d(AP, BAP), d(BLT, BAP, BRT), d(BLB, BRB)];

// Kóty: šířka podél přední hrany, délka podél boční.
const off = 58;
const W1: P = [FLB[0], FLB[1] + off];
const W2: P = [FRB[0], FRB[1] + off];
const side = [BLB[0] - FLB[0], BLB[1] - FLB[1]];
const len = Math.hypot(side[0], side[1]);
const n = [side[1] / len, -side[0] / len]; // kolmice ven, doleva dolů od boční stěny
const L1: P = [FLB[0] + n[0] * off, FLB[1] + n[1] * off];
const L2: P = [BLB[0] + n[0] * off, BLB[1] + n[1] * off];
const tick = (p: P) => d([p[0] - 9, p[1] + 9], [p[0] + 9, p[1] - 9]);
const wAngle = (Math.atan2(FRB[1] - FLB[1], FRB[0] - FLB[0]) * 180) / Math.PI;

/** Výkresový list: kreslit se začne, až list vjede do obrazu. */
export function VykresSheet({ lang, item: r }: { lang: Lang; item: HeroRealization }) {
  const t = pick(lang);
  const [run, setRun] = useState(0);
  const [started, setStarted] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setStarted(true);
          io.disconnect();
        }
      },
      { threshold: 0.45 },
    );
    if (box.current) io.observe(box.current);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={box}>
      <Sheet
        stamp={
          <div className="grid grid-cols-2 sm:grid-cols-[1.6fr_1fr_1fr_auto]">
            <StampCell label={t("Realizace", "Realizácia")} className="border-r border-white/20 max-sm:col-span-2 max-sm:border-b max-sm:border-r-0">
              {r.title}
            </StampCell>
            <StampCell label={t("Rozměry", "Rozmery")} className="border-r border-white/20">
              {r.dimensions}
            </StampCell>
            <StampCell label={t("Montáž", "Montáž")} className="sm:border-r sm:border-white/20">
              {r.assemblyDays ? `${days(lang, r.assemblyDays)} · ` : ""}{r.year}
            </StampCell>
            <div className="flex items-center gap-4 px-3 py-2 max-sm:col-span-2 max-sm:border-t max-sm:border-white/20">
              <Link
                href={localize(lang, `/realizace/${r.slug}`)}
                className="font-semibold text-azure underline decoration-azure/40 underline-offset-4 hover:decoration-azure"
              >
                {t("Detail", "Detail")}
              </Link>
              <button
                type="button"
                onClick={() => setRun((v) => v + 1)}
                className="text-white/60 underline decoration-white/30 underline-offset-4 hover:text-white"
              >
                {t("Znovu", "Znovu")}
              </button>
            </div>
          </div>
        }
      >
        <div key={run} className={`vk relative aspect-[4/3] overflow-hidden ${started ? "" : "vk-wait"}`}>
          {/* Podklad výkresu, než se objeví fotka. */}
          <div
            aria-hidden
            className="absolute inset-0 opacity-[0.12]"
            style={{
              backgroundImage: "linear-gradient(to right, #8fd6ff 1px, transparent 1px), linear-gradient(to bottom, #8fd6ff 1px, transparent 1px)",
              backgroundSize: "40px 40px",
            }}
          />
          <Image
            src={r.photo}
            alt={t(
              "Skladová hala s tmavým plechovým opláštěním v Lhotce nad Bečvou při západu slunce",
              "Skladová hala s tmavým plechovým opláštením v Lhotke nad Bečvou pri západe slnka",
            )}
            fill
            sizes="(min-width: 1024px) 700px, 100vw"
            className="vk-photo object-cover"
          />
          <svg viewBox="0 0 1600 1200" preserveAspectRatio="xMidYMid slice" className="vk-drawing absolute inset-0 h-full w-full" aria-hidden>
            <g fill="none" stroke="#1bafff" strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round">
              {visible.map(([path, delay]) => (
                <path key={path} d={path} pathLength={1} className="vk-line" style={{ animationDelay: `${delay}s` }} />
              ))}
            </g>
            <g fill="none" stroke="#8fd6ff" strokeWidth={2.4} strokeDasharray="14 12" className="vk-hidden">
              {hidden.map((path) => (
                <path key={path} d={path} />
              ))}
            </g>
            <g className="vk-fade" style={{ animationDelay: "2s" }} stroke="#ffffff" strokeWidth={2} fill="none">
              <path d={d(FLB, [W1[0], W1[1] + 12])} strokeOpacity={0.5} />
              <path d={d(FRB, [W2[0], W2[1] + 12])} strokeOpacity={0.5} />
              <path d={d(W1, W2)} />
              <path d={tick(W1)} strokeWidth={3} />
              <path d={tick(W2)} strokeWidth={3} />
              <path d={d(FLB, [L1[0] + n[0] * 12, L1[1] + n[1] * 12])} strokeOpacity={0.5} />
              <path d={d(BLB, [L2[0] + n[0] * 12, L2[1] + n[1] * 12])} strokeOpacity={0.5} />
              <path d={d(L1, L2)} />
              <path d={tick(L1)} strokeWidth={3} />
              <path d={tick(L2)} strokeWidth={3} />
            </g>
            <g className="vk-fade font-mono" style={{ animationDelay: "2.2s" }} fill="#ffffff" fontSize={34}>
              <text
                x={(W1[0] + W2[0]) / 2}
                y={(W1[1] + W2[1]) / 2 - 14}
                textAnchor="middle"
                transform={`rotate(${wAngle} ${(W1[0] + W2[0]) / 2} ${(W1[1] + W2[1]) / 2})`}
              >
                15 000
              </text>
              <text x={(L1[0] + L2[0]) / 2 + n[0] * 22} y={(L1[1] + L2[1]) / 2 + n[1] * 22 + 12} textAnchor="end">
                30 000
              </text>
            </g>
          </svg>
        </div>
      </Sheet>
    </div>
  );
}
