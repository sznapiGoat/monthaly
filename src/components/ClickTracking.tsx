"use client";

import { useEffect } from "react";
import { track } from "@/lib/track";

/** Kliknutí na telefon a e-mail jako události v GA4 (click_phone, click_email). Odkazy jsou v hlavičce, patičce,
 *  liště na mobilu i v textu, proto jeden posluchač na celém dokumentu. */
export function ClickTracking() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.('a[href^="tel:"], a[href^="mailto:"]');
      if (!(a instanceof HTMLAnchorElement)) return;
      const phone = a.href.startsWith("tel:");
      track(phone ? "click_phone" : "click_email", { link_url: a.href, page_path: location.pathname });
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);
  return null;
}
