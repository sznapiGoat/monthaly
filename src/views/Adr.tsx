import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";
import { alternates, pick, type Lang } from "@/lib/i18n";
import { container } from "@/lib/ui";

export const adrMeta = (lang: Lang): Metadata => ({
  title: pick(lang)("Mimosoudní řešení spotřebitelských sporů", "Alternatívne riešenie spotrebiteľských sporov"),
  alternates: alternates(lang, "/mimosoudni-reseni-spotrebitelskych-sporu"),
});

export function Adr({ lang }: { lang: Lang }) {
  const t = pick(lang);
  return (
    <>
      <PageIntro
        lang={lang}
        crumbs={[{ label: t("Spotřebitelské spory", "Spotrebiteľské spory") }]}
        title={t("Mimosoudní řešení spotřebitelských sporů.", "Alternatívne riešenie spotrebiteľských sporov.")}
      />
      <section className="py-16 md:py-24">
        <div className={container}>
          {/* Šířku řádku drží vnitřní blok, max-w-3xl vedle containeru nefungovalo. */}
          <div className="max-w-[68ch] text-[17px] leading-relaxed text-dim">
            {/* Text od klienta (10. 12. 2026). */}
            <p>
              {t(
                "Naše haly dodáváme převážně firmám a podnikatelům. Pokud si u společnosti MontHaly s.r.o. objednáte halu nebo související službu jako fyzická osoba pro soukromé účely, vystupujete jako spotřebitel. Pokud mezi námi vznikne spor ze smlouvy, obraťte se nejprve přímo na nás. Jestliže se nám spor nepodaří vyřešit dohodou, můžete podat návrh na jeho mimosoudní řešení u České obchodní inspekce.",
                "Naše haly dodávame prevažne firmám a podnikateľom. Ak si v spoločnosti MontHaly s.r.o. objednáte halu alebo súvisiacu službu ako fyzická osoba na súkromné účely, vystupujete ako spotrebiteľ. Ak medzi nami vznikne spor zo zmluvy, obráťte sa najprv priamo na nás. Pokiaľ sa nám spor nepodarí vyriešiť dohodou, môžete podať návrh na jeho alternatívne riešenie Českej obchodnej inšpekcii.",
              )}
            </p>
            <address className="mt-8 border-l-[3px] border-azure pl-5 not-italic text-ink">
              {t("Česká obchodní inspekce", "Česká obchodná inšpekcia")}
              <br />
              {t("Ústřední inspektorát – oddělení ADR", "Ústredný inšpektorát – oddelenie ADR")}
              <br />
              Gorazdova 1969/24, 120 00 Praha 2
              <br />
              E-mail:{" "}
              <a href="mailto:adr@coi.gov.cz" className="font-semibold text-link underline underline-offset-4 transition-colors hover:text-brand">
                adr@coi.gov.cz
              </a>
              <br />
              Web:{" "}
              <a href="https://coi.gov.cz/informace-o-adr/" className="font-semibold text-link underline underline-offset-4 transition-colors hover:text-brand">
                coi.gov.cz/informace-o-adr
              </a>
            </address>
            {lang === "sk" && (
              <p className="mt-8">
                Spotrebiteľ zo Slovenska sa môže obrátiť aj na Európske spotrebiteľské centrum.
              </p>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
