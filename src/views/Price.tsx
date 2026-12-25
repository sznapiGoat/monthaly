import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { Faq } from "@/components/Faq";
import { Img } from "@/components/Img";
import { PageIntro } from "@/components/PageIntro";
import { getContent } from "@/lib/content";
import { alternates, localize, pick, type Lang } from "@/lib/i18n";
import { btn, container, link } from "@/lib/ui";

// NÁVRH TEXTŮ, čeká na schválení klientem. Bez částek: klient ceny nezveřejňuje.
// Stránka odpovídá na dotaz „montované haly cena“ tím, co cenu ovlivňuje, a vede k poptávce.
export const priceMeta = (lang: Lang): Metadata => {
  const t = pick(lang);
  return {
    title: t("Kolik stojí montovaná hala a co ovlivňuje cenu", "Koľko stojí montovaná hala a čo ovplyvňuje cenu"),
    description: t(
      "Co rozhoduje o ceně montované haly: rozměry, zatížení sněhem a větrem, opláštění, vybavení, podklad i dokumentace. Nabídku pošleme do několika dnů.",
      "Čo rozhoduje o cene montovanej haly: rozmery, zaťaženie snehom a vetrom, opláštenie, vybavenie, podklad aj dokumentácia. Ponuku pošleme do niekoľkých dní.",
    ),
    alternates: alternates(lang, "/cena-montovane-haly"),
  };
};

// Otázky, které souvisejí s cenou (pořadí je v obou jazycích stejné): rozměry, dokumentace, zateplení, povolení, hala z e-shopu.
const FAQ_IDS = [1, 3, 4, 6, 8];

