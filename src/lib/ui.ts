export const btn = {
  primary:
    "inline-flex items-center justify-center gap-2 rounded-md bg-royal px-6 py-3.5 text-[15px] font-semibold text-white transition-[color,background-color,transform] hover:bg-royal-dark duration-150 ease-out active:scale-[0.97]",
  dark:
    "inline-flex items-center justify-center gap-2 rounded-md bg-brand px-6 py-3.5 text-[15px] font-semibold text-white transition-[color,background-color,transform] hover:bg-deep duration-150 ease-out active:scale-[0.97]",
  ghost:
    "inline-flex items-center justify-center gap-2 rounded-md border border-line px-6 py-3.5 text-[15px] font-semibold text-ink transition-[color,border-color,transform] hover:border-brand duration-150 ease-out active:scale-[0.97]",
};

export const link =
  "font-semibold text-link underline decoration-link/30 underline-offset-4 transition-colors hover:decoration-link";

// Větší dotyková plocha pro samostatné textové odkazy (asi 44 px na výšku), vzhled se nemění.
export const tap = "relative before:absolute before:-inset-x-1 before:-inset-y-2.5 before:content-['']";

// Od 1800 px (Full HD a větší monitory) širší obsah, ať web nepůsobí jako úzký sloupec uprostřed (klient 9. 12. 2026).
export const container = "mx-auto w-full max-w-[1240px] min-[1800px]:max-w-[1440px] px-5 sm:px-8";
