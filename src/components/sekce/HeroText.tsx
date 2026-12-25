import Link from "next/link";
import { localize, pick, type Lang } from "@/lib/i18n";
import { nbsp } from "@/lib/typo";
import { btn } from "@/lib/ui";

/** Texty hero v obalu přes celou plochu (text vlevo přes fotku). Podle návrhu úvodní strany od klienta (9. 12. 2026),
 *  řádek pod nadpisem se třemi hlavními účely podle obchodních priorit (sklady, sport, jízdárny). */
export function HeroText({ lang }: { lang: Lang }) {
  const t = pick(lang);
  const l = (href: string) => localize(lang, href);
  const types = [
    { href: "/haly/skladove-haly", label: t("Skladové haly", "Skladové haly") },
    { href: "/haly/sportovni-haly", label: t("Sportovní haly", "Športové haly") },
    { href: "/haly/jezdecke-haly", label: t("Jezdecké haly", "Jazdecké haly") },
  ];

  return (
    <div className="mx-auto flex min-h-[calc(100svh-64px-64px)] w-full max-w-[1240px] min-[1800px]:max-w-[1440px] flex-col justify-start px-5 pb-16 pt-16 sm:px-8 md:min-h-[620px] md:pt-24 lg:min-h-[680px] lg:pt-28">
      <div className="max-w-[1040px] [text-shadow:0_1px_2px_rgb(22_26_45/0.35),0_2px_28px_rgb(22_26_45/0.6)]">
        <h1 className="hero-rise font-display text-[34px] leading-[1.05] [text-wrap:balance] min-[400px]:text-[38px] sm:text-[min(64px,5.6vw)]">
          {/* Slogan podle klienta (10. 12. 2026): bez teček, každá věta na vlastním řádku (varianta s „na míru“ schválená 10. 12.).
              Od 640 px je každá věta na jednom řádku, písmo se zmenšuje podle šířky okna, nejvýš 64 px. */}
          {(t(["Odolné montované haly na míru", "Od návrhu až po realizaci"], ["Odolné montované haly na mieru", "Od návrhu až po realizáciu"]) as string[]).map((line, i) => (
            <span key={line} className={`block sm:whitespace-nowrap ${i > 0 ? "mt-[0.2em]" : ""}`}>
              {i > 0 && <span className="sr-only"> </span>}
              {nbsp(line)}
            </span>
          ))}
        </h1>
        <span aria-hidden className="hero-in mt-7 block h-1 w-28 rounded-full bg-royal [animation-delay:80ms]" />
        {/* Pod 390 px se řádek zalomí, svislítka by pak začínala řádek: tam jen mezery. */}
        <ul className="hero-in mt-6 flex flex-wrap items-center gap-x-4 gap-y-1 text-[15px] text-white/90 [animation-delay:120ms] min-[390px]:gap-x-2 min-[400px]:text-[16px] sm:gap-x-3 sm:text-[20px]">
          {types.map((x, i) => (
            <li key={x.href} className="flex items-center gap-2 sm:gap-3">
              {i > 0 && <span aria-hidden className="text-white/50 max-[389px]:hidden">|</span>}
              <Link href={l(x.href)} className="underline decoration-white/0 underline-offset-4 transition-colors hover:decoration-white">
                {x.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="hero-in mt-9 flex flex-col items-start gap-4 [animation-delay:240ms] sm:flex-row sm:items-center">
          <Link href={l("/poptavka")} className={`${btn.primary} px-7 py-4 text-[16px]`}>
            {t("Poptat halu", "Dopytovať halu")}
            <svg aria-hidden viewBox="0 0 20 20" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 10h12m-5-5 5 5-5 5" />
            </svg>
          </Link>
          <Link
            href={l("/realizace")}
            className="inline-flex items-center justify-center rounded-md border border-white/80 px-7 py-[15px] text-[16px] font-semibold text-white transition-[color,background-color,border-color,transform] duration-150 ease-out active:scale-[0.97] hover:bg-white hover:text-brand"
          >
            {t("Prohlédnout realizace", "Pozrieť realizácie")}
          </Link>
        </div>
      </div>
    </div>
  );
}
