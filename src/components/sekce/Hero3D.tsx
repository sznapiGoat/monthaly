"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { pick, type Lang } from "@/lib/i18n";

// Hero: 3D vizualizace z Blenderu (render/hala.py) podle haly v Lhotce nad Bečvou.
// Nejdřív jednou klip „stavba“ (10 s), pak bez švu smyčka „oblet“ (18 s). Oblet se stahuje až ve chvíli, kdy je
// stavba načtená, 1080p jen na velkých displejích, jinak 720p. Při omezení pohybu jen statický snímek hotové haly.
const V = {
  stavba: { hd: "/video/hala-stavba-1080.mp4", sd: "/video/hala-stavba-720.mp4" },
  oblet: { hd: "/video/hala-oblet-1080.mp4", sd: "/video/hala-oblet-720.mp4" },
};
const POSTER = "/video/hala-start.webp";
const POSTER_DONE = "/video/hala-hotova.webp";

export function Hero3D({ lang }: { lang: Lang }) {
  const t = pick(lang);
  const root = useRef<HTMLDivElement>(null);
  const stavba = useRef<HTMLVideoElement>(null);
  const oblet = useRef<HTMLVideoElement>(null);
  const [size, setSize] = useState<"hd" | "sd" | null>(null);
  const [phase, setPhase] = useState<"stavba" | "oblet">("stavba");
  const [reduced, setReduced] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [inView, setInView] = useState(true);
  const [pageShown, setPageShown] = useState(true);
  const [loadOblet, setLoadOblet] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting));
    if (root.current) io.observe(root.current);
    const onVis = () => setPageShown(!document.hidden);
    document.addEventListener("visibilitychange", onVis);
    // Video se začne stahovat až po načtení stránky, první vykreslení nese plakát.
    // 1080p se vyplatí až na širokém displeji; 720p roztažené na notebook nebo tablet rozdíl nepozná.
    const pickSize = () => setSize(window.matchMedia("(min-width: 1440px)").matches ? "hd" : "sd");
    if (document.readyState === "complete") pickSize();
    else window.addEventListener("load", pickSize, { once: true });
    return () => {
      mq.removeEventListener("change", update);
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("load", pickSize);
    };
  }, []);

  const running = !!size && !reduced && !userPaused && inView && pageShown;

  useEffect(() => {
    const cur = phase === "stavba" ? stavba.current : oblet.current;
    const other = phase === "stavba" ? oblet.current : stavba.current;
    other?.pause();
    if (!cur) return;
    if (running) cur.play().catch(() => {});
    else cur.pause();
  }, [running, phase, size, loadOblet]);

  return (
    <>
      <div ref={root} className="absolute inset-0 -z-10 overflow-hidden">
        <Image src={reduced ? POSTER_DONE : POSTER} alt="" fill preload sizes="100vw" quality={80} className="object-cover" />
        {size && !reduced && (
          <>
            <video
              ref={stavba}
              src={V.stavba[size]}
              muted
              playsInline
              preload="auto"
              onCanPlayThrough={() => setLoadOblet(true)}
              onEnded={() => {
                setLoadOblet(true);
                setPhase("oblet");
              }}
              aria-hidden
              className={`absolute inset-0 h-full w-full object-cover ${phase === "stavba" ? "" : "invisible"}`}
            />
            <video
              ref={oblet}
              src={loadOblet ? V.oblet[size] : undefined}
              muted
              playsInline
              loop
              preload="auto"
              aria-hidden
              className={`absolute inset-0 h-full w-full object-cover ${phase === "oblet" ? "" : "invisible"}`}
            />
          </>
        )}
        {/* Lehká clona vlevo za textem (čitelnost drží hlavně stín písma), vpravo zůstává hala. */}
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgb(22_26_45/0.55)_0%,rgb(22_26_45/0.25)_38%,rgb(22_26_45/0)_62%)] max-md:bg-[linear-gradient(180deg,rgb(22_26_45/0.35)_0%,rgb(22_26_45/0.75)_100%)]" />
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-night/70 to-transparent" />
      </div>

      {/* Popisek: je to vizualizace, ne fotka. A pauza (pohyb delší než 5 s). */}
      <div className="absolute inset-x-0 top-[88px] z-20 md:top-auto md:bottom-[84px]">
        <div className="mx-auto flex w-full max-w-[1240px] items-center justify-end gap-4 px-5 text-[12px] text-white/70 sm:px-8 md:text-[13px]">
          <span className="max-sm:hidden">
            {t("3D vizualizace podle haly v Lhotce nad Bečvou, 15 × 30 × 6 m", "3D vizualizácia podľa haly v Lhotke nad Bečvou, 15 × 30 × 6 m")}
          </span>
          {!reduced && (
            <button
              type="button"
              onClick={() => setUserPaused((v) => !v)}
              aria-pressed={userPaused}
              className="font-semibold text-white/80 underline decoration-white/30 underline-offset-4 hover:text-white"
            >
              {userPaused ? t("Spustit video", "Spustiť video") : t("Pozastavit video", "Pozastaviť video")}
            </button>
          )}
        </div>
      </div>
    </>
  );
}
