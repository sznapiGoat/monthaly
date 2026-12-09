"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { pick, type Lang } from "@/lib/i18n";

// Hero ze skutečné realizace, bez pohybu pozadí (bratr pana Chalupky 9. 12. 2026: 3D hala uprostřed pole
// nevypadá jako jejich stavby a otáčení ruší). Cíl je krátké video z montáže od klienta. Do rozhodnutí návrhy
// k porovnání na náhledu: výchozí Lhotka, ?hero=kelcany / rokytnice / litvinov / steti, ?hero=video (časosběr montáže ze zálohy nelpet.cz, jen na
// počítači, na mobilu a při omezení pohybu snímek hotové haly). Po rozhodnutí přepínač a nepoužité soubory pryč.
const PHOTOS = {
  lhotka: { src: "/foto/lhotka.webp", cs: "Skladová hala v Lhotce nad Bečvou, 15 × 30 × 6 m", sk: "Skladová hala v Lhotke nad Bečvou, 15 × 30 × 6 m" },
  steti: { src: "/foto/hero/steti.webp", cs: "Skladová hala ve Štětí", sk: "Skladová hala v Štětí" },
  kelcany: { src: "/foto/skladova-hala-kelcany.webp", cs: "Skladová hala v Kelčanech", sk: "Skladová hala v Kelčanoch" },
  rokytnice: { src: "/foto/zateplena-hala-rokytnice-v-orlickych-horach-1.webp", cs: "Zateplená hala v Rokytnici v Orlických horách", sk: "Zateplená hala v Rokytnici v Orlických horách" },
  litvinov: { src: "/foto/litvinov.webp", cs: "Skladová hala v Litvínově", sk: "Skladová hala v Litvínove" },
  video: { src: "/foto/hero/montaz-hotova.webp", cs: "Časosběr montáže skladové haly", sk: "Časozber montáže skladovej haly" },
};
const VIDEO = "/foto/hero/montaz.mp4";
type Variant = keyof typeof PHOTOS;

const noSubscribe = () => () => {};
const readVariant = (): Variant => {
  const v = new URLSearchParams(window.location.search).get("hero");
  return v && v in PHOTOS ? (v as Variant) : "lhotka";
};

export function HeroFoto({ lang }: { lang: Lang }) {
  const t = pick(lang);
  const variant = useSyncExternalStore(noSubscribe, readVariant, (): Variant => "lhotka");
  const photo = PHOTOS[variant];
  const video = useRef<HTMLVideoElement>(null);
  const [playVideo, setPlayVideo] = useState(false);
  const [paused, setPaused] = useState(false);

  // Video jen na počítači bez omezení pohybu a až po načtení stránky; první vykreslení nese fotku.
  useEffect(() => {
    if (variant !== "video") return;
    const start = () => setPlayVideo(window.matchMedia("(min-width: 768px) and (prefers-reduced-motion: no-preference)").matches);
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => window.removeEventListener("load", start);
  }, [variant]);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (paused) v.pause();
    else v.play().catch(() => {});
  }, [paused, playVideo]);

  return (
    <>
      <div className="absolute inset-0 -z-10 overflow-hidden bg-night">
        <Image key={photo.src} src={photo.src} alt="" fill preload sizes="100vw" quality={85} className="object-cover" />
        {playVideo && <video ref={video} src={VIDEO} muted playsInline loop autoPlay aria-hidden className="absolute inset-0 h-full w-full object-cover" />}
        {/* Clona vlevo za textem, na mobilu odspodu. */}
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgb(22_26_45/0.7)_0%,rgb(22_26_45/0.4)_42%,rgb(22_26_45/0.05)_70%)] max-md:bg-[linear-gradient(180deg,rgb(22_26_45/0.45)_0%,rgb(22_26_45/0.8)_100%)]" />
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-night/70 to-transparent" />
      </div>

      {/* Popisek: kde fotka vznikla. U videa pauza (pohyb delší než 5 s). */}
      <div className="absolute inset-x-0 top-[88px] z-20 md:top-auto md:bottom-[84px]">
        <div className="mx-auto flex w-full max-w-[1240px] items-center justify-end gap-4 px-5 text-[12px] text-white/75 sm:px-8 md:text-[13px]">
          <span className="max-sm:hidden">{t(photo.cs, photo.sk)}</span>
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
