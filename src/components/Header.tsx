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
    <div className="flex items-center gap-1 text-[13px] font-semibold" aria-label={pick(lang)("Jazyk", "Jazyk")} role="group">
      {(["cs", "sk"] as const).map((l) =>
        l === lang ? (
          <span key={l} aria-current="true" className={`rounded px-1.5 py-1 ${light ? "text-white" : "text-ink"}`}>
            {l === "cs" ? "CZ" : "SK"}
          </span>
        ) : (
          <a
            key={l}
            href={switchHref(l, csHref)}
            hrefLang={l}
            lang={l}
            aria-label={l === "cs" ? "CZ, česky" : "SK, slovensky"}
            className={`rounded px-1.5 py-1 underline-offset-4 hover:underline ${light ? "text-white/95 hover:text-white" : "text-dim hover:text-brand"}`}
          >
            {l === "cs" ? "CZ" : "SK"}
          </a>
        ),
      )}
    </div>
  );
}

export function Header({ lang }: { lang: Lang }) {
  const t = pick(lang);
  const nav = [
    { href: localize(lang, "/haly"), label: t("Montované haly", "Montované haly") },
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

  // Na úvodce je hlavička nad tmavým hero průhledná. Jakmile hero odjede pod hlavičku, přepne se na bílou.
  const isHome = pathname === home;
  const [heroUnder, setHeroUnder] = useState(true);
  useEffect(() => {
    const hero = isHome ? document.getElementById("hero") : null;
    if (!hero) return;
    const io = new IntersectionObserver(([e]) => setHeroUnder(e.isIntersecting), { rootMargin: "-72px 0px 0px 0px" });
    io.observe(hero);
    return () => io.disconnect();
  }, [isHome]);
  const clear = isHome && heroUnder && !open;

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <>
      <header
        data-dark={clear || undefined}
        className={`${isHome ? "fixed inset-x-0" : "sticky"} top-0 z-40 border-b transition-[background-color,border-color] duration-300 ${
          clear ? "border-white/15 bg-transparent" : "border-line bg-white"
        }`}
      >
        <div className={`${container} flex h-[72px] items-center justify-between gap-6`}>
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
            <span className="relative block">
              <Image
                src="/logo.svg"
                alt="MontHaly"
                width={160}
                height={40}
                loading="eager"
                className={`h-8 w-auto transition-opacity duration-300 sm:h-10 ${clear ? "opacity-0" : "opacity-100"}`}
              />
              {isHome && (
                <Image
                  src="/logo-light.svg"
                  alt=""
                  aria-hidden
                  width={160}
                  height={40}
                  loading="eager"
                  className={`absolute inset-0 h-8 w-auto transition-opacity duration-300 sm:h-10 ${clear ? "opacity-100" : "opacity-0"}`}
                />
              )}
            </span>
          </Link>

          <nav aria-label={t("Hlavní navigace", "Hlavná navigácia")} className="hidden xl:block">
            <ul className="flex items-center gap-8">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={`relative whitespace-nowrap py-2 text-[15px] font-medium transition-colors after:absolute after:inset-x-0 after:-bottom-[1px] after:h-[2px] after:origin-left after:bg-azure after:transition-transform ${
                      clear
                        ? "text-white/85 after:scale-x-0 hover:text-white"
                        : isActive(item.href)
                          ? "text-brand after:scale-x-100"
                          : "text-ink/80 after:scale-x-0 hover:text-brand"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="hidden items-center gap-6 xl:flex">
            <LangSwitch lang={lang} pathname={pathname} light={clear} />
            <a
              href={`tel:${company.phone}`}
              className={`text-[15px] font-semibold tabular-nums transition-colors ${clear ? "text-white hover:text-azure-soft" : "text-ink hover:text-brand"}`}
            >
              {company.phoneIntl}
            </a>
            <Link href={quote} className={`${btn.primary} px-5 py-2.5 text-[14px]`}>
              {t("Nezávazná poptávka", "Nezáväzný dopyt")}
            </Link>
          </div>

          <div className="flex items-center gap-1 xl:hidden">
            <a href={`tel:${company.phone}`} className={`whitespace-nowrap rounded-md px-2 py-2 text-[15px] font-semibold tabular-nums transition-colors max-[359px]:hidden ${clear ? "text-white" : "text-brand"}`}>
              {company.phoneLabel}
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? t("Zavřít menu", "Zavrieť menu") : t("Otevřít menu", "Otvoriť menu")}
              className={`-mr-2 flex h-11 w-11 items-center justify-center rounded-md transition-colors ${clear ? "text-white" : "text-ink"}`}
            >
              <span className="relative block h-3.5 w-6">
                <span className={`absolute left-0 h-[2px] w-6 bg-current transition-transform ${open ? "top-1.5 rotate-45" : "top-0"}`} />
                <span className={`absolute left-0 top-1.5 h-[2px] w-6 bg-current transition-opacity ${open ? "opacity-0" : ""}`} />
                <span className={`absolute left-0 h-[2px] w-6 bg-current transition-transform ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
              </span>
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div id="mobile-menu" className="fixed inset-x-0 bottom-0 top-[73px] z-30 overflow-y-auto overscroll-contain bg-white xl:hidden">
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
                {t("Nezávazná poptávka", "Nezáväzný dopyt")}
              </Link>
              <a href={`tel:${company.phone}`} className={`${btn.ghost} w-full tabular-nums`}>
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
