"use client";

import { useState, useSyncExternalStore } from "react";
import { HeroPrumysl } from "@/components/HeroPrumysl";
import { FullLayout, HeroText } from "./HeroText";
import { HeroFoto } from "./HeroFoto";
import { HeroMapa } from "./HeroMapa";
import { HeroModel } from "./HeroModel";
import { HeroVykres } from "./HeroVykres";
import type { HeroProps } from "./types";

// Koncepty hero na preview: přepínač variant přes ?hero=… (jen ve větvi koncept-hero-prumysl, ne na produkci).
const variants = [
  { id: "vykres", label: "Výkres → hala" },
  { id: "3d", label: "3D hala" },
  { id: "mapa", label: "Mapa realizací" },
  { id: "foto", label: "Živá fotka" },
  { id: "video", label: "Video" },
] as const;
type Variant = (typeof variants)[number]["id"];
const noop = () => () => {};

export function HeroConcept(props: HeroProps) {
  // Stránka je statická: varianta z adresy se čte až v prohlížeči, na serveru je výchozí výkres.
  const search = useSyncExternalStore(noop, () => window.location.search, () => "");
  const fromUrl = variants.find((x) => x.id === new URLSearchParams(search).get("hero"))?.id;
  const [chosen, setChosen] = useState<Variant | null>(null);
  const variant: Variant = chosen ?? fromUrl ?? "vykres";

  const choose = (id: Variant) => {
    setChosen(id);
    const url = new URL(window.location.href);
    url.searchParams.set("hero", id);
    window.history.replaceState(null, "", url);
  };

  return (
    <>
      <div key={variant}>
        {variant === "vykres" && <HeroVykres {...props} />}
        {variant === "3d" && <HeroModel {...props} />}
        {variant === "mapa" && <HeroMapa {...props} />}
        {variant === "foto" && <HeroFoto {...props} />}
        {variant === "video" && (
          <>
            <HeroPrumysl lang={props.lang} />
            <FullLayout text={<HeroText lang={props.lang} />} />
          </>
        )}
      </div>

      <div className="fixed bottom-4 left-1/2 z-[60] flex max-w-[calc(100vw-24px)] -translate-x-1/2 items-center gap-1 overflow-x-auto rounded-full border border-white/20 bg-night/90 p-1 text-[12px] shadow-lg backdrop-blur max-md:bottom-[84px]">
        <span className="whitespace-nowrap px-2 text-white/50">Varianta</span>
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
