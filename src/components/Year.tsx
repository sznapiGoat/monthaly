"use client";

import { useEffect, useState } from "react";

const BUILT = new Date().getFullYear();

/** Aktuální rok v patičce. Stránky jsou předvykreslené při buildu, takže rok z buildu se po načtení opraví. */
export function Year() {
  const [year, setYear] = useState(BUILT);
  useEffect(() => setYear(new Date().getFullYear()), []);
  return <>{year}</>;
}
