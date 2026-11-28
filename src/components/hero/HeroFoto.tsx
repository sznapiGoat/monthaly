"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { localize, pick } from "@/lib/i18n";
import { FullLayout, HeroText } from "./HeroText";
import type { HeroProps } from "./types";

// Živá fotka (2,5D): fotka z Litvínova rozdělená na oblohu a popředí (public/foto/hero/vrstvy).
// Mraky za halou pomalu plují, vrstvy se posouvají podle myši a scrollu. Obsah fotky se nemění.
const SLUG = "skladova-hala-litvinov";

export function HeroFoto({ lang, realizations }: HeroProps) {
  const t = pick(lang);
  const r = realizations.find((x) => x.slug === SLUG)!;
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current!;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let tx = 0, ty = 0, x = 0, y = 0, sc = 0, raf = 0;
    const fine = window.matchMedia("(pointer: fine)").matches;
    const onMove = (e: PointerEvent) => {
      tx = (e.clientX / window.innerWidth) * 2 - 1;
      ty = (e.clientY / window.innerHeight) * 2 - 1;
    };
    const tick = (now: number) => {
      // Na dotyku jemné samovolné pohupování místo myši.
      if (!fine) {
        tx = Math.sin(now / 4200) * 0.6;
        ty = Math.cos(now / 5300) * 0.4;
      }
      x += (tx - x) * 0.05;
      y += (ty - y) * 0.05;
      sc = Math.min(window.scrollY / window.innerHeight, 1);
      el.style.setProperty("--mx", x.toFixed(4));
      el.style.setProperty("--my", y.toFixed(4));
      el.style.setProperty("--sc", sc.toFixed(4));
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <>
      <div ref={root} className="foto-25d absolute inset-0 -z-10 overflow-hidden">
        <div className="foto-sky absolute inset-0">
          <div className="foto-drift absolute inset-0">
            <Image src="/foto/hero/vrstvy/litvinov-obloha.webp" alt="" fill priority sizes="110vw" className="object-cover" />
          </div>
        </div>
        <div className="foto-fg absolute inset-0">
          <Image
            src="/foto/hero/vrstvy/litvinov-popredi.webp"
            alt={t("Bílá skladová hala v Litvínově na mokrém asfaltu", "Biela skladová hala v Litvínove na mokrom asfalte")}
            fill
            priority
            sizes="106vw"
            className="object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgb(22_26_45/0.86)_0%,rgb(22_26_45/0.62)_40%,rgb(22_26_45/0.1)_75%)] max-md:bg-[linear-gradient(180deg,rgb(22_26_45/0.45)_0%,rgb(22_26_45/0.8)_100%)]" />
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-night/50 to-transparent" />
      </div>

      <FullLayout text={<HeroText lang={lang} />} />

      <Link
        href={localize(lang, `/realizace/${r.slug}`)}
        className="hero-in absolute bottom-[88px] right-8 z-20 hidden border border-white/30 bg-night/60 px-3 py-2 text-[12px] leading-snug text-white/80 backdrop-blur-sm [animation-delay:500ms] hover:text-white lg:block"
      >
        <span className="block font-semibold text-white">{r.title}</span>
        {r.dimensions} · {r.areaM2.toLocaleString("cs-CZ")} m² · {r.year}
      </Link>
    </>
  );
}
