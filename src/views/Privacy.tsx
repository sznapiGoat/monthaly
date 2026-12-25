import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";
import { company } from "@/lib/company";
import { alternates, pick, type Lang } from "@/lib/i18n";
import { container } from "@/lib/ui";

export const privacyMeta = (lang: Lang): Metadata => ({
  title: pick(lang)("Ochrana osobních údajů", "Ochrana osobných údajov"),
  alternates: alternates(lang, "/ochrana-osobnich-udaju"),
});

export function Privacy({ lang }: { lang: Lang }) {
  const t = pick(lang);
  // Konkrétní služby (hosting, e-mail, analytika) záměrně nejmenujeme, jen jejich druh.
  const sections: { id?: string; h: string; p: string[] }[] = t(
    [
      {
        h: "Kdo údaje zpracovává",
        p: [
          `Správcem osobních údajů je ${company.name}, IČ ${company.ico}, se sídlem v Brně, zapsaná u Krajského soudu v Brně, oddíl C, vložka 148626.`,
          `S dotazy k osobním údajům nám pište na ${company.email} nebo volejte ${company.phoneIntl}.`,
        ],
      },
      {
        h: "Poptávka a žádost o zavolání",
        p: [
          "Když vyplníte poptávku, zpracováváme jméno, případně firmu, e-mail a telefon, místo stavby, údaje o plánované hale a vaši zprávu. U žádosti o zavolání jen jméno a telefon.",
          "Údaje používáme k tomu, abychom vám odpověděli, připravili nabídku a případně uzavřeli smlouvu. Právním základem je jednání o smlouvě na vaši žádost (čl. 6 odst. 1 písm. b) GDPR). Pokud poptáváte za firmu, zpracováváme vaše kontaktní údaje na základě našeho oprávněného zájmu komunikovat s ní (písm. f).",
          "Vyplnění je dobrovolné, bez kontaktu vám ale nemůžeme odpovědět. Automatizované rozhodování ani profilování nepoužíváme.",
        ],
      },
      {
        h: "Návštěva webu",
        p: [
          "Při každé návštěvě zaznamená server, na kterém web běží, technické údaje: IP adresu, typ prohlížeče, čas a navštívenou adresu. Slouží k provozu a zabezpečení webu (oprávněný zájem) a poskytovatel hostingu je po krátké době, řádově dnech, maže.",
        ],
      },
      {
        id: "cookies",
        h: "Cookies a měření návštěvnosti",
        p: [
          "Bez souhlasu ukládá web do prohlížeče jen dvě věci: vaši volbu ohledně cookies (položka cookie-consent) a na počítači informaci, že jste už viděli úvodní video, aby se znovu nespouštělo samo (položka hero-video-videno). Nikam je neposíláme a zůstanou tam, dokud je v prohlížeči nesmažete.",
          "Pokud zvolíte Přijmout vše, načteme také analytické nástroje třetích stran, které nám ukazují, které stránky se čtou a odkud návštěvníci přicházejí. Ukládají do prohlížeče cookies s platností až 2 roky. Právním základem je váš souhlas.",
          "Reklamní nástroje, které měří účinnost reklamy, se načtou rovněž jen s vaším souhlasem. Souhlas můžete kdykoli odvolat odkazem Nastavení cookies v patičce webu.",
        ],
      },
      {
        h: "Jak dlouho údaje uchováváme",
        p: [
          "Poptávky, ze kterých spolupráce nevznikne, mažeme nejpozději 3 roky od poslední komunikace. Pokud spolupráce vznikne, uchováváme údaje po dobu trvání smlouvy a dál jen po dobu, kterou ukládají zákony (např. účetní a daňové předpisy).",
        ],
      },
      {
        h: "Kdo k údajům má přístup",
        p: [
          "Údaje nikomu neprodáváme. Pracují s nimi jen naši pracovníci a zpracovatelé, kteří pro nás zajišťují provoz: správce webu, poskytovatel hostingu, služba pro doručování e-mailů, poskytovatel naší e-mailové schránky a s vaším souhlasem poskytovatelé analytických a reklamních nástrojů.",
          "Někteří zpracovatelé mohou sídlit mimo Evropskou unii. Předání údajů je v takovém případě zajištěno rámcem EU–USA pro ochranu osobních údajů nebo standardními smluvními doložkami schválenými Evropskou komisí.",
        ],
      },
      {
        h: "Vaše práva",
        p: [
          "Máte právo na přístup ke svým údajům, jejich opravu, výmaz, omezení zpracování a přenositelnost. Proti zpracování na základě oprávněného zájmu můžete vznést námitku a udělený souhlas můžete kdykoli odvolat.",
          `Stačí napsat na ${company.email}. Pokud se vám nebude zdát, jak s údaji zacházíme, můžete podat stížnost u Úřadu pro ochranu osobních údajů, Pplk. Sochora 27, 170 00 Praha 7.`,
        ],
      },
    ],
    [
      {
        h: "Kto údaje spracúva",
        p: [
          `Prevádzkovateľom osobných údajov je ${company.name}, IČO ${company.ico}, so sídlom v Brne, Česká republika, zapísaná na Krajskom súde v Brne, oddiel C, vložka 148626.`,
          `S otázkami k osobným údajom nám píšte na ${company.email} alebo volajte ${company.phoneIntl}.`,
        ],
      },
      {
        h: "Dopyt a žiadosť o zavolanie",
        p: [
          "Keď vyplníte dopyt, spracúvame meno, prípadne firmu, e-mail a telefón, miesto stavby, údaje o plánovanej hale a vašu správu. Pri žiadosti o zavolanie len meno a telefón.",
          "Údaje používame na to, aby sme vám odpovedali, pripravili ponuku a prípadne uzavreli zmluvu. Právnym základom je rokovanie o zmluve na vašu žiadosť (čl. 6 ods. 1 písm. b) GDPR). Ak dopytujete za firmu, spracúvame vaše kontaktné údaje na základe nášho oprávneného záujmu komunikovať s ňou (písm. f).",
          "Vyplnenie je dobrovoľné, bez kontaktu vám však nemôžeme odpovedať. Automatizované rozhodovanie ani profilovanie nepoužívame.",
        ],
      },
      {
        h: "Návšteva webu",
        p: [
          "Pri každej návšteve zaznamená server, na ktorom web beží, technické údaje: IP adresu, typ prehliadača, čas a navštívenú adresu. Slúžia na prevádzku a zabezpečenie webu (oprávnený záujem) a poskytovateľ hostingu ich po krátkom čase, rádovo dňoch, maže.",
        ],
      },
      {
        id: "cookies",
        h: "Cookies a meranie návštevnosti",
        p: [
          "Bez súhlasu ukladá web do prehliadača len dve veci: vašu voľbu týkajúcu sa cookies (položka cookie-consent) a na počítači informáciu, že ste už videli úvodné video, aby sa znova nespúšťalo samo (položka hero-video-videno). Nikam ich neposielame a zostanú tam, kým ich v prehliadači nevymažete.",
          "Ak zvolíte Prijať všetko, načítame aj analytické nástroje tretích strán, ktoré nám ukazujú, ktoré stránky sa čítajú a odkiaľ návštevníci prichádzajú. Ukladajú do prehliadača cookies s platnosťou až 2 roky. Právnym základom je váš súhlas.",
          "Reklamné nástroje, ktoré merajú účinnosť reklamy, sa načítajú rovnako len s vaším súhlasom. Súhlas môžete kedykoľvek odvolať odkazom Nastavenie cookies v pätičke webu.",
        ],
      },
      {
        h: "Ako dlho údaje uchovávame",
        p: [
          "Dopyty, z ktorých spolupráca nevznikne, mažeme najneskôr 3 roky od poslednej komunikácie. Ak spolupráca vznikne, uchovávame údaje počas trvania zmluvy a ďalej len počas doby, ktorú ukladajú zákony (napr. účtovné a daňové predpisy).",
        ],
      },
      {
        h: "Kto má k údajom prístup",
        p: [
          "Údaje nikomu nepredávame. Pracujú s nimi len naši pracovníci a sprostredkovatelia, ktorí pre nás zabezpečujú prevádzku: správca webu, poskytovateľ hostingu, služba na doručovanie e-mailov, poskytovateľ našej e-mailovej schránky a s vaším súhlasom poskytovatelia analytických a reklamných nástrojov.",
          "Niektorí sprostredkovatelia môžu sídliť mimo Európskej únie. Prenos údajov je v takom prípade zabezpečený rámcom EÚ – USA pre ochranu osobných údajov alebo štandardnými zmluvnými doložkami schválenými Európskou komisiou.",
        ],
      },
      {
        h: "Vaše práva",
        p: [
          "Máte právo na prístup k svojim údajom, ich opravu, vymazanie, obmedzenie spracúvania a prenosnosť. Proti spracúvaniu na základe oprávneného záujmu môžete namietať a udelený súhlas môžete kedykoľvek odvolať.",
          `Stačí napísať na ${company.email}. Sťažnosť môžete podať na Úrade na ochranu osobných údajov Slovenskej republiky alebo na českom Úrade pre ochranu osobných údajov, pod ktorý patríme.`,
        ],
      },
    ],
  );

  return (
    <>
      <PageIntro
        lang={lang}
        crumbs={[{ label: t("Ochrana osobních údajů", "Ochrana osobných údajov") }]}
        title={t("Vaše údaje a tento web.", "Vaše údaje a tento web.")}
        lead={t(
          "Co se děje s údaji, které vyplníte v poptávce, a jaké cookies web používá.",
          "Čo sa deje s údajmi, ktoré vyplníte v dopyte, a aké cookies web používa.",
        )}
      />
      <section className="py-16 md:py-24">
        <div className={`${container} max-w-3xl`}>
          {sections.map((s) => (
            <div key={s.h} id={s.id} className="scroll-mt-28 border-b border-line py-8 first:pt-0">
              <h2 className="font-display text-[29px] leading-[1.12] text-ink">{s.h}</h2>
              {s.p.map((para) => (
                <p key={para} className="mt-3 text-[17px] leading-relaxed text-dim">
                  {para}
                </p>
              ))}
            </div>
          ))}
          <p className="mt-8 text-[14px] text-dim">{t("Platí od prosince 2026.", "Platí od decembra 2026.")}</p>
        </div>
      </section>
    </>
  );
}
