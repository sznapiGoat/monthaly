import Link from "next/link";
import { localize, pick, type Lang } from "@/lib/i18n";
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
    <div className="mx-auto flex min-h-[calc(100svh-64px-64px)] w-full max-w-[1240px] min-[1800px]:max-w-[1440px] flex-col justify-start px-5 pb-16 pt-12 sm:px-8 md:min-h-[620px] md:pt-16 lg:min-h-[680px] lg:pt-20">
      <div className="max-w-[760px] [text-shadow:0_1px_2px_rgb(22_26_45/0.35),0_2px_28px_rgb(22_26_45/0.6)]">
        <h1 className="hero-in font-display text-[42px] leading-[1.04] [text-wrap:wrap] sm:text-[58px] lg:text-[68px]">
          {/* Řádky jako v návrhu klienta, na mobilu volné zalomení. */}
          {(t(["Montované haly", "na míru vašim", "potřebám"], ["Montované haly", "na mieru vašim", "potrebám"]) as string[]).map((line, i) => (
            <span key={line} className="sm:block">
              {i > 0 && " "}
              {line}
            </span>
          ))}
        </h1>
        {/* Podtitulek podle klienta (10. 12. 2026). */}
        <p className="hero-in mt-5 text-[19px] font-medium leading-snug text-white sm:text-[24px] [animation-delay:40ms]">
          {t("Montované haly na míru. Od návrhu až po realizaci.", "Montované haly na mieru. Od návrhu až po realizáciu.")}
        </p>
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
            className="inline-flex items-center justify-center rounded-md border border-white/80 px-7 py-[15px] text-[16px] font-semibold text-white transition-colors hover:bg-white hover:text-navy"
          >
            {t("Prohlédnout realizace", "Pozrieť realizácie")}
          </Link>
        </div>
      </div>
    </div>
  );
}
