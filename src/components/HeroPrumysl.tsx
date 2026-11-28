"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { pick, type Lang } from "@/lib/i18n";

// Koncept hero ve stylu Průmysl (design systém Kalvio): jeden efekt, a to klientovo vlastní video montáže.
// Přes něj jazyk výkresu: tenká mřížka, rohové značky a razítko jen se skutečnými údaji z webu.
const VIDEO = "/foto/hero/montaz.mp4";
const POSTER = "/foto/hero/montaz-poster.webp";
// Časosběr ze zálohy nelpet.cz, zrychlený 6,5× na 15 s (viz HeroSlideshow).
const SPEEDUP = "6,5×";

const fmt = (s: number) => `00:${String(Math.floor(s)).padStart(2, "0")}`;

/** Rohová značka výkresu: dvě krátké linky v rohu rámu. */
function Corner({ className }: { className: string }) {
  return (
    <span aria-hidden className={`absolute h-5 w-5 border-white/45 ${className}`} />
  );
}

export function HeroPrumysl({ lang }: { lang: Lang }) {
  const t = pick(lang);
  const video = useRef<HTMLVideoElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const time = useRef<HTMLSpanElement>(null);
  const root = useRef<HTMLDivElement>(null);
  const [userPaused, setUserPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [visible, setVisible] = useState(true);
  // Video se začne stahovat až po načtení stránky: první vykreslení nese poster (LCP).
  const [load, setLoad] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    if (root.current) io.observe(root.current);
    const onVis = () => setVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVis);

    let timer: ReturnType<typeof setTimeout> | undefined;
    const start = () => (timer = setTimeout(() => setLoad(true), 600));
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });

    return () => {
      mq.removeEventListener("change", update);
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("load", start);
      clearTimeout(timer);
    };
  }, []);

  const running = load && !userPaused && !reduced && visible;

  // Přehrávání a průběh v razítku. Průběh přes transform a textContent, bez překreslování Reactu.
  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (!running) {
      v.pause();
      return;
    }
    v.play().catch(() => {});
    let raf = 0;
    const tick = () => {
      if (v.duration) {
        const p = v.currentTime / v.duration;
        if (bar.current) bar.current.style.transform = `scaleX(${p})`;
        if (time.current) time.current.textContent = `${fmt(v.currentTime)} / ${fmt(v.duration)}`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [running]);

  const pause = (
    <button
      type="button"
      onClick={() => setUserPaused((v) => !v)}
      aria-pressed={userPaused}
      className="font-semibold text-white/75 underline decoration-white/30 underline-offset-4 hover:text-white"
    >
      {userPaused ? t("Spustit video", "Spustiť video") : t("Pozastavit video", "Pozastaviť video")}
    </button>
  );

  return (
    <>
      <div ref={root} className="absolute inset-0 -z-10">
        <Image
          src={POSTER}
          alt=""
          fill
          priority
          sizes="100vw"
          quality={80}
          className="object-cover"
        />
        {load && !reduced && (
          <video
            ref={video}
            src={VIDEO}
            poster={POSTER}
            muted
            loop
            playsInline
            preload="auto"
            aria-label={t("Časosběrné video montáže skladové haly v zimě", "Časozberné video montáže skladovej haly v zime")}
            className="hero-video-in absolute inset-0 h-full w-full object-cover"
          />
        )}

        {/* Clona: tmavší vlevo za textem, vpravo zůstává video čitelné. */}
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgb(22_26_45/0.82)_0%,rgb(22_26_45/0.55)_45%,rgb(22_26_45/0.2)_100%)] max-md:bg-[linear-gradient(180deg,rgb(22_26_45/0.5)_0%,rgb(22_26_45/0.75)_100%)]" />
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-night/50 to-transparent" />

        {/* Mřížka výkresu, 80 px, slábne směrem k textu. Jen od tabletu výš. */}
        <div
          aria-hidden
          className="absolute inset-0 opacity-[0.09] max-md:hidden"
          style={{
            backgroundImage:
              "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)",
            backgroundSize: "80px 80px",
            maskImage: "linear-gradient(90deg, transparent 25%, #000 75%)",
            WebkitMaskImage: "linear-gradient(90deg, transparent 25%, #000 75%)",
          }}
        />

        {/* Zrnitost přes video, jako u tisku výkresu. */}
        <div aria-hidden className="hero-grain absolute inset-0" />
      </div>

      {/* Rám výkresu s rohovými značkami. */}
      <div aria-hidden className="pointer-events-none absolute inset-x-3 bottom-[76px] top-[84px] max-md:hidden sm:inset-x-6">
        <Corner className="left-0 top-0 border-l border-t" />
        <Corner className="right-0 top-0 border-r border-t" />
        <Corner className="bottom-0 left-0 border-b border-l" />
        <Corner className="bottom-0 right-0 border-b border-r" />
      </div>

      {/* Razítko výkresu: jen údaje, které web jinde tvrdí. */}
      <div className="absolute bottom-[96px] right-8 z-20 hidden w-[380px] text-[12px] leading-snug text-white/80 lg:block xl:right-12">
        <dl className="hero-in grid grid-cols-[1fr_1fr] border border-white/30 bg-night/55 backdrop-blur-sm [animation-delay:500ms]">
          <div className="border-b border-r border-white/20 px-3 py-2.5">
            <dt className="text-white/50">{t("Zhotovitel", "Zhotoviteľ")}</dt>
            <dd className="font-semibold text-white">MontHaly s.r.o.</dd>
          </div>
          <div className="border-b border-white/20 px-3 py-2.5">
            <dt className="text-white/50">{t("Záběr", "Záber")}</dt>
            <dd className="font-semibold text-white">{t("Montáž skladové haly", "Montáž skladovej haly")}</dd>
          </div>
          <div className="border-b border-r border-white/20 px-3 py-2.5">
            <dt className="text-white/50">{t("Statika", "Statika")}</dt>
            <dd>{t("sníh a vítr v místě stavby", "sneh a vietor v mieste stavby")}</dd>
          </div>
          <div className="border-b border-white/20 px-3 py-2.5">
            <dt className="text-white/50">{t("Montáž", "Montáž")}</dt>
            <dd>{t("vlastní lidé", "vlastní ľudia")}</dd>
          </div>
          <div className="col-span-2 px-3 py-2.5">
            <div className="flex items-baseline justify-between gap-3">
              <span className="text-white/50">
                {t("Časosběr", "Časozber")} {SPEEDUP}
              </span>
              <span ref={time} className="font-mono tabular-nums text-white/70">
                00:00 / 00:15
              </span>
            </div>
            <span className="mt-2 block h-px w-full bg-white/20">
              <span ref={bar} className="block h-px w-full origin-left scale-x-0 bg-azure" />
            </span>
            {!reduced && <div className="mt-2.5 text-right">{pause}</div>}
          </div>
        </dl>
      </div>

      {/* Mobil a tablet: jen krátký popis a pauza. */}
      {!reduced && (
        <div className="absolute inset-x-0 top-[88px] z-20 lg:hidden">
          <div className="mx-auto flex w-full max-w-[1240px] justify-end gap-4 px-5 text-[13px] text-white/70 sm:px-8">
            <span className="max-sm:hidden">
              {t("Časosběr montáže", "Časozber montáže")} {SPEEDUP}
            </span>
            {pause}
          </div>
        </div>
      )}
    </>
  );
}
