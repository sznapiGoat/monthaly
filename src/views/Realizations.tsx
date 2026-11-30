import type { Metadata } from "next";
import { CtaBand } from "@/components/CtaBand";
import { RealizationsGrid } from "@/components/FilterGrid";
import { PageIntro } from "@/components/PageIntro";
import { MapaRealizaci } from "@/components/sekce/MapaRealizaci";
import { toSummary, VYKRES_SLUG } from "@/components/sekce/types";
import { VykresSheet } from "@/components/sekce/Vykres";
import { getContent } from "@/lib/content";
import { alternates, locales, pick, type Lang } from "@/lib/i18n";
import { container } from "@/lib/ui";

export const realizationsMeta = (lang: Lang): Metadata => {
  const t = pick(lang);
  return {
    title: t("Realizace montovaných hal", "Realizácie montovaných hál"),
    description: t(
      "Skladové, sportovní i víceúčelové montované haly, které už stojí. Rozměry, plocha a fotografie ze stavby i hotových hal.",
      "Skladové, športové aj viacúčelové montované haly, ktoré už stoja. Rozmery, plocha a fotografie zo stavby aj hotových hál.",
    ),
    alternates: alternates(lang, "/realizace"),
  };
};

export function Realizations({ lang }: { lang: Lang }) {
  const t = pick(lang);
  const { realizations, realizationCategories } = getContent(lang);
  const bySize = [...realizations].sort((a, b) => a.areaM2 - b.areaM2);
  const smallest = bySize[0];
  const largest = bySize[bySize.length - 1];
  const fmt = (n: number) => n.toLocaleString(locales[lang]);
  const pair = largest.slug === "skladove-haly-mosnov";
  // Výkres a mapa dostávají do prohlížeče jen výtah z realizací, ne celá data.
  const realizationSummary = realizations.map(toSummary);
  const vykres = realizationSummary.find((r) => r.slug === VYKRES_SLUG)!;

  return (
    <>
      <PageIntro
        lang={lang}
        crumbs={[{ label: t("Realizace", "Realizácie") }]}
        title={t("Podívejte se, co už stojí.", "Pozrite sa, čo už stojí.")}
        lead={t(
          `${realizations.length} realizací v Česku i na Slovensku, od kompaktní haly ${fmt(smallest.areaM2)} m² po ${pair ? "dvojici skladových hal" : "halu"} s ${fmt(largest.areaM2)} m². U každé najdete rozměry, plochu a fotografie.`,
          `${realizations.length} realizácií v Česku aj na Slovensku, od kompaktnej haly ${fmt(smallest.areaM2)} m² po ${pair ? "dvojicu skladových hál" : "halu"} s ${fmt(largest.areaM2)} m². Pri každej nájdete rozmery, plochu a fotografie.`,
        )}
      />
      {/* Od výkresu po halu: úvod realizací. Výkres se kreslí, až k němu člověk doscrolluje. */}
      <section className="bg-night py-20 text-white md:py-28">
        <div className={`${container} grid items-center gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]`}>
          <div>
            <h2 className="font-display text-[40px] leading-[0.95] sm:text-[51px]">{t("Od výkresu po hotovou halu.", "Od výkresu po hotovú halu.")}</h2>
            <p className="mt-5 max-w-[46ch] text-[17px] leading-relaxed text-white/75">
              {t(
                `Každou halu nejdřív nakreslí naši projektanti, pak ji postaví vlastní montážníci. Tady skladová hala v Lhotce nad Bečvou: ${vykres.dimensions}, montáž za ${vykres.assemblyDays} dny.`,
                `Každú halu najprv nakreslia naši projektanti, potom ju postavia vlastní montážnici. Tu skladová hala v Lhotke nad Bečvou: ${vykres.dimensions}, montáž za ${vykres.assemblyDays} dni.`,
              )}
            </p>
          </div>
          <VykresSheet lang={lang} item={vykres} />
        </div>
      </section>

      <section className="py-14 md:py-20">
        <div className={container}>
          <RealizationsGrid lang={lang} realizations={realizations} categories={realizationCategories} />
        </div>
      </section>
      {/* Mapa realizací pod přehledem. */}
      <section className="bg-night py-20 text-white md:py-28">
        <div className={`${container} grid items-center gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]`}>
          <div>
            <h2 className="font-display text-[40px] leading-[0.95] sm:text-[51px]">{t("Kde už naše haly stojí.", "Kde už naše haly stoja.")}</h2>
            <p className="mt-5 max-w-[46ch] text-[17px] leading-relaxed text-white/75">
              {t(
                "Po celém Česku a na Slovensku. Najeďte na bod a uvidíte, co jsme tam postavili.",
                "Po celom Česku a na Slovensku. Prejdite na bod a uvidíte, čo sme tam postavili.",
              )}
            </p>
          </div>
          <MapaRealizaci lang={lang} realizations={realizationSummary} />
        </div>
      </section>

      <CtaBand
        lang={lang}
        title={t("Podobný prostor pro vás?", "Podobný priestor pre vás?")}
        text={t(
          "Napište, která realizace se vám líbí a co potřebujete vy. Navrhneme řešení pro vaše místo a provoz.",
          "Napíšte, ktorá realizácia sa vám páči a čo potrebujete vy. Navrhneme riešenie pre vaše miesto a prevádzku.",
        )}
      />
    </>
  );
}
