import { DarkCta, NextLink } from "@/components/PageEnd";
import type { Metadata } from "next";
import { Img } from "@/components/Img";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageIntro } from "@/components/PageIntro";
import { RealizationCard } from "@/components/Cards";
import { Gallery } from "@/components/Gallery";
import { getContent } from "@/lib/content";
import { realizations } from "@/lib/data";
import { alternates, areaText, days, localize, pick, type Lang } from "@/lib/i18n";
import { container, link, tap } from "@/lib/ui";

export const realizationParams = () => realizations.map((r) => ({ slug: r.slug }));

// Popis pro Google: celé věty ze souhrnu do 155 znaků (delší Google usekne), krátké doplní rozměry, montáž a výzva.
const META_MAX = 155;
const metaText = (lang: Lang, item: NonNullable<ReturnType<ReturnType<typeof getContent>["getRealization"]>>) => {
  const t = pick(lang);
  const [first, ...rest] = item.summary.split(/(?<=\.)\s+(?=\p{Lu})/u);
  let out = first;
  const add = (s: string) => {
    if (out.length + 1 + s.length > META_MAX) return false;
    out += ` ${s}`;
    return true;
  };
  for (const s of rest) if (!add(s)) break;
  if (item.dimensions && !/\d\s×\s\d/.test(out)) add(`${t("Rozměry", "Rozmery")} ${item.dimensions}.`);
  if (item.assemblyDays && !/mont[áa]ž (za|trvala|zabrala|obou|oboch)|postav/i.test(out)) add(`${t("Montáž", "Montáž")} ${days(lang, item.assemblyDays)}.`);
  add(t("Podívejte se na fotky.", "Pozrite si fotky."));
  return out;
};

export const realizationMeta = (lang: Lang, slug: string): Metadata => {
  const item = getContent(lang).getRealization(slug);
  if (!item) return {};
  return {
    title: item.title,
    description: metaText(lang, item),
    alternates: alternates(lang, `/realizace/${item.slug}`),
    openGraph: { images: [{ url: item.photos[0].src }] },
  };
};

