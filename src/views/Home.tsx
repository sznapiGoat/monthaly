import { Img } from "@/components/Img";
import Link from "next/link";
import { HallCard, RealizationCard } from "@/components/Cards";
import { CtaBand } from "@/components/CtaBand";
import { Faq } from "@/components/Faq";
import { Testimonials } from "@/components/Testimonials";
import { HeroFoto } from "@/components/sekce/HeroFoto";
import { HeroText } from "@/components/sekce/HeroText";
import { Model3D } from "@/components/sekce/Model3D";
import { getContent } from "@/lib/content";
import { testimonials } from "@/lib/data";
import { absolute, areaText, localize, pick, type Lang } from "@/lib/i18n";
import { nbsp } from "@/lib/typo";
import { btn, container, link, tap } from "@/lib/ui";

const h2 = "font-display text-[40px] leading-[0.95] text-ink sm:text-[51px]";
const lead = "mt-5 max-w-[60ch] text-[17px] leading-relaxed text-dim";

export function Home({ lang }: { lang: Lang }) {
  const t = pick(lang);
  const l = (href: string) => localize(lang, href);
  const { clients, faq, getRealization, halls, realizations, steps } = getContent(lang);
  const hall = (slug: string) => halls.find((h) => h.slug === slug)!;
  // Tři hlavní účely s texty z kontroly klienta (8. 12. 2026) a realizací, která slib dokládá.
  const main = [
    {
      hall: hall("skladove-haly"),
      text: t(
        "Navrhneme sklad podle toho, co ukládáte a jakou technikou navážíte zboží. Už při návrhu můžeme počítat s pozdějším prodloužením.",
        "Navrhneme sklad podľa toho, čo uskladňujete a akou technikou navážate tovar. Už pri návrhu môžeme počítať s neskorším predĺžením.",
      ),
      proof: getRealization("skladova-hala-lhotka-nad-becvou")!,
      extra: t("montáž za 2 dny", "montáž za 2 dni"),
    },
    {
      hall: hall("sportovni-haly"),
      text: t(
        "V létě otevřete boční plachty a hřiště větrá po celé délce. Na zimu boky opět uzavřete.",
        "V lete otvoríte bočné plachty a ihrisko vetrá po celej dĺžke. Na zimu boky opäť uzavriete.",
      ),
      proof: getRealization("sportovni-hala-brno")!,
      extra: t("snímatelné bočnice s potiskem", "snímateľné bočnice s potlačou"),
    },
    {
      hall: hall("jezdecke-haly"),
      text: t(
        "Jezděte pod střechou po celý rok. Navrhneme volnou jízdní plochu, větrání i vjezdy pro techniku, která udržuje povrch.",
        "Jazdite pod strechou celý rok. Navrhneme voľnú jazdnú plochu, vetranie aj vjazdy pre techniku, ktorá udržiava povrch.",
      ),
      proof: getRealization("jezdecka-hala-lojovice")!,
      extra: t("průjezd široký 10 m", "prejazd široký 10 m"),
    },
  ];
  const others = halls.filter((h) => !main.some((m) => m.hall === h));

  // Tři poutáky z klientova zadání (11/2026). Banner 1: „od 4 týdnů“ místo „za 4 týdny“, domluveno s klientem.
  const banners = [
    {
      label: t("Čas", "Čas"),
      order: "",
      title: t("Chybí vám prostor? Vaše hala na míru může stát už od 4 týdnů.", "Chýba vám priestor? Vaša hala na mieru môže stáť už od 4 týždňov."),
      text: t(
        "Rychlé navýšení kapacity bez zbytečného čekání. Reagujeme okamžitě tam, kde ostatní teprve plánují.",
        "Rýchle navýšenie kapacity bez zbytočného čakania. Reagujeme okamžite tam, kde ostatní ešte len plánujú.",
      ),
    },
    {
      label: t("Jednoduchost", "Jednoduchosť"),
      order: "",
      title: t("Nemusíte mít hotový projekt ani znát přesné rozměry.", "Nemusíte mať hotový projekt ani poznať presné rozmery."),
      text: t(
        "Stačí nám říct, co potřebujete zastřešit. Kompletní návrh, statické posouzení i projektovou dokumentaci vyřešíme za vás.",
        "Stačí nám povedať, čo potrebujete zastrešiť. Kompletný návrh, statické posúdenie aj projektovú dokumentáciu vyriešime za vás.",
      ),
    },
    {
      label: t("Jistota", "Istota"),
      order: "[[data-sezona=zima]_&]:order-first",
      title: t("Rychlost bez kompromisů. Jistota ověřená statickým výpočtem.", "Rýchlosť bez kompromisov. Istota overená statickým výpočtom."),
      text: t(
        "Každou halu dimenzujeme na reálné sněhové a větrné zatížení vaší lokality. Proto si můžeme dovolit garantovat nadstandardní záruku až 6 let.",
        "Každú halu dimenzujeme na reálne snehové a veterné zaťaženie vašej lokality. Preto si môžeme dovoliť garantovať nadštandardnú záruku až 6 rokov.",
      ),
    },
  ];

  const homeTestimonials = ["Martin Mičánek", "Petr Hronek", "Roman Šindelář", "Jiří Hebelka"];
  const featured = ["skladova-hala-lhotka-nad-becvou", "sportovni-hala-brno", "jezdecka-hala-lojovice"].map((s) => getRealization(s)!);
  // Pod třemi hlavními jen výběr, celý seznam je na stránce Realizace.
  const rest = realizations.filter((r) => !featured.some((f) => f.slug === r.slug)).slice(0, 8);

  // Název webu, který Google ukáže nad adresou ve výsledcích.
  const site = { "@context": "https://schema.org", "@type": "WebSite", name: "MontHaly", url: `${absolute(lang, "/")}/` };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(site) }} />
      {/* Hero */}
      <section id="hero" className="relative isolate overflow-clip bg-night pt-16 text-white">
        <HeroFoto lang={lang} />
        <HeroText lang={lang} />

        <div className="border-t border-white/15 bg-night/55 backdrop-blur-sm">
          <ul className={`${container} grid text-[14px] sm:grid-cols-3 sm:text-[15px]`}>
            {[
              { href: "#otazky", strong: t("Záruka až 6 let", "Záruka až 6 rokov"), rest: t("u vybraných řešení", "pri vybraných riešeniach") },
              { href: l("/jak-pracujeme"), strong: t("Hala na klíč", "Hala na kľúč"), rest: t("už od 4 týdnů", "už od 4 týždňov") },
              { href: l("/jak-pracujeme"), strong: t("Navržené na sníh a vítr", "Navrhnuté na sneh a vietor"), rest: t("v místě stavby", "v mieste stavby") },
            ].map((item, i) => (
              <li key={item.strong} className={i > 0 ? "border-white/15 max-sm:border-t sm:border-l" : ""}>
                <Link href={item.href} className={`block py-4 text-white/70 hover:text-white sm:py-5 ${i === 0 ? "sm:pr-6" : "sm:px-6"}`}>
                  <span className="font-semibold text-azure">{item.strong}</span> {nbsp(item.rest)}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Typy hal: tři hlavní vstupy podle účelu, každý s realizací jako důkazem, ostatní pod „Další využití“ (kontrola klienta 8. 12. 2026). */}
      <section className="py-20 md:py-28">
        <div className={container}>
          <div>
            <h2 className={h2}>{t("Jakou halu potřebujete?", "Akú halu potrebujete?")}</h2>
            <p className={lead}>
              {t(
                "Vyberte podle toho, k čemu bude hala sloužit. Konstrukci, opláštění a vybavení přizpůsobíme vašemu provozu a místu stavby.",
                "Vyberte podľa toho, na čo bude hala slúžiť. Konštrukciu, opláštenie a vybavenie prispôsobíme vašej prevádzke a miestu stavby.",
              )}
            </p>
          </div>
          <ul className="mt-12 grid gap-x-6 gap-y-12 lg:grid-cols-3">
            {main.map(({ hall, text, proof, extra }) => (
              // Řádek „Z praxe“ dole, ať je u všech tří karet ve stejné výšce bez ohledu na délku textu.
              <li key={hall.slug} className="flex flex-col">
                <HallCard lang={lang} hall={hall} text={text} large sizes="(min-width: 1024px) 400px, 100vw" />
                <Link href={l(`/realizace/${proof.slug}`)} className="mt-auto self-start pt-3 text-[14px] text-dim hover:text-brand">
                  {t("Z praxe", "Z praxe")}: <span className="font-semibold text-ink">{proof.place}</span>, {areaText(proof)}, {extra}
                </Link>
              </li>
            ))}
          </ul>
          <h3 className="mt-16 text-[15px] font-semibold text-dim">{t("Další využití", "Ďalšie využitie")}</h3>
          <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3 lg:grid-cols-5">
            {others.map((h) => (
              <li key={h.slug} className="min-w-0">
                <HallCard lang={lang} hall={h} sizes="(min-width: 1024px) 230px, (min-width: 640px) 33vw, 50vw" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Zákazníci: tenký pruh pod výběrem typů hal. */}
      <section aria-labelledby="zakaznici" className="border-t border-line py-10 md:py-12">
        <div className={container}>
          <h2 id="zakaznici" className="text-[15px] font-semibold text-dim">
            {t("Haly stavíme pro firmy i instituce", "Haly staviame pre firmy aj inštitúcie")}
          </h2>
          <ul className="mt-6 grid grid-cols-4 items-center gap-x-6 gap-y-5 sm:grid-cols-8 sm:gap-x-8">
            {clients.map((c) => (
              <li key={c.name} className="flex justify-center">
                <Img src={c.logo} alt={c.name} width={200} height={133} className="h-auto w-full max-w-[110px] opacity-70" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Poutáky ze zadání */}
      <section aria-labelledby="poutaky" className="bg-brand py-20 text-white md:py-28">
        <div className={`${container} grid gap-12 lg:grid-cols-12 lg:gap-16`}>
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <h2 id="poutaky" className="font-display text-[40px] leading-[0.95] sm:text-[51px]">
                {t("Velké plány. Výjimečný prostor.", "Veľké plány. Výnimočný priestor.")}
              </h2>
              {/* Text od klienta (2. 12. 2026), stejně jako doložka v patičce. */}
              <p className="mt-6 max-w-[46ch] text-[16px] leading-relaxed text-white/75">
                {t(
                  "Společnost MontHaly s.r.o. navazuje na dlouholeté zkušenosti a tradici značky NELPET, jejíž kompletní portfolio realizací, know‑how i užívací práva k obchodní značce jsme oficiálně převzali.",
                  "Spoločnosť MontHaly s.r.o. nadväzuje na dlhoročné skúsenosti a tradíciu značky NELPET, ktorej kompletné portfólio realizácií, know‑how aj užívacie práva k obchodnej značke sme oficiálne prevzali.",
                )}
              </p>
              <Link href={l("/poptavka")} className={`${btn.primary} mt-10`}>
                {t("Poptat halu", "Dopytovať halu")}
              </Link>
            </div>
          </div>
          {/* Silná linka patří celému seznamu, ne prvnímu bodu: pořadí bodů se mění podle sezóny (CSS order). */}
          <ol className="flex flex-col border-t-[3px] border-azure lg:col-span-8">
            {banners.map((b) => (
              <li key={b.label} className={`grid gap-3 border-b border-white/20 py-9 sm:grid-cols-[140px_1fr] sm:gap-8 ${b.order}`}>
                <p className="text-[15px] font-semibold text-azure">{b.label}</p>
                <div>
                  <h3 className="font-display text-[29px] leading-[1.08] sm:text-[33px]">{b.title}</h3>
                  <p className="mt-4 max-w-[58ch] text-[16px] leading-relaxed text-white/75">{b.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Realizace */}
      <section className="py-20 md:py-28">
        <div className={container}>
          <div>
            <h2 className={h2}>{t("Haly, které už slouží.", "Haly, ktoré už slúžia.")}</h2>
            <p className="mt-5 max-w-[60ch] text-[19px] leading-snug text-ink">
              {t(
                "Prohlédněte si vybrané projekty z našeho portfolia, které zahrnuje také veškeré dosavadní realizace převzaté od společnosti NELPET s.r.o.",
                "Pozrite si vybrané projekty z nášho portfólia, ktoré zahŕňa aj všetky doterajšie realizácie prevzaté od spoločnosti NELPET s.r.o.",
              )}
            </p>
            <p className="mt-3 max-w-[60ch] text-[17px] leading-relaxed text-dim">
              {t(
                "Konkrétní místa, skutečné projekty. U každé realizace najdete rozměry, plochu a fotografie ze stavby.",
                "Konkrétne miesta, skutočné projekty. Pri každej realizácii nájdete rozmery, plochu a fotografie zo stavby.",
              )}
            </p>
          </div>

          <div className="mt-12 grid gap-x-6 gap-y-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <RealizationCard lang={lang} item={featured[0]} sizes="(min-width: 1024px) 700px, 100vw" stretch />
            </div>
            <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
              {featured.slice(1).map((r) => (
                <div key={r.slug}>
                  <RealizationCard lang={lang} item={r} sizes="(min-width: 1024px) 480px, 50vw" ratio="aspect-[4/3] lg:aspect-[16/9]" />
                </div>
              ))}
            </div>
          </div>

          <ul className="mt-16 grid gap-x-10 gap-y-6 md:grid-cols-2">
            {rest.map((r) => (
              <li key={r.slug}>
                <Link href={l(`/realizace/${r.slug}`)} className="group flex items-center gap-5">
                  <span className="relative aspect-[4/3] w-28 shrink-0 overflow-hidden rounded-md bg-mist">
                    <Img src={r.photos[0].src} alt="" fill sizes="112px" className="object-cover" />
                    <span className="pointer-events-none absolute inset-0 rounded-md ring-0 ring-inset ring-azure transition-[box-shadow] group-hover:ring-4" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-display text-[23px] leading-[1.12] text-ink transition-colors group-hover:text-brand">
                      {r.place}
                      {r.country === "SK" && <span className="ml-2 text-[14px] font-medium text-dim">SK</span>}
                    </span>
                    <span className="mt-1 block text-[15px] tabular-nums text-dim">
                      {r.kind}, {areaText(r)}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
            <li className="flex items-center">
              <Link href={l("/realizace")} className={`${link} ${tap} self-start`}>
                {t("Všechny realizace s fotografiemi", "Všetky realizácie s fotografiami")}
              </Link>
            </li>
          </ul>
        </div>
      </section>

      {/* Hodnocení zákazníků ze starého webu NELPET pod realizacemi (klient 10. 12. 2026). */}
      <Testimonials lang={lang} items={homeTestimonials.map((name) => testimonials.find((x) => x.name === name)!)} />

      {/* Postup */}
      <section className="bg-mist py-20 md:py-28">
        <div className={container}>
          <div>
            <h2 className={h2}>{t("Jak spolupráce probíhá", "Ako spolupráca prebieha")}</h2>
            <p className={lead}>
              {t(
                "Na kvalitě záleží. Od prvního návrhu až po montáž, v každé fázi víte, co bude následovat.",
                "Na kvalite záleží. Od prvého návrhu až po montáž, v každej fáze viete, čo bude nasledovať.",
              )}
            </p>
          </div>
          <ol className="steps mt-16 grid gap-10 md:grid-cols-4 md:gap-8">
            {steps.map((s, i) => (
              <li key={s.title} className="relative pt-8" style={{ "--i": i } as React.CSSProperties}>
                <span aria-hidden className="absolute inset-x-0 top-0 h-px bg-line" />
                <span aria-hidden className="step-line absolute inset-x-0 top-0 h-px origin-left bg-azure" />
                <span aria-hidden className="absolute -top-[4px] left-0 h-[9px] w-[9px] rounded-full bg-azure" />
                <h3 className="text-[19px] font-bold leading-snug text-ink">{s.short}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-dim">{s.shortText}</p>
              </li>
            ))}
          </ol>
          <Link href={l("/jak-pracujeme")} className={`${btn.ghost} mt-14`}>
            {t("Celý postup podrobně", "Celý postup podrobne")}
          </Link>
        </div>
      </section>

      {/* Vyzkoušejte rozměry haly: 3D model, rozměry jdou do poptávky. Po postupu, těsně před otázkami a výzvou k poptávce. */}
      <section className="bg-night py-20 text-white md:py-28">
        <div className={`${container} grid items-center gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]`}>
          <div>
            <h2 className="font-display text-[40px] leading-[0.95] sm:text-[51px]">{t("Vyzkoušejte rozměry haly.", "Vyskúšajte rozmery haly.")}</h2>
            <p className="mt-5 max-w-[46ch] text-[17px] leading-relaxed text-white/75">
              {t(
                "Nastavte šířku, délku a výšku. Rozměry se přenesou do poptávky a nabídku pošleme do několika dnů.",
                "Nastavte šírku, dĺžku a výšku. Rozmery sa prenesú do dopytu a ponuku pošleme do niekoľkých dní.",
              )}
            </p>
          </div>
          <Model3D lang={lang} />
        </div>
      </section>

      {/* FAQ */}
      <section id="otazky" className="scroll-mt-16 py-20 md:py-28">
        <div className={container}>
          <div className="mx-auto max-w-3xl">
            <h2 className={h2}>{t("Ještě než začneme.", "Ešte než začneme.")}</h2>
            <p className={lead}>{t("Nemusíte mít všechno vyřešené. Pro první rozhovor stačí váš záměr.", "Nemusíte mať všetko vyriešené. Na prvý rozhovor stačí váš zámer.")}</p>
            <div className="mt-10">
              <Faq items={[0, 1, 3, 5].map((i) => faq[i])} />
            </div>
            <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
              <Link href={l("/jak-pracujeme#otazky")} className={`${link} ${tap}`}>
                {t("Všechny otázky", "Všetky otázky")}
              </Link>
              <Link href={l("/kontakt")} className={`${link} ${tap}`}>
                {t("Zeptejte se nás", "Opýtajte sa nás")}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CtaBand lang={lang} />
    </>
  );
}
