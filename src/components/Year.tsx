"use client";

import { useSyncExternalStore } from "react";

const BUILT = new Date().getFullYear();
const subscribe = () => () => {};

/** Aktuální rok v patičce. Stránky jsou předvykreslené při buildu: server (a hydratace) vrací rok z buildu,
 *  prohlížeč pak aktuální. */
export function Year() {
  return <>{useSyncExternalStore(subscribe, () => new Date().getFullYear(), () => BUILT)}</>;
}
