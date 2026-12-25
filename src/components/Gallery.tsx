"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Photo } from "@/lib/data";
import { pick, type Lang } from "@/lib/i18n";

/** Klik mimo fotku zavře galerii. Dialog vyplňuje celou obrazovku a fotka má object-contain, takže „mimo“ je
 *  i prázdný pruh vedle ní uvnitř <img>; tlačítka a popisek se nepočítají. */
function outsidePhoto(e: React.MouseEvent): boolean {
  const el = e.target as HTMLElement;
  if (el.closest("button, p")) return false;
  if (!(el instanceof HTMLImageElement) || !el.naturalWidth) return true;
  const r = el.getBoundingClientRect();
  const scale = Math.min(r.width / el.naturalWidth, r.height / el.naturalHeight);
  const w = el.naturalWidth * scale;
  const h = el.naturalHeight * scale;
  const x = r.left + (r.width - w) / 2;
  const y = r.top + (r.height - h) / 2;
  return e.clientX < x || e.clientX > x + w || e.clientY < y || e.clientY > y + h;
}

export function Gallery({ lang, photos }: { lang: Lang; photos: Photo[] }) {
  const t = pick(lang);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const [index, setIndex] = useState(0);

  const open = (i: number, el: HTMLButtonElement) => {
    opener.current = el;
    setIndex(i);
    dialog.current?.showModal();
  };
  const step = useCallback((d: number) => setIndex((i) => (i + d + photos.length) % photos.length), [photos.length]);

  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    const onClose = () => opener.current?.focus();
    el.addEventListener("keydown", onKey);
    el.addEventListener("close", onClose);
    return () => {
      el.removeEventListener("keydown", onKey);
      el.removeEventListener("close", onClose);
    };
  }, [step]);

  const current = photos[index];

  return (
    <>
      <ul className="grid gap-3 sm:grid-cols-2">
        {photos.map((ph, i) => {
          // Lichý počet: první fotka přes oba sloupce, ať vedle poslední nezůstane prázdné místo.
          const wide = i === 0 && photos.length % 2 === 1;
          return (
            <li key={ph.src} className={wide ? "sm:col-span-2" : undefined}>
              <button
                type="button"
                onClick={(e) => open(i, e.currentTarget)}
                className={`sd-reveal group relative block aspect-[4/3] h-full w-full overflow-clip rounded-md bg-mist outline-offset-4 ${wide ? "sm:aspect-[16/9]" : ""}`}
                aria-label={`${t("Zvětšit fotografii", "Zväčšiť fotografiu")}: ${ph.alt}`}
              >
                <Image
                  src={ph.src}
                  alt={ph.alt}
                  fill
                  sizes={wide ? "(min-width: 1240px) 1200px, 100vw" : "(min-width: 1240px) 600px, (min-width: 640px) 50vw, 100vw"}
                  className="object-cover"
                />
                <span className="pointer-events-none absolute inset-0 rounded-md ring-0 ring-inset ring-azure transition-[box-shadow] group-hover:ring-4" />
              </button>
            </li>
          );
        })}
      </ul>

      <dialog
        ref={dialog}
        aria-label={t("Fotogalerie", "Fotogaléria")}
        onClick={(e) => {
          if (outsidePhoto(e)) dialog.current?.close();
        }}
        className="gallery m-0 h-dvh max-h-none w-screen max-w-none bg-transparent p-0 text-white"
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between gap-4 px-5 py-4 text-[14px] sm:px-8">
            <p className="truncate text-white/80">
              <span className="tabular-nums text-white">
                {index + 1} / {photos.length}
              </span>
              <span className="ml-3">{current?.alt}</span>
            </p>
            <button
              type="button"
              onClick={() => dialog.current?.close()}
              className="rounded-md border border-white/30 px-4 py-2 font-semibold hover:border-white"
            >
              {t("Zavřít", "Zavrieť")}
            </button>
          </div>
          <div className="relative min-h-0 flex-1 px-2 sm:px-20">
            {current && <Image src={current.src} alt={current.alt} fill sizes="100vw" className="object-contain" />}
          </div>
          {photos.length > 1 && (
            <div className="flex justify-center gap-3 px-5 py-5">
              <button type="button" onClick={() => step(-1)} className="rounded-md border border-white/30 px-5 py-2.5 font-semibold hover:border-white">
                {t("Předchozí", "Predchádzajúca")}
              </button>
              <button type="button" onClick={() => step(1)} className="rounded-md border border-white/30 px-5 py-2.5 font-semibold hover:border-white">
                {t("Další", "Ďalšia")}
              </button>
            </div>
          )}
        </div>
      </dialog>
    </>
  );
}