export function Price({ lang }: { lang: Lang }) {
  const t = pick(lang);
  const l = (href: string) => localize(lang, href);
  const { faq } = getContent(lang);

  const factors = [
    {
      title: t("Rozměry a výška", "Rozmery a výška"),
      text: t(
        "Základ je plocha, cenu ale výrazně mění i výška a rozpětí bez podpěr. Široká hala bez sloupů uprostřed potřebuje mohutnější konstrukci.",
        "Základom je plocha, cenu však výrazne mení aj výška a rozpätie bez podpier. Široká hala bez stĺpov uprostred potrebuje mohutnejšiu konštrukciu.",
      ),
    },
    {
      title: t("Místo stavby: sníh a vítr", "Miesto stavby: sneh a vietor"),
      text: t(
        "Konstrukci počítáme na zatížení sněhem a větrem v místě, kde má hala stát. Hala na horách je jiná stavba než stejně velká hala v nížině.",
        "Konštrukciu počítame na zaťaženie snehom a vetrom v mieste, kde má hala stáť. Hala na horách je iná stavba než rovnako veľká hala v nížine.",
      ),
    },
    {
      title: t("Účel a provoz", "Účel a prevádzka"),
      text: t(
        "Sklad, výroba, jízdárna nebo hangár mají jiné nároky na světlou výšku, šířku vjezdů a pohyb techniky uvnitř.",
        "Sklad, výroba, jazdiareň alebo hangár majú iné nároky na svetlú výšku, šírku vjazdov a pohyb techniky vnútri.",
      ),
    },
    {
      title: t("Opláštění a zateplení", "Opláštenie a zateplenie"),
      text: t(
        "Jednotlivé materiály se liší cenou i tím, jak drží teplo. Sezónní sklad potřebuje něco jiného než dílna, kde se pracuje celý rok.",
        "Jednotlivé materiály sa líšia cenou aj tým, ako držia teplo. Sezónny sklad potrebuje niečo iné než dielňa, kde sa pracuje celý rok.",
      ),
    },
    {
      title: t("Vrata, dveře a vybavení", "Brány, dvere a vybavenie"),
      text: t(
        "Rozhoduje počet a velikost vrat, vstupní dveře, prosvětlení, větrání nebo vytápění.",
        "Rozhoduje počet a veľkosť brán, vstupné dvere, presvetlenie, vetranie alebo vykurovanie.",
      ),
    },
    {
      title: t("Podklad a kotvení", "Podklad a kotvenie"),
      text: t(
        "Záleží na tom, jestli je na pozemku hotová zpevněná plocha, nebo se podklad teprve připravuje. Podle podkladu a zatížení se volí i kotvení.",
        "Záleží na tom, či je na pozemku hotová spevnená plocha, alebo sa podklad ešte len pripravuje. Podľa podkladu a zaťaženia sa volí aj kotvenie.",
      ),
    },
    {
      title: t("Dokumentace a povolení", "Dokumentácia a povolenie"),
      text: t(
        "Rozsah projektové dokumentace závisí na záměru a na tom, co bude vyžadovat stavební úřad.",
        "Rozsah projektovej dokumentácie závisí od zámeru a od toho, čo bude vyžadovať stavebný úrad.",
      ),
    },
    {
      title: t("Doprava a montáž", "Doprava a montáž"),
      text: t(
        "Do ceny se promítne vzdálenost, přístup techniky na pozemek a požadovaný termín.",
        "Do ceny sa premietne vzdialenosť, prístup techniky na pozemok a požadovaný termín.",
      ),
    },
  ];

  const needs = [
    { k: t("K čemu má hala sloužit", "Na čo má hala slúžiť"), v: t("Co v ní bude a jak se bude prostor používat.", "Čo v nej bude a ako sa bude priestor používať.") },
    { k: t("Přibližná velikost", "Približná veľkosť"), v: t("Orientační rozměry, nebo jen co se má dovnitř vejít.", "Orientačné rozmery, alebo len čo sa má dovnútra zmestiť.") },
    { k: t("Adresa, kde má hala stát", "Adresa, kde má hala stáť"), v: t("Kvůli zatížení sněhem a větrem, kotvení a dopravě.", "Kvôli zaťaženiu snehom a vetrom, kotveniu a doprave.") },
    { k: t("Fotky nebo nákres pozemku", "Fotky alebo nákres pozemku"), v: t("Pomohou s podkladem, přístupem techniky a umístěním vjezdů.", "Pomôžu s podkladom, prístupom techniky a umiestnením vjazdov.") },
  ];

  return (
    <>
      <PageIntro
        lang={lang}
        crumbs={[{ label: t("Co ovlivňuje cenu", "Čo ovplyvňuje cenu") }]}
        title={t("Kolik stojí montovaná hala?", "Koľko stojí montovaná hala?")}
        lead={t(
          "Dvě haly se stejnou plochou se mohou cenou výrazně lišit. Tady je, co o ceně rozhoduje. Konkrétní nabídku vám pošleme do několika dnů podle složitosti haly.",
          "Dve haly s rovnakou plochou sa môžu cenou výrazne líšiť. Tu je, čo o cene rozhoduje. Konkrétnu ponuku vám pošleme do niekoľkých dní podľa zložitosti haly.",
        )}
      />

      <section className="py-20 md:py-28">
        <div className={`${container} grid gap-14 lg:grid-cols-12`}>
          <ul className="lg:col-span-7">
            {factors.map((f) => (
              <li key={f.title} className="border-t border-line py-8 first:border-t-0 first:pt-0 last:pb-0">
                <h2 className="font-display text-[29px] leading-[1.12] text-ink sm:text-[33px]">{f.title}</h2>
                <p className="mt-3 max-w-[60ch] text-[17px] leading-relaxed text-dim">{f.text}</p>
              </li>
            ))}
          </ul>
          <aside className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <div className="relative aspect-[4/3] overflow-clip rounded-md bg-mist">
                <Img
                  src="/foto/vyrobni-haly.webp"
                  alt={t("Zateplená výrobní hala z tmavých sendvičových panelů", "Zateplená výrobná hala z tmavých sendvičových panelov")}
                  fill
                  sizes="(min-width: 1024px) 480px, 100vw"
                  className="object-cover"
                />
              </div>
              <h2 className="mt-8 font-display text-[31px] leading-[1.12] text-ink sm:text-[36px]">{t("Proč tu není ceník", "Prečo tu nie je cenník")}</h2>
              <p className="mt-4 text-[17px] leading-relaxed text-dim">
                {t(
                  "Cena za metr čtvereční by vám řekla málo. Jinak vychází sklad v nížině a jinak zateplená dílna na horách, i když mají stejnou plochu. Raději spočítáme přímo vaši halu.",
                  "Cena za meter štvorcový by vám povedala málo. Inak vychádza sklad v nížine a inak zateplená dielňa na horách, aj keď majú rovnakú plochu. Radšej vypočítame priamo vašu halu.",
                )}
              </p>
              <Link href={l("/realizace")} className={`${link} mt-5 inline-block`}>
                {t("Prohlédněte si skutečné realizace", "Pozrite si skutočné realizácie")}
              </Link>
            </div>
          </aside>
        </div>
      </section>

      <section className="bg-night text-white">
        <div className={`${container} grid gap-12 py-20 md:py-24 lg:grid-cols-12`}>
          <div className="lg:col-span-5">
            <h2 className="font-display text-[38px] leading-[0.94] sm:text-[47px]">{t("Co potřebujeme k nabídce", "Čo potrebujeme na ponuku")}</h2>
            <p className="mt-5 max-w-[44ch] text-[17px] leading-relaxed text-white/70">
              {t("Projekt mít nemusíte. Stačí pár údajů, zbytek doladíme společně.", "Projekt mať nemusíte. Stačí pár údajov, zvyšok doladíme spoločne.")}
            </p>
            <Link href={l("/poptavka")} className={`${btn.primary} mt-8`}>
              {t("Poptat halu", "Dopytovať halu")}
            </Link>
          </div>
          <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:col-span-7">
            {needs.map((n) => (
              <div key={n.k} className="border-t border-line-dark pt-5">
                <dt className="text-[18px] font-bold">{n.k}</dt>
                <dd className="mt-2 text-[15px] leading-relaxed text-white/65">{n.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className={`${container} grid gap-12 lg:grid-cols-12`}>
          <div className="lg:col-span-5">
            <h2 className="font-display text-[42px] leading-[0.92] text-ink sm:text-[49px]">{t("Co s cenou souvisí", "Čo s cenou súvisí")}</h2>
          </div>
          <div className="lg:col-span-7">
            <Faq items={FAQ_IDS.map((i) => faq[i])} />
          </div>
        </div>
      </section>

      <CtaBand lang={lang} />
    </>
  );
}
