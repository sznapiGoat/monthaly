"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { pick, type Lang } from "@/lib/i18n";

// Hero: 3D vizualizace z Blenderu (render/hala.py) podle haly v Lhotce nad Bečvou.
// Od prvního snímku je vidět hotová hala (kontrola klienta 8. 12. 2026). Na počítači se jednou přehraje oblet (18 s)
// a zůstane stát na klidném záběru, na mobilu a při omezení pohybu nic nehraje samo. Stavba (10 s) i následný oblet
// jdou přehrát tlačítkem. 1080p jen na velkých displejích, jinak 720p.
const V = {
  stavba: { hd: "/video/hala-stavba-1080.mp4", sd: "/video/hala-stavba-720.mp4" },
  oblet: { hd: "/video/hala-oblet-1080.mp4", sd: "/video/hala-oblet-720.mp4" },
};
const POSTER_DONE = "/video/hala-hotova.webp";

type Mode = "idle" | "stavba" | "oblet" | "done";

export function Hero3D({ lang }: { lang: Lang }) {
  const t = pick(lang);
  const root = useRef<HTMLDivElement>(null);
  const stavba = useRef<HTMLVideoElement>(null);
  const oblet = useRef<HTMLVideoElement>(null);
  const [size, setSize] = useState<"hd" | "sd" | null>(null);
  const [mode, setMode] = useState<Mode>("idle");
  const [userPaused, setUserPaused] = useState(false);
  const [inView, setInView] = useState(true);
  const [pageShown, setPageShown] = useState(true);
  const [loadOblet, setLoadOblet] = useState(false);
  const [loadStavba, setLoadStavba] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting));
    if (root.current) io.observe(root.current);
    const onVis = () => setPageShown(!document.hidden);
    document.addEventListener("visibilitychange", onVis);
    // Video se začne stahovat až po načtení stránky, první vykreslení nese snímek hotové haly.
    // 1080p se vyplatí až na širokém displeji; 720p roztažené na notebook nebo tablet rozdíl nepozná.
    const start = () => {
      setSize(window.matchMedia("(min-width: 1440px)").matches ? "hd" : "sd");
      const still = window.matchMedia("(max-width: 767px), (prefers-reduced-motion: reduce)").matches;
      if (!still) {
        setLoadOblet(true);
        setMode("oblet");
      }
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("load", start);
    };
  }, []);

  const playing = mode === "stavba" || mode === "oblet";
  const running = playing && !userPaused && inView && pageShown;

  useEffect(() => {
    const cur = mode === "stavba" ? stavba.current : mode === "oblet" ? oblet.current : null;
    const other = mode === "stavba" ? oblet.current : stavba.current;
    other?.pause();
    if (!cur) return;
    if (running) cur.play().catch(() => {});
    else cur.pause();
  }, [running, mode, size, loadOblet, loadStavba]);

  const playBuild = () => {
    setUserPaused(false);
    setLoadStavba(true);
    if (stavba.current) stavba.current.currentTime = 0;
    if (oblet.current) oblet.current.currentTime = 0;
    setMode("stavba");
  };

  return (
    <>
      <div ref={root} className="absolute inset-0 -z-10 overflow-hidden">
        <Image src={POSTER_DONE} alt="" fill preload sizes="100vw" quality={80} className="object-cover" />
        {size && (
          <>
            <video
              ref={stavba}
              src={loadStavba ? V.stavba[size] : undefined}
              muted
              playsInline
              preload="auto"
              onCanPlayThrough={() => setLoadOblet(true)}
              onEnded={() => {
                setLoadOblet(true);
                if (oblet.current) oblet.current.currentTime = 0;
                setMode("oblet");
              }}
              aria-hidden
              className={`absolute inset-0 h-full w-full object-cover ${mode === "stavba" ? "" : "invisible"}`}
            />
            {/* Oblet končí ve stejném záběru, ve kterém začíná: po přehrání na něm video zůstane stát. */}
            <video
              ref={oblet}
              src={loadOblet ? V.oblet[size] : undefined}
              muted
              playsInline
              preload="auto"
              onEnded={() => setMode("done")}
              aria-hidden
              className={`absolute inset-0 h-full w-full object-cover ${mode === "oblet" || mode === "done" ? "" : "invisible"}`}
            />
          </>
        )}
        {/* Lehká clona vlevo za textem (čitelnost drží hlavně stín písma), vpravo zůstává hala. */}
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgb(22_26_45/0.55)_0%,rgb(22_26_45/0.25)_38%,rgb(22_26_45/0)_62%)] max-md:bg-[linear-gradient(180deg,rgb(22_26_45/0.35)_0%,rgb(22_26_45/0.75)_100%)]" />
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-night/70 to-transparent" />
      </div>

      {/* Popisek: je to vizualizace, ne fotka. Při přehrávání pauza, jinak přehrání stavby. */}
      <div className="absolute inset-x-0 top-[88px] z-20 md:top-auto md:bottom-[84px]">
        <div className="mx-auto flex w-full max-w-[1240px] items-center justify-end gap-4 px-5 text-[12px] text-white/70 sm:px-8 md:text-[13px]">
          <span className="max-sm:hidden">
            {t("3D vizualizace podle haly v Lhotce nad Bečvou, 15 × 30 × 6 m", "3D vizualizácia podľa haly v Lhotke nad Bečvou, 15 × 30 × 6 m")}
          </span>
          {size && (
            <button
              type="button"
              onClick={playing ? () => setUserPaused((v) => !v) : playBuild}
              aria-pressed={playing ? userPaused : undefined}
              className="font-semibold text-white/80 underline decoration-white/30 underline-offset-4 hover:text-white"
            >
              {playing
                ? userPaused
                  ? t("Spustit video", "Spustiť video")
                  : t("Pozastavit video", "Pozastaviť video")
                : t("Přehrát stavbu haly", "Prehrať stavbu haly")}
            </button>
          )}
        </div>
      </div>
    </>
  );
}
