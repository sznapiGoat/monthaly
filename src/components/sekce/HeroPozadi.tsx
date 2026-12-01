"use client";

import { useState, useSyncExternalStore } from "react";
import type { Lang } from "@/lib/i18n";
import { Hero3D } from "./Hero3D";
import { HeroStock } from "./HeroStock";

// Koncept na preview: pozadí hero přes ?hero=render | stock (jen ve větvi koncept-hero-prumysl, ne na produkci).
const variants = [
  { id: "render", label: "3D render" },
  { id: "stock", label: "Video z Pexels" },
] as const;
type Variant = (typeof variants)[number]["id"];
const noop = () => () => {};

export function HeroPozadi({ lang }: { lang: Lang }) {
  // Stránka je statická: varianta z adresy se čte až v prohlížeči, na serveru je výchozí render.
  const search = useSyncExternalStore(noop, () => window.location.search, () => "");
  const fromUrl = variants.find((x) => x.id === new URLSearchParams(search).get("hero"))?.id;
  const [chosen, setChosen] = useState<Variant | null>(null);
  const variant: Variant = chosen ?? fromUrl ?? "render";

  const choose = (id: Variant) => {
    setChosen(id);
    const url = new URL(window.location.href);
    url.searchParams.set("hero", id);
    window.history.replaceState(null, "", url);
  };

  return (
    <>
      {variant === "render" ? <Hero3D key="render" lang={lang} /> : <HeroStock key="stock" lang={lang} />}

      <div className="fixed bottom-4 left-1/2 z-[60] flex -translate-x-1/2 items-center gap-1 rounded-full border border-white/20 bg-night/90 p-1 text-[12px] shadow-lg backdrop-blur max-md:bottom-[84px]">
        <span className="whitespace-nowrap px-2 text-white/65">Pozadí</span>
        {variants.map((v) => (
          <button
            key={v.id}
            type="button"
            onClick={() => choose(v.id)}
            aria-pressed={variant === v.id}
            className={`whitespace-nowrap rounded-full px-3 py-1.5 font-semibold transition-colors ${
              variant === v.id ? "bg-azure text-night" : "text-white/75 hover:text-white"
            }`}
          >
            {v.label}
          </button>
        ))}
      </div>
    </>
  );
}
