import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBand } from "@/components/CtaBand";
import { Img } from "@/components/Img";
import { Model3D } from "@/components/sekce/Model3D";
import { getContent } from "@/lib/content";
import { alternates, areaText, localize, pick, type Lang } from "@/lib/i18n";
import { nbsp } from "@/lib/typo";
import { container } from "@/lib/ui";

// NÁVRH TEXTŮ, čeká na schválení klientem. Bez částek: klient ceny nezveřejňuje.
// Stránka odpovídá na dotaz „montované haly cena“: rozměry si člověk vyzkouší na modelu a vidí, proč samotná plocha nestačí.
export const priceMeta = (lang: Lang): Metadata => {
  const t = pick(lang);
  return {
    title: t("Kolik stojí montovaná hala a co ovlivňuje cenu", "Koľko stojí montovaná hala a čo ovplyvňuje cenu"),
    description: t(
      "Co rozhoduje o ceně montované haly: rozměry, zatížení sněhem a větrem, opláštění i příprava pozemku. Nastavte si rozměry a nabídku pošleme do několika dnů.",
      "Čo rozhoduje o cene montovanej haly: rozmery, zaťaženie snehom a vetrom, opláštenie aj príprava pozemku. Nastavte si rozmery a ponuku pošleme do niekoľkých dní.",
    ),
    alternates: alternates(lang, "/cena-montovane-haly"),
  };
};

// Dvě skutečné haly se stejnou plochou 375 m²: 15 × 25 m a 25 × 15 m.
const PAIR = ["skladova-hala-vamberk", "letecky-hangar-nachod"];

export function Price({ lang }: { lang: Lang }) {
  const t = pick(lang);
  const { realizations } = getContent(lang);
  const pair = PAIR.map((slug) => realizations.find((r) => r.slug === slug)!);

  const factors = [
    { title: t("Rozměry", "Rozmery"), text: t("Plocha, výška a šířka bez podpěr.", "Plocha, výška a šírka bez podpier.") },
    { title: t("Místo", "Miesto"), text: t("Zatížení sněhem a větrem tam, kde má hala stát.", "Zaťaženie snehom a vetrom tam, kde má hala stáť.") },
    { title: t("Provedení", "Vyhotovenie"), text: t("Opláštění, zateplení, vrata a další vybavení.", "Opláštenie, zateplenie, brány a ďalšie vybavenie.") },
    { title: t("Pozemek", "Pozemok"), text: t("Podklad, kotvení a přístup techniky.", "Podklad, kotvenie a prístup techniky.") },
  ];

  return (
    <>
      <section data-dark className="bg-night text-white">
        <div className={`${container} pb-16 pt-8 md:pb-24`}>
          <Breadcrumbs lang={lang} light items={[{ label: t("Cena haly", "Cena haly") }]} />
          <div className="mt-10 grid items-center gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
            <div>
              <h1 className="font-display text-[40px] leading-[0.98] min-[400px]:text-[45px] sm:text-[60px]">
                {t("Kolik stojí montovaná hala?", "Koľko stojí montovaná hala?")}
              </h1>
              <p className="mt-6 max-w-[42ch] text-[18px] leading-relaxed text-white/75">
                {nbsp(
                  t(
                    "Nastavte rozměry a pošlete nám je. Nabídku pro vaše místo dostanete do několika dnů.",
                    "Nastavte rozmery a pošlite nám ich. Ponuku pre vaše miesto dostanete do niekoľkých dní.",
                  ),
                )}
              </p>
            </div>
            <Model3D lang={lang} />
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className={container}>
          <h2 className="font-display text-[38px] leading-[0.98] text-ink sm:text-[51px]">{t("Stejná plocha. Jiná hala.", "Rovnaká plocha. Iná hala.")}</h2>
          <p className="mt-5 max-w-[56ch] text-[17px] leading-relaxed text-dim">
            {nbsp(
              t(
                "Obě haly mají 375 m². Hangár je ale široký 25 metrů, aby do něj vjela letadla. Proto cenu nepočítáme jen podle metrů.",
                "Obe haly majú 375 m². Hangár je však široký 25 metrov, aby doň vošli lietadlá. Preto cenu nepočítame len podľa metrov.",
              ),
            )}
          </p>
          <div className="mt-10 grid gap-10 sm:grid-cols-2 sm:gap-6">
            {pair.map((r) => (
              <Link key={r.slug} href={localize(lang, `/realizace/${r.slug}`)} className="group block">
                <div className="relative aspect-[4/3] overflow-clip rounded-md bg-mist">
                  <Img src={r.photos[0].src} alt={r.photos[0].alt} fill sizes="(min-width: 640px) 50vw, 100vw" className="object-cover" />
                </div>
                <div className="mt-4 flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-[24px] leading-[1.12] text-ink transition-colors group-hover:text-brand sm:text-[27px]">{r.dimensions}</h3>
                  <span className="shrink-0 text-[15px] font-semibold tabular-nums text-ink">{areaText(r)}</span>
                </div>
                <p className="mt-1 text-[15px] text-dim">
                  {r.kind}, {r.place}
                </p>
              </Link>
            ))}
          </div>

          <h2 className="mt-20 font-display text-[29px] leading-[1.08] text-ink sm:text-[36px] md:mt-28">{t("Co rozhoduje o ceně", "Čo rozhoduje o cene")}</h2>
          <dl className="mt-8 grid gap-x-8 gap-y-7 border-t-[3px] border-azure pt-7 sm:grid-cols-2 lg:grid-cols-4">
            {factors.map((f) => (
              <div key={f.title}>
                <dt className="text-[20px] font-bold text-ink">{f.title}</dt>
                <dd className="mt-1.5 text-[16px] leading-relaxed text-dim">{nbsp(f.text)}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <CtaBand lang={lang} />
    </>
  );
}
