"use client";

import Image from "next/image";
import { useEffect, useState, useSyncExternalStore } from "react";
import { pick, type Lang } from "@/lib/i18n";

// Hero ze skutečných realizací místo 3D vizualizace (bratr pana Chalupky 9. 12. 2026: hala uprostřed pole
// nevypadá jako jejich stavby a otáčení ruší). Dokud nebude video z dronu, dvě varianty k porovnání:
// výchozí jedna fotka s pomalým přiblížením, ?hero=prolinani prolínání tří hlavních účelů. Po rozhodnutí přepínač pryč.
const SLIDES = [
  { src: "/foto/lhotka.webp", cs: "Skladová hala v Lhotce nad Bečvou, 15 × 30 × 6 m", sk: "Skladová hala v Lhotke nad Bečvou, 15 × 30 × 6 m" },
  { src: "/foto/sportovni-hala-nymburk.webp", cs: "Zastřešené kluziště v Nymburku", sk: "Zastrešené klzisko v Nymburku" },
  { src: "/foto/jezdecka-hala-lojovice.webp", cs: "Jezdecká hala v Lojovicích, 1 378 m²", sk: "Jazdecká hala v Lojoviciach, 1 378 m²" },
];
const STEP_MS = 7000;
const REDUCED = "(prefers-reduced-motion: reduce)";

// Přepínač varianty jen pro porovnání na náhledu; stránka zůstává statická, na serveru výchozí varianta.
const noSubscribe = () => () => {};
const isFade = () => new URLSearchParams(window.location.search).get("hero") === "prolinani";
const onMotionChange = (cb: () => void) => {
  const mq = window.matchMedia(REDUCED);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};
const canMove = () => !window.matchMedia(REDUCED).matches;

export function HeroFoto({ lang }: { lang: Lang }) {
  const t = pick(lang);
  const fade = useSyncExternalStore(noSubscribe, isFade, () => false);
  const moving = useSyncExternalStore(onMotionChange, canMove, () => true);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (!fade || paused || !moving) return;
    const id = setInterval(() => setActive((i) => (i + 1) % SLIDES.length), STEP_MS);
    return () => clearInterval(id);
  }, [fade, paused, moving]);

  const slides = fade ? SLIDES : SLIDES.slice(0, 1);

  return (
    <>
      <div className="absolute inset-0 -z-10 overflow-hidden bg-night">
        {slides.map((s, i) => (
          <div
            key={s.src}
            aria-hidden
            className={`absolute inset-0 transition-opacity duration-[1200ms] ease-out ${i === active ? "opacity-100" : "opacity-0"}`}
          >
            <Image
              // Klíč podle aktivního snímku: přiblížení začne znovu pokaždé, když se snímek objeví.
              key={i === active ? `on-${active}` : "off"}
              src={s.src}
              alt=""
              fill
              preload={i === 0}
              sizes="100vw"
              quality={85}
              className={`object-cover ${i === active && moving ? (fade ? "hero-zoom-fast" : "hero-zoom") : ""} ${paused ? "[animation-play-state:paused]" : ""}`}
            />
          </div>
        ))}
        {/* Clona vlevo za textem, na mobilu odspodu; fotky jsou světlejší než dřívější vizualizace. */}
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgb(22_26_45/0.7)_0%,rgb(22_26_45/0.4)_42%,rgb(22_26_45/0.05)_70%)] max-md:bg-[linear-gradient(180deg,rgb(22_26_45/0.45)_0%,rgb(22_26_45/0.8)_100%)]" />
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-night/70 to-transparent" />
      </div>

      {/* Popisek: kde fotka vznikla. U prolínání pauza (pohyb delší než 5 s). */}
      <div className="absolute inset-x-0 top-[88px] z-20 md:top-auto md:bottom-[84px]">
        <div className="mx-auto flex w-full max-w-[1240px] items-center justify-end gap-4 px-5 text-[12px] text-white/75 sm:px-8 md:text-[13px]">
          <span className="max-sm:hidden" aria-live={fade ? "polite" : undefined}>
            {t(slides[active].cs, slides[active].sk)}
          </span>
          {fade && moving && (
            <button
              type="button"
              onClick={() => setPaused((v) => !v)}
              aria-pressed={paused}
              className="font-semibold text-white/80 underline decoration-white/30 underline-offset-4 hover:text-white"
            >
              {paused ? t("Spustit prolínání", "Spustiť prelínanie") : t("Pozastavit prolínání", "Pozastaviť prelínanie")}
            </button>
          )}
        </div>
      </div>
    </>
  );
}
