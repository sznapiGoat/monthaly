"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { company } from "@/lib/company";
import { localize, pagePath, pick, switchHref, toCs, type Lang } from "@/lib/i18n";
import { btn, container } from "@/lib/ui";

/** Přepínač CZ / SK. Vede na tutéž stránku v druhém jazyce (jiný kořenový layout, proto obyčejný odkaz). */
function LangSwitch({ lang, pathname, light }: { lang: Lang; pathname: string; light?: boolean }) {
  const csHref = toCs(lang, pathname);
  return (
    <div className="flex items-center gap-1 text-[14px] font-semibold" aria-label={pick(lang)("Jazyk", "Jazyk")} role="group">
      {(["cs", "sk"] as const).map((l) =>
        l === lang ? (
          <span key={l} aria-current="true" className={`rounded px-1.5 py-1 underline decoration-2 max-xl:px-3 max-xl:py-3 underline-offset-[9px] ${light ? "text-white" : "text-ink"}`}>
            {l === "cs" ? "CZ" : "SK"}
          </span>
        ) : (
          <a
            key={l}
            href={switchHref(l, csHref)}
            hrefLang={l}
            lang={l}
            aria-label={l === "cs" ? "CZ, česky" : "SK, slovensky"}
            className={`rounded px-1.5 py-1 underline-offset-4 max-xl:px-3 max-xl:py-3 hover:underline ${light ? "text-white/85 hover:text-white" : "text-dim hover:text-brand"}`}
          >
            {l === "cs" ? "CZ" : "SK"}
          </a>
        ),
      )}
    </div>
  );
}

const PhoneIcon = () => (
  <svg aria-hidden viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
  </svg>
);

const MailIcon = () => (
  <svg aria-hidden viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3 7 9 6 9-6" />
  </svg>
);

