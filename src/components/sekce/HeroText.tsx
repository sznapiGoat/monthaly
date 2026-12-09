import Link from "next/link";
import { localize, pick, type Lang } from "@/lib/i18n";
import { company } from "@/lib/company";
import { btn } from "@/lib/ui";

/** Texty hero v obalu přes celou plochu (text vlevo přes video). Znění podle kontroly klienta 8. 12. 2026. */
export function HeroText({ lang }: { lang: Lang }) {
  const t = pick(lang);
  const l = (href: string) => localize(lang, href);

  return (
    <div className="mx-auto flex min-h-[calc(100svh-72px-64px)] w-full max-w-[1240px] min-[1800px]:max-w-[1440px] flex-col justify-center px-5 py-16 sm:px-8 md:min-h-[620px] lg:min-h-[680px]">
      <div className="max-w-[980px] [text-shadow:0_1px_2px_rgb(22_26_45/0.35),0_2px_28px_rgb(22_26_45/0.6)]">
        {/* Účel hned v nadpisu: tři hlavní využití podle obchodních priorit (kontrola klienta 8. 12. 2026). */}
        <h1 className="hero-in font-display">
          <span className="block text-[49px] leading-[0.93] sm:text-[67px] lg:text-[78px]">Montované haly</span>
          <span className="mt-2 block text-[31px] leading-[0.99] text-white/90 sm:text-[42px] lg:text-[49px]">
            {t("pro sklady, sportoviště a jízdárny.", "pre sklady, športoviská a jazdiarne.")}
          </span>
        </h1>
        <p className="hero-in mt-7 max-w-[540px] text-[18px] leading-relaxed text-white/85 [animation-delay:120ms]">
          {t(
            "Řekněte nám, k čemu bude hala sloužit a kde má stát. Navrhneme halu na míru, spočítáme zatížení sněhem a větrem pro vaše místo a zajistíme montáž.",
            "Povedzte nám, na čo bude hala slúžiť a kde má stáť. Navrhneme halu na mieru, vypočítame zaťaženie snehom a vetrom pre vaše miesto a zabezpečíme montáž.",
          )}
        </p>
        <div className="hero-in mt-9 flex flex-col items-start gap-5 [animation-delay:240ms] sm:flex-row sm:items-center sm:gap-8">
          <Link href={l("/poptavka")} className={btn.primary}>
            {t("Chci nabídku haly", "Chcem ponuku haly")}
          </Link>
          {/* Telefon výrazně hned u hlavního tlačítka (klient 9. 12. 2026). */}
          <a href={`tel:${company.phone}`} className="group flex flex-col leading-tight text-white">
            <span className="text-[13px] text-white/75">{t("nebo zavolejte", "alebo zavolajte")}</span>
            <span className="whitespace-nowrap text-[24px] font-bold tabular-nums tracking-tight underline decoration-white/0 underline-offset-4 transition-colors group-hover:decoration-white sm:text-[26px]">
              {company.phoneIntl}
            </span>
          </a>
          <Link
            href={l("/realizace")}
            className="py-2 text-[15px] font-semibold text-white underline decoration-white/40 underline-offset-4 transition-colors hover:decoration-white"
          >
            {t("Prohlédnout realizace", "Pozrieť realizácie")}
          </Link>
        </div>
      </div>
    </div>
  );
}
