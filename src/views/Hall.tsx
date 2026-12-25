import { DarkCta, NextLink } from "@/components/PageEnd";
import type { Metadata } from "next";
import { Img } from "@/components/Img";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { RealizationCard } from "@/components/Cards";
import { Faq } from "@/components/Faq";
import { Gallery } from "@/components/Gallery";
import { Testimonials } from "@/components/Testimonials";
import { getContent } from "@/lib/content";
import { halls, testimonials } from "@/lib/data";
import { hasLongWord } from "@/lib/typo";
import { alternates, localize, pick, type Lang } from "@/lib/i18n";
import { btn, container, link, tap } from "@/lib/ui";

export const hallParams = () => halls.map((h) => ({ slug: h.slug }));

export const hallMeta = (lang: Lang, slug: string): Metadata => {
  const hall = getContent(lang).getHall(slug);
  if (!hall) return {};
  return {
    title: hall.metaTitle ?? hall.heading ?? `${hall.name} ${pick(lang)("na míru", "na mieru")}`,
    description: hall.metaDescription ?? hall.lead,
    alternates: alternates(lang, `/haly/${hall.slug}`),
    openGraph: { images: [{ url: hall.photos[0].src }] },
  };
};

export function Hall({ lang, slug }: { lang: Lang; slug: string }) {
  const t = pick(lang);
  const l = (href: string) => localize(lang, href);
  const { faq, getHall, getRealization, hallSpecs, halls } = getContent(lang);
  const hall = getHall(slug);
  if (!hall) notFound();

  const idx = halls.indexOf(hall);
  const next = halls[(idx + 1) % halls.length];
  const related = hall.related.map((s) => getRealization(s)!).filter(Boolean);
  // Všechny realizace tohoto typu, od nejmenší po největší.
  const [hero, ...more] = hall.photos;
  const specs = hall.specs ?? hallSpecs;
  const isTent = hall.slug === "nuzkove-stany";

  return (
    <>
      <section className="bg-mist">
        <div className={`${container} pt-8`}>
          <Breadcrumbs lang={lang} items={[{ href: "/haly", label: t("Montované haly", "Montované haly") }, { label: hall.name }]} />
        </div>
        <div className={`${container} grid gap-10 pb-14 pt-10 md:pb-20 lg:grid-cols-12 lg:items-center lg:gap-14 lg:pt-14`}>
          <div className="lg:col-span-5">
            <h1 className={`font-display leading-[0.98] text-ink sm:text-[56px] lg:text-[60px] ${hasLongWord(hall.heading ?? hall.name) ? "text-[8.4vw]" : "text-[38px] min-[400px]:text-[45px]"}`}>{hall.heading ?? hall.name}</h1>
            <p className="mt-3 font-display text-[25px] font-medium leading-[1.23] text-ink sm:text-[29px]">{hall.tagline}</p>
            <p className="mt-6 text-[18px] leading-relaxed text-dim">{hall.lead}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href={l(`/poptavka?typ=${hall.slug}`)} className={btn.primary}>
                {isTent ? t("Poptat stany", "Dopytovať stany") : t("Poptat tuto halu", "Dopytovať túto halu")}
              </Link>
              <Link href={l("/kontakt")} className={btn.ghost}>
                {t("Chci se poradit", "Chcem sa poradiť")}
              </Link>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-clip rounded-md lg:col-span-7">
            <Img src={hero.src} alt={hero.alt} fill loading="eager" fetchPriority="high" sizes="(min-width: 1024px) 700px, 100vw" className="object-cover" />
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className={container}>
          {hall.offer ? (
            <>
              {/* Nabídka stanů po skupinách, texty od klienta (2. 12. 2026). */}
              <div className="grid gap-12 lg:grid-cols-3 lg:gap-10">
                {hall.offer.map((g) => (
                  <div key={g.title} className="border-t-[3px] border-azure pt-6">
                    <h2 className="font-display text-[29px] leading-[1.08] text-ink sm:text-[33px]">{g.title}</h2>
                    <dl className="mt-6 grid gap-5">
                      {g.items.map((i) => (
                        <div key={i.k}>
                          <dt className="text-[16px] font-semibold text-ink">{i.k}</dt>
                          <dd className="mt-1 text-[16px] leading-relaxed text-dim">{i.v}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                ))}
              </div>
              <p className="mt-12 text-[19px] text-ink">
                {t("Nevíte si rady s výběrem?", "Neviete si rady s výberom?")}{" "}
                <Link href={l("/kontakt")} className={link}>
                  {t("Ozvěte se nám.", "Ozvite sa nám.")}
                </Link>
              </p>
            </>
          ) : (
            <>
              <h2 className="max-w-2xl font-display text-[38px] leading-[0.94] text-ink sm:text-[49px]">
                {t("Řešení začíná u vašeho provozu.", "Riešenie začína pri vašej prevádzke.")}
              </h2>
              <div className="mt-12 grid gap-10 md:grid-cols-12 md:gap-12">
                <div className="border-t-[3px] border-azure pt-8 md:col-span-6">
                  <h3 className="font-display text-[33px] leading-[1.12] text-ink sm:text-[40px]">{hall.features[0].title}</h3>
                  <p className="mt-4 max-w-[46ch] text-[18px] leading-relaxed text-dim">{hall.features[0].text}</p>
                </div>
                <div className="grid gap-8 md:col-span-6">
                  {hall.features.slice(1).map((f) => (
                    <div key={f.title} className="border-t border-line pt-6">
                      <h3 className="text-[19px] font-bold text-ink">{f.title}</h3>
                      <p className="mt-2 text-[16px] leading-relaxed text-dim">{f.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          <div className="mt-16 flex flex-col gap-4 border-y border-line py-6 md:flex-row md:items-center md:gap-10">
            <p className="shrink-0 text-[14px] font-semibold text-dim">{t("Typické využití", "Typické využitie")}</p>
            <ul className="flex flex-wrap gap-x-8 gap-y-2 text-[17px] text-ink">
              {hall.uses.map((u) => (
                <li key={u}>{u}</li>
              ))}
            </ul>
          </div>
          {hall.also && (
            <p className="mt-8 max-w-[70ch] text-[17px] leading-relaxed text-dim">
              <strong className="font-semibold text-ink">{hall.also.title}</strong> {hall.also.text}{" "}
              <Link href={l(hall.also.href)} className={link}>
                {hall.also.label}
              </Link>
            </p>
          )}
        </div>
      </section>

      {/* Realizace tohoto typu hned za přínosy: důkaz u slibu. */}
      {related.length > 0 && (
        <section className="pb-20 md:pb-28">
          <div className={container}>
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <h2 className="font-display text-[38px] leading-[0.94] text-ink sm:text-[45px]">{t("Z praxe", "Z praxe")}</h2>
              </div>
              <Link href={l("/realizace")} className={`${link} ${tap} self-start`}>
                {t("Všechny realizace", "Všetky realizácie")}
              </Link>
            </div>
            <ul className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((r) => (
                <li key={r.slug}>
                  <RealizationCard lang={lang} item={r} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="pb-20 md:pb-28">
        <div className={container}>
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <h2 className="font-display text-[min(38px,8.4vw)] leading-[0.94] text-ink sm:text-[45px]">
              {hall.name} {t("v obrazech", "v obrazoch")}
            </h2>
            <p className="text-[14px] text-dim">{t("Kliknutím fotografii zvětšíte.", "Kliknutím fotografiu zväčšíte.")}</p>
          </div>
          <div className="mt-10">
            <Gallery lang={lang} photos={more} />
          </div>
          <p className="mt-4 text-[13px] text-dim">
            {t(
              "Fotografie z nabídky MontHaly. Konkrétní provedení se řídí návrhem a nabídkou.",
              "Fotografie z ponuky MontHaly. Konkrétne prevedenie sa riadi návrhom a ponukou.",
            )}
          </p>
          {/* Pod fotkami přínosy a vybavení, jako na původním webu (klient 9. 12. 2026). */}
          {hall.points && (
            <div className="mt-14">
              <dl className={`grid gap-x-10 gap-y-8 sm:grid-cols-2 ${hall.points.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
                {hall.points.map((p) => (
                  <div key={p.title} className="border-t-[3px] border-azure pt-5">
                    <dt className="text-[17px] font-bold text-ink">{p.title}</dt>
                    <dd className="mt-2 text-[15px] leading-relaxed text-dim">{p.text}</dd>
                  </div>
                ))}
              </dl>
              {hall.pointsNote && <p className="mt-8 text-[17px] font-semibold text-ink">{hall.pointsNote}</p>}
            </div>
          )}
        </div>
      </section>

      {!hall.offer && (
      <section aria-labelledby="provedeni" className="border-t border-line bg-mist py-20 md:py-24">
        <div className={`${container} grid gap-10 lg:grid-cols-12`}>
          <div className="lg:col-span-4">
            <h2 id="provedeni" className="font-display text-[38px] leading-[0.94] text-ink sm:text-[45px]">
              {t("Technické provedení", "Technické prevedenie")}
            </h2>
            <p className="mt-5 max-w-[40ch] text-[16px] leading-relaxed text-dim">
              {t("Konkrétní rozměry, opláštění a vybavení navrhneme pro vaši halu a místo stavby.", "Konkrétne rozmery, opláštenie a vybavenie navrhneme pre vašu halu a miesto stavby.")}
            </p>
            <Link href={l("/cena-montovane-haly")} className={`${link} ${tap} mt-5 inline-block`}>
              {t("Co ovlivňuje cenu haly", "Čo ovplyvňuje cenu haly")}
            </Link>
          </div>
          <dl className="grid gap-x-10 sm:grid-cols-2 lg:col-span-8">
            {specs.map((s) => (
              <div key={s.k} className="border-t border-line py-5">
                <dt className="text-[14px] font-semibold text-ink">{s.k}</dt>
                <dd className="mt-1 text-[15px] leading-relaxed text-dim">{s.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      )}

      <DarkCta
        title={hall.prompt.title}
        text={hall.prompt.text}
        href={l(`/poptavka?typ=${hall.slug}`)}
        label={isTent ? t("Poptat stany", "Dopytovať stany") : t("Poptat tuto halu", "Dopytovať túto halu")}
      />

      {isTent && <Testimonials lang={lang} items={testimonials.filter((x) => x.topic === "stany")} title={t("Co říkají zákazníci o stanech", "Čo hovoria zákazníci o stanoch")} />}

      {/* Jen u skladových hal: realizací je tam dost, takže z recenze není poznat, komu která hala patří. */}
      {hall.slug === "skladove-haly" && (
        <Testimonials lang={lang} items={["Ing. Josef Paroubek", "Petr Hronek", "Jiří Hebelka"].map((name) => testimonials.find((x) => x.name === name)!)} />
      )}

      {/* Otázky jsou o halách, u stanů je nemá smysl ukazovat. */}
      {!isTent && (
      <section className="border-t border-line py-20 md:py-28">
        <div className={`${container} grid gap-12 lg:grid-cols-12`}>
          <div className="lg:col-span-5">
            <h2 className="font-display text-[38px] leading-[0.94] text-ink sm:text-[45px]">{t("Časté otázky", "Časté otázky")}</h2>
            <p className="mt-5 max-w-[46ch] text-[17px] leading-relaxed text-dim">
              {t("Na co se zákazníci ptají, než pošlou poptávku.", "Na čo sa zákazníci pýtajú, než pošlú dopyt.")}
            </p>
            <Link href={l("/jak-pracujeme#otazky")} className={`${link} ${tap} mt-6 inline-block`}>
              {t("Všechny otázky", "Všetky otázky")}
            </Link>
          </div>
          <div className="lg:col-span-7">
            <Faq items={[0, 2, 5].map((i) => faq[i])} />
          </div>
        </div>
      </section>
      )}

      <nav aria-label={t("Další typ haly", "Ďalší typ haly")} className="border-t border-line">
        <NextLink href={l(`/haly/${next.slug}`)} label={t("Další typ haly", "Ďalší typ haly")} title={next.name} className={`${container} justify-between py-10`} />
      </nav>
    </>
  );
}