// Hlavička podle návrhu úvodní strany od klienta (9. 12. 2026): vždy tmavě modrá, u „Montované haly“ rozbalovací
// seznam typů hal, telefon s ikonou a tlačítko „Poptat halu“.
export function Header({ lang, halls }: { lang: Lang; halls: { slug: string; name: string }[] }) {
  const t = pick(lang);
  const hallsHref = localize(lang, "/haly");
  const nav = [
    { href: hallsHref, label: t("Montované haly", "Montované haly") },
    { href: localize(lang, "/realizace"), label: t("Realizace", "Realizácie") },
    { href: localize(lang, "/jak-pracujeme"), label: t("Jak pracujeme", "Ako pracujeme") },
    { href: localize(lang, "/kontakt"), label: t("Kontakt", "Kontakt") },
  ];
  const home = localize(lang, "/");
  const quote = localize(lang, "/poptavka");
  const pathname = pagePath(lang, usePathname());
  const [open, setOpen] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);

  // Při přechodu na jinou stránku menu zavřít.
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // Úvodka má hero pod pevnou hlavičkou (hero si nechává místo nahoře), ostatní stránky lepivou hlavičku.
  const isHome = pathname === home;
  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");
  const navLink = (active: boolean) =>
    `relative flex items-center gap-1 whitespace-nowrap py-2 text-[15px] font-medium transition-colors after:absolute after:inset-x-0 after:-bottom-[1px] after:h-[2px] after:origin-left after:bg-azure after:transition-transform ${
      active ? "text-white after:scale-x-100" : "text-white/85 after:scale-x-0 hover:text-white"
    }`;

  return (
    <>
      <header data-dark className={`${isHome ? "fixed inset-x-0" : "sticky"} top-0 z-40 border-b border-white/15 bg-brand`}>
        <div className={`${container} flex h-16 items-center justify-between gap-6`}>
          <Link
            href={home}
            aria-label={t("MontHaly, úvodní stránka", "MontHaly, úvodná stránka")}
            className="shrink-0"
            onClick={(e) => {
              if (pathname === home) {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
              }
            }}
          >
            <Image src="/logo-light.svg" alt="MontHaly" width={160} height={40} loading="eager" className="h-8 w-auto sm:h-10" />
          </Link>

          <nav aria-label={t("Hlavní navigace", "Hlavná navigácia")} className="hidden xl:block">
            <ul className="flex items-center gap-6 2xl:gap-8">
              {nav.map((item) =>
                item.href === hallsHref ? (
                  // Rozbalovací seznam typů hal: otevře se najetím myší i fokusem z klávesnice.
                  <li key={item.href} className="group relative">
                    <Link href={item.href} aria-current={isActive(item.href) ? "page" : undefined} className={navLink(isActive(item.href))}>
                      {item.label}
                      <svg aria-hidden viewBox="0 0 20 20" className="h-4 w-4 transition-transform group-hover:rotate-180 group-focus-within:rotate-180" fill="currentColor">
                        <path d="M5.5 7.5 10 12l4.5-4.5" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </Link>
                    <div className="invisible absolute left-0 top-full pt-3 opacity-0 transition-[opacity,visibility] duration-150 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                      <ul className="w-64 rounded-md border border-line bg-white py-2 shadow-[0_12px_32px_rgb(15_27_42/0.18)]">
                        {halls.map((h) => (
                          <li key={h.slug}>
                            <Link href={localize(lang, `/haly/${h.slug}`)} className="block px-4 py-2 text-[15px] text-ink hover:bg-mist hover:text-brand">
                              {h.name}
                            </Link>
                          </li>
                        ))}
                        <li className="mt-1 border-t border-line pt-1">
                          <Link href={item.href} className="block px-4 py-2 text-[15px] font-semibold text-link hover:bg-mist">
                            {t("Všechny montované haly", "Všetky montované haly")}
                          </Link>
                        </li>
                      </ul>
                    </div>
                  </li>
                ) : (
                  <li key={item.href}>
                    <Link href={item.href} aria-current={isActive(item.href) ? "page" : undefined} className={navLink(isActive(item.href))}>
                      {item.label}
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </nav>

          <div className="hidden shrink-0 items-center gap-5 xl:flex 2xl:gap-6">
            <span aria-hidden className="h-7 w-px bg-white/25" />
            <a href={`tel:${company.phone}`} className="group flex items-center gap-2.5 whitespace-nowrap text-[18px] font-bold tabular-nums text-white transition-colors hover:text-azure-soft">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 ring-1 ring-white/30 transition-colors group-hover:bg-white/20">
                <PhoneIcon />
              </span>
              {company.phoneIntl}
            </a>
            <span aria-hidden className="h-7 w-px bg-white/25" />
            <LangSwitch lang={lang} pathname={pathname} light />
            <Link href={quote} className={`${btn.primary} whitespace-nowrap px-5 py-2.5 text-[15px]`}>
              <MailIcon />
              {t("Poptat halu", "Dopytovať halu")}
            </Link>
          </div>

          <div className="flex items-center gap-1 xl:hidden">
            <a href={`tel:${company.phone}`} className="flex items-center gap-1.5 whitespace-nowrap rounded-md px-2 py-2 text-[16px] font-bold tabular-nums text-white max-[359px]:hidden">
              <PhoneIcon />
              <span className="min-[420px]:hidden">{company.phoneLabel}</span>
              <span className="max-[419px]:hidden">{company.phoneIntl}</span>
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? t("Zavřít menu", "Zavrieť menu") : t("Otevřít menu", "Otvoriť menu")}
              className="-mr-2 flex h-11 w-11 items-center justify-center rounded-md text-white"
            >
              <span className="relative block h-3.5 w-6">
                <span className={`absolute left-0 top-1.5 h-[2px] w-6 bg-current transition-transform ${open ? "rotate-45" : "-translate-y-1.5"}`} />
                <span className={`absolute left-0 top-1.5 h-[2px] w-6 bg-current transition-opacity ${open ? "opacity-0" : ""}`} />
                <span className={`absolute left-0 top-1.5 h-[2px] w-6 bg-current transition-transform ${open ? "-rotate-45" : "translate-y-1.5"}`} />
              </span>
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div id="mobile-menu" className="fixed inset-x-0 bottom-0 top-[65px] z-30 overflow-y-auto overscroll-contain bg-white transition-[opacity,translate] duration-200 ease-out motion-reduce:transition-none starting:-translate-y-2 starting:opacity-0 xl:hidden">
          <nav aria-label={t("Mobilní navigace", "Mobilná navigácia")} className={`${container} flex min-h-full flex-col py-6`}>
            <ul className="divide-y divide-line border-y border-line">
              {[{ href: home, label: t("Úvod", "Úvod") }, ...nav].map((item) => {
                const active = item.href === home ? pathname === home : isActive(item.href);
                return (
                  <li key={item.href}>
                    <Link href={item.href} className={`block py-4 font-display text-[29px] leading-[1.12] ${active ? "text-brand" : "text-ink"}`}>
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
            <div className="mt-auto space-y-3 pt-10">
              <Link href={quote} className={`${btn.primary} w-full`}>
                <MailIcon />
                {t("Poptat halu", "Dopytovať halu")}
              </Link>
              <a href={`tel:${company.phone}`} className={`${btn.ghost} w-full tabular-nums`}>
                <PhoneIcon />
                {t("Zavolat", "Zavolať")} {company.phoneIntl}
              </a>
              <div className="flex justify-center pt-2">
                <LangSwitch lang={lang} pathname={pathname} />
              </div>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
