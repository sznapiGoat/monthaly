"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { pick, type Lang } from "@/lib/i18n";

// Koncept: místo renderu stock záběr montáže ocelové konstrukce (Pexels 33893660, David Pickup, licence Pexels).
// Upravený do barev MontHaly přes render/stock.py, přes něj zrnitost a viněta jako u @blazek.design.
// Není to stavba MontHaly, proto žádný popisek, který by z něj dělal realizaci.
const V = { hd: "/video/stock-montaz-1080.mp4", sd: "/video/stock-montaz-720.mp4" };
const POSTER = "/video/stock-montaz.webp";

export function HeroStock({ lang }: { lang: Lang }) {
  const t = pick(lang);
  const root = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [size, setSize] = useState<"hd" | "sd" | null>(null);
  const [reduced, setReduced] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    if (root.current) io.observe(root.current);
    const pickSize = () => setSize(window.matchMedia("(max-width: 768px)").matches ? "sd" : "hd");
    if (document.readyState === "complete") pickSize();
    else window.addEventListener("load", pickSize, { once: true });
    return () => {
      mq.removeEventListener("change", update);
      io.disconnect();
      window.removeEventListener("load", pickSize);
    };
  }, []);

  const running = !!size && !reduced && !userPaused && visible;

  useEffect(() => {
    if (running) video.current?.play().catch(() => {});
    else video.current?.pause();
  }, [running, size]);

  return (
    <>
      <div ref={root} className="absolute inset-0 -z-10 overflow-hidden bg-night">
        <Image src={POSTER} alt="" fill priority sizes="100vw" quality={80} className="object-cover" />
        {size && !reduced && (
          <video
            ref={video}
            src={V[size]}
            muted
            playsInline
            loop
            preload="auto"
            aria-hidden
            className="absolute inset-0 h-full w-full object-cover"
          />
        )}
        {/* Video se rozpouští do tmy: viněta, clona za textem a zrnitost. */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_75%_70%_at_68%_55%,transparent_30%,rgb(22_26_45/0.85)_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgb(22_26_45/0.75)_0%,rgb(22_26_45/0.35)_45%,rgb(22_26_45/0)_70%)] max-md:bg-[linear-gradient(180deg,rgb(22_26_45/0.3)_0%,rgb(22_26_45/0.8)_100%)]" />
        <div className="hero-grain absolute inset-0" />
      </div>

      {!reduced && (
        <div className="absolute inset-x-0 top-[88px] z-20 md:top-auto md:bottom-[84px]">
          <div className="mx-auto flex w-full max-w-[1240px] justify-end px-5 text-[12px] sm:px-8 md:text-[13px]">
            <button
              type="button"
              onClick={() => setUserPaused((v) => !v)}
              aria-pressed={userPaused}
              className="font-semibold text-white/80 underline decoration-white/30 underline-offset-4 hover:text-white"
            >
              {userPaused ? t("Spustit video", "Spustiť video") : t("Pozastavit video", "Pozastaviť video")}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
