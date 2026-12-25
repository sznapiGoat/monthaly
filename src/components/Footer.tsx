import { Img } from "@/components/Img";
import Link from "next/link";
import { CookieSettingsButton } from "@/components/CookieConsent";
import { Year } from "@/components/Year";
import { getContent } from "@/lib/content";
import { localize, pick, type Lang } from "@/lib/i18n";
import { container } from "@/lib/ui";

const heading = "text-[16px] font-semibold text-white";

export function Footer({ lang }: { lang: Lang }) {
  const t = pick(lang);
  const l = (href: string) => localize(lang, href);
  const { company, halls } = getContent(lang);

  return (
    <footer className="bg-night text-white/75">
      <div className={`${container} grid gap-x-8 gap-y-12 py-16 md:grid-cols-12 md:py-20`}>
        {/* Pod 1280 px logo na samostatném řádku, aby se telefon vešel na jeden řádek (13" MacBook, 12/2026). */}
        <div className="md:col-span-12 xl:col-span-4">
          <Link href={l("/")} aria-label={t("MontHaly, úvodní stránka", "MontHaly, úvodná stránka")} className="inline-block">
            <Img src="/logo-light.svg" alt="MontHaly" width={160} height={40} className="h-10 w-auto" />
          </Link>
          <p className="mt-6 max-w-xs text-[15px] leading-relaxed">
            {t("Odolné montované haly na míru. Od návrhu až po realizaci.", "Odolné montované haly na mieru. Od návrhu až po realizáciu.")}
          </p>
          <address className="mt-6 text-[14px] not-italic leading-relaxed text-white/60">
            {company.name}
            <br />
            {t("Sídlo", "Sídlo")}: {company.address}
            <br />
            {t("IČ", "IČO")} {company.ico} · DIČ {company.dic}
          </address>
        </div>

        <div className="md:col-span-5 xl:col-span-3">
          <h2 className={heading}>{t("Montované haly", "Montované haly")}</h2>
          <ul className="mt-3 text-[15px] md:mt-5 md:space-y-2.5">
            {halls.map((h) => (
              <li key={h.slug}>
                <Link href={l(`/haly/${h.slug}`)} className="block py-2.5 md:inline md:py-0 hover:text-white">
                  {h.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-3 xl:col-span-2">
          <h2 className={heading}>MontHaly</h2>
          <ul className="mt-3 text-[15px] md:mt-5 md:space-y-2.5">
            <li>
              <Link href={l("/realizace")} className="block py-2.5 md:inline md:py-0 hover:text-white">{t("Realizace", "Realizácie")}</Link>
            </li>
            <li>
              <Link href={l("/jak-pracujeme")} className="block py-2.5 md:inline md:py-0 hover:text-white">{t("Jak pracujeme", "Ako pracujeme")}</Link>
            </li>
            <li>
              <Link href={l("/cena-montovane-haly")} className="block py-2.5 md:inline md:py-0 hover:text-white">{t("Cena haly", "Cena haly")}</Link>
            </li>
            <li>
              <Link href={l("/kontakt")} className="block py-2.5 md:inline md:py-0 hover:text-white">Kontakt</Link>
            </li>
            <li>
              <Link href={l("/poptavka")} className="block py-2.5 md:inline md:py-0 hover:text-white">{t("Nezávazná poptávka", "Nezáväzný dopyt")}</Link>
            </li>
          </ul>
        </div>

        <div className="md:col-span-4 xl:col-span-3">
          <h2 className={heading}>{t("Jsme vám k dispozici", "Sme vám k dispozícii")}</h2>
          <a
            href={`tel:${company.phone}`}
            className="mt-3 block whitespace-nowrap py-2 md:mt-5 md:py-0 font-display text-[29px] leading-[0.9] tabular-nums md:text-[22px] lg:text-[29px] text-white hover:text-azure-soft"
          >
            {company.phoneIntl}
          </a>
          <a href={`mailto:${company.email}`} className="mt-1 block py-2.5 text-[15px] hover:text-white md:mt-3 md:py-0">
            {company.email}
          </a>
        </div>
      </div>

      <div className="border-t border-line-dark">
        <div className={`${container} flex flex-col gap-3 py-6 text-[14px] text-white/60 sm:flex-row sm:items-center sm:justify-between`}>
          {/* Právní doložka od klienta (2. 12. 2026). */}
          <p className="max-w-[72ch] leading-relaxed">
            © <Year /> {company.name}{" "}
            {t(
              "Společnost MontHaly s.r.o. je oprávněným uživatelem značky NELPET, domén nelpet.cz a nelpet.sk a právním nástupcem portfolia realizací společnosti NELPET s.r.o.",
              "Spoločnosť MontHaly s.r.o. je oprávneným používateľom značky NELPET, domén nelpet.cz a nelpet.sk a právnym nástupcom portfólia realizácií spoločnosti NELPET s.r.o.",
            )}
          </p>
          <div className="flex flex-wrap gap-x-6 md:gap-y-2">
            <Link href={l("/ochrana-osobnich-udaju")} className="py-2.5 md:py-0 hover:text-white">
              {t("Ochrana osobních údajů", "Ochrana osobných údajov")}
            </Link>
            <Link href={l("/mimosoudni-reseni-spotrebitelskych-sporu")} className="py-2.5 md:py-0 hover:text-white">
              {t("Spotřebitelské spory", "Spotrebiteľské spory")}
            </Link>
            <CookieSettingsButton className="py-2.5 text-left md:py-0 hover:text-white" label={t("Nastavení cookies", "Nastavenie cookies")} />
          </div>
        </div>
      </div>
    </footer>
  );
}