export function Realization({ lang, slug }: { lang: Lang; slug: string }) {
  const t = pick(lang);
  const l = (href: string) => localize(lang, href);
  const { getHall, getRealization, realizations, similarRealizations } = getContent(lang);
  const item = getRealization(slug);
  if (!item) notFound();

  const idx = realizations.indexOf(item);
  const next = realizations[(idx + 1) % realizations.length];
  const hall = getHall(item.hallType);
  const query = new URLSearchParams({ typ: item.hallType, realizace: item.title }).toString();

  const specs = [
    // „Adresa“ místo „Obec“ a bez jména zákazníka (klient 2. 12. 2026).
    { k: t("Adresa", "Adresa"), v: item.country === "SK" ? `${item.place}, ${t("Slovensko", "Slovensko")}` : item.place },
    { k: t("Využití", "Využitie"), v: item.use ?? item.kind },
    // Rozměry jsou nejdelší údaj: na úzkém mobilu přes oba sloupce, ať se „24 × 17 × 5,3 m“ nerozdělí.
    ...(item.dimensions ? [{ k: t("Rozměry", "Rozmery"), v: item.dimensions, wide: true }] : []),
    { k: t("Půdorysná plocha", "Pôdorysná plocha"), v: areaText(item) },
    ...(item.year ? [{ k: t("Rok realizace", "Rok realizácie"), v: String(item.year) }] : []),
    ...(item.assemblyDays ? [{ k: t("Montáž", "Montáž"), v: days(lang, item.assemblyDays) }] : []),
  ];

  // Sloupce podle počtu údajů, ať poslední nezůstane sám na druhém řádku.
  const cols = specs.length === 5 ? "md:grid-cols-3 lg:grid-cols-5" : specs.length === 6 || specs.length === 3 ? "md:grid-cols-3" : "md:grid-cols-4";

  return (
    <>
      <PageIntro lang={lang} crumbs={[{ href: "/realizace", label: t("Realizace", "Realizácie") }, { label: item.place }]} title={item.title}>
        <dl className={`mt-10 grid grid-cols-2 border-t border-ink ${cols}`}>
          {specs.map((s) => (
            <div key={s.k} className={`border-b border-line py-4 pr-4 ${"wide" in s ? "max-[479px]:col-span-2" : ""}`}>
              <dt className="text-[13px] text-dim">{s.k}</dt>
              <dd className="mt-1 text-[18px] font-semibold tabular-nums text-ink">{s.v}</dd>
            </div>
          ))}
        </dl>
      </PageIntro>

      <section className="pb-20 md:pb-28">
        <div className="relative aspect-[16/9] max-h-[78vh] w-full overflow-clip bg-night md:aspect-[21/9]">
          <Img src={item.photos[0].src} alt={item.photos[0].alt} fill loading="eager" fetchPriority="high" sizes="100vw" className="object-cover" />
        </div>

        <div className={`${container} mt-16 grid gap-12 lg:grid-cols-12`}>
          <div className="lg:col-span-6">
            <h2 className="font-display text-[38px] leading-[0.94] text-ink sm:text-[45px]">{t("O realizaci", "O realizácii")}</h2>
            <p className="mt-6 text-[18px] leading-relaxed text-ink">{item.summary}</p>
            <p className="mt-4 text-[15px] leading-relaxed text-dim">
              {t(
                "Uvedené rozměry vycházejí z prezentace realizace. Světlé rozměry, vybavení a rozsah nové dodávky se stanovují pro každý projekt samostatně.",
                "Uvedené rozmery vychádzajú z prezentácie realizácie. Svetlé rozmery, vybavenie a rozsah novej dodávky sa stanovujú pre každý projekt samostatne.",
              )}
            </p>
            {hall && (
              <p className="mt-6 text-[15px] text-dim">
                {t("Typ haly", "Typ haly")}:{" "}
                <Link href={l(`/haly/${hall.slug}`)} className={`${link} ${tap}`}>
                  {hall.name}
                </Link>
              </p>
            )}
          </div>
          <ul className="self-end border-t border-line lg:col-span-5 lg:col-start-8">
            {item.notes.map((n) => (
              <li key={n} className="border-b border-line py-4 text-[17px] text-ink">
                {n}
              </li>
            ))}
          </ul>
        </div>

        <div className={`${container} mt-20`}>
          <h2 className="font-display text-[38px] leading-[0.94] text-ink sm:text-[45px]">{t("Podívejte se blíž", "Pozrite sa bližšie")}</h2>
          <div className="mt-10">
            <Gallery lang={lang} photos={item.photos.slice(1)} />
          </div>
        </div>
      </section>

      <DarkCta
        title={t("Podobnou halu postavíme i vám.", "Podobnú halu postavíme aj vám.")}
        text={t(
          "Napište nám, co vás na této realizaci zaujalo. Navrhneme řešení pro vaše podmínky.",
          "Napíšte nám, čo vás na tejto realizácii zaujalo. Navrhneme riešenie pre vaše podmienky.",
        )}
        href={l(`/poptavka?${query}`)}
        label={t("Chci podobnou halu", "Chcem podobnú halu")}
      />

      <section className="py-20 md:py-24">
        <div className={container}>
          <h2 className="font-display text-[38px] leading-[0.94] text-ink sm:text-[45px]">{t("Podobné realizace", "Podobné realizácie")}</h2>
          <ul className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {similarRealizations(item).map((r) => (
              <li key={r.slug}>
                <RealizationCard lang={lang} item={r} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <nav aria-label={t("Další realizace", "Ďalšia realizácia")} className="border-y border-line">
        <div className={`${container} flex flex-col gap-6 py-10 sm:flex-row sm:items-center sm:justify-between`}>
          <Link href={l("/realizace")} className={`${link} ${tap} self-start`}>
            {t("Zpět na všechny realizace", "Späť na všetky realizácie")}
          </Link>
          <NextLink href={l(`/realizace/${next.slug}`)} label={t("Další realizace", "Ďalšia realizácia")} title={next.place} className="sm:text-right" />
        </div>
      </nav>
    </>
  );
}
