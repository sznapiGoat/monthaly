"use client";

import { getImageProps } from "next/image";
import { useEffect, useRef, useState } from "react";
import { pick, type Lang } from "@/lib/i18n";

// Hero podle klienta (10. 12. 2026): na počítači časosběr montáže skladové haly (ze zálohy nelpet.cz), na mobilu
// a při omezení pohybu fotka z Lhotky nad Bečvou. Na počítači se nejdřív ukáže poslední snímek videa (hotová hala)
// a video naběhne až po načtení stránky. Až klient dodá video z dronu, vymění se jen VIDEO a DESKTOP.
const DESKTOP = { src: "/foto/hero/montaz-hotova.webp", width: 1280, height: 720 };
const MOBILE = { src: "/foto/lhotka.webp", width: 1600, height: 1200 };
const VIDEO = "/foto/hero/montaz.mp4";
const MD = "(min-width: 768px)";
// Kdo video jednou dohrál, tomu se znovu samo nespustí (klient 14. 12. 2026); zůstane hotová hala a tlačítko.
const SEEN = "hero-video-videno";

export function HeroFoto({ lang }: { lang: Lang }) {
  const t = pick(lang);
  const video = useRef<HTMLVideoElement>(null);
  const [playVideo, setPlayVideo] = useState(false);
  const [paused, setPaused] = useState(false);

  const common = { alt: "", sizes: "100vw", quality: 85 };
  const { props: { srcSet: desktop } } = getImageProps({ ...common, ...DESKTOP });
  // Na mobilu je fotka vyšší než okno (ořez po stranách), proto se načítá v rozměru podle výšky.
  const { props: { srcSet: mobile, ...img } } = getImageProps({ ...common, ...MOBILE, sizes: "180vw", fetchPriority: "high", loading: "eager" });

  // Video jen na počítači bez omezení pohybu a až po načtení stránky; první vykreslení nese fotku.
  useEffect(() => {
    const start = () => {
      let seen = false;
      try { seen = localStorage.getItem(SEEN) === "1"; } catch {}
      setPaused(seen);
      setPlayVideo(window.matchMedia(`${MD} and (prefers-reduced-motion: no-preference)`).matches);
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => window.removeEventListener("load", start);
  }, []);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (paused) v.pause();
    else v.play().catch(() => {});
  }, [paused, playVideo]);

  return (
    <>
      <div className="absolute inset-0 -z-10 overflow-hidden bg-night">
        <picture>
          <source media={MD} srcSet={desktop} />
          <source srcSet={mobile} />
          {/* Na mobilu hala celá pod textem: fotka sedí dole a nahoře přechází do tmavé, text ji nezakrývá. */}
          <img {...img} alt="" className="absolute inset-0 h-full w-full object-cover max-md:top-auto max-md:bottom-[125px] max-md:h-[540px] max-md:object-[46%_50%]" />
        </picture>
        {/* Bez smyčky (klient 10. 12. 2026): po stavbě haly zůstane stát poslední snímek s hotovou halou. */}
        {playVideo && (
          <video
            ref={video}
            src={VIDEO}
            poster={DESKTOP.src}
            preload={paused ? "none" : "auto"}
            muted
            playsInline
            onEnded={() => {
              setPaused(true);
              try { localStorage.setItem(SEEN, "1"); } catch {}
            }}
            aria-hidden
            className="absolute inset-0 h-full w-full object-cover"
          />
        )}
        {/* Lehká clona vlevo za textem (čitelnost drží hlavně stín písma), na mobilu odspodu. */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_75%_70%_at_18%_32%,rgb(22_26_45/0.62)_0%,rgb(22_26_45/0.25)_55%,rgb(22_26_45/0)_80%)] max-md:bg-none" />
        <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-night/45 to-transparent max-md:hidden" />
        <div className="absolute inset-x-0 bottom-[125px] h-[541px] bg-[linear-gradient(180deg,var(--color-night)_0%,rgb(22_26_45/0.55)_14%,rgb(22_26_45/0)_32%,rgb(22_26_45/0)_58%,rgb(22_26_45/0.75)_82%,var(--color-night)_100%)] md:hidden" />
        {/* Dole na počítači: recenze a popisek leží na sněhu, bez clony by nešly přečíst. */}
        <div className="absolute inset-x-0 bottom-0 h-72 bg-gradient-to-t from-night/85 via-night/50 to-transparent max-md:hidden" />
      </div>

      {/* Popisek: kde fotka vznikla. U videa pauza (pohyb delší než 5 s). */}
      <div className="absolute inset-x-0 top-[80px] z-20 md:top-auto md:bottom-[84px]">
        <div className="mx-auto flex w-full max-w-[1240px] min-[1800px]:max-w-[1440px] items-center justify-end gap-4 px-5 text-[12px] text-white/85 sm:px-8 md:text-[13px]">
          <span className="max-sm:hidden md:hidden">{t("Skladová hala v Lhotce nad Bečvou, 15 × 30 × 6 m", "Skladová hala v Lhotke nad Bečvou, 15 × 30 × 6 m")}</span>
          <span className="max-md:hidden">{t("Časosběr montáže skladové haly", "Časozber montáže skladovej haly")}</span>
          {playVideo && (
            <button
              type="button"
              onClick={() => setPaused((v) => !v)}
              aria-pressed={paused}
              className="font-semibold text-white/80 underline decoration-white/30 underline-offset-4 hover:text-white"
            >
              {paused ? t("Spustit video", "Spustiť video") : t("Pozastavit video", "Pozastaviť video")}
            </button>
          )}
        </div>
      </div>
    </>
  );
}
