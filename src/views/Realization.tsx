import type { Metadata } from "next";
import { Img } from "@/components/Img";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { RealizationCard } from "@/components/Cards";
import { Gallery } from "@/components/Gallery";
import { getContent } from "@/lib/content";
import { realizations } from "@/lib/data";
import { alternates, localize, pick, type Lang } from "@/lib/i18n";
import { btn, container, link } from "@/lib/ui";

/** Délka montáže: „1 den“, „3 dny“, „5 dnů“ / „1 deň“, „3 dni“, „5 dní“. */
const days = (lang: Lang, n: number) =>
  `${n}\u00a0${pick(lang)(n === 1 ? "den" : n < 5 ? "dny" : "dnů", n === 1 ? "deň" : n < 5 ? "dni" : "dní")}`;

export const realizationParams = () => realizations.map((r) => ({ slug: r.slug }));

export const realizationMeta = (lang: Lang, slug: string): Metadata => {
  const item = getContent(lang).getRealization(slug);
  if (!item) return {};
  return {
    title: item.title,
    description: item.summary,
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
    ...(item.area ? [{ k: t("Půdorysná plocha", "Pôdorysná plocha"), v: item.area }] : []),
    ...(item.year ? [{ k: t("Rok realizace", "Rok realizácie"), v: String(item.year) }] : []),
    ...(item.assemblyDays ? [{ k: t("Montáž", "Montáž"), v: days(lang, item.assemblyDays) }] : []),
  ];

  return (
    <>
      <section className="bg-mist">
        <div className={`${container} pt-8`}>
          <Breadcrumbs lang={lang} items={[{ href: "/realizace", label: t("Realizace", "Realizácie") }, { label: item.place }]} />
        </div>
        <div className={`${container} pb-12 pt-10 md:pt-14`}>
          <h1 className="max-w-4xl font-display text-[45px] leading-[0.93] text-ink sm:text-[60px] lg:text-[71px]">{item.title}</h1>
          <dl className="mt-10 grid grid-cols-2 border-t border-ink md:grid-cols-4">
            {specs.map((s) => (
              <div key={s.k} className={`border-b border-line py-4 pr-4 ${"wide" in s ? "max-[479px]:col-span-2" : ""}`}>
                <dt className="text-[13px] text-dim">{s.k}</dt>
                <dd className="mt-1 text-[18px] font-semibold tabular-nums text-ink">{s.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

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
                <Link href={l(`/haly/${hall.slug}`)} className={link}>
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
            <Gallery lang={lang} photos={item.photos.slice(1)} layout="two" />
          </div>
        </div>
      </section>

      <section className="bg-night text-white">
        <div className={`${container} grid gap-8 py-16 md:grid-cols-12 md:items-center md:py-20`}>
          <div className="md:col-span-8">
            <h2 className="font-display text-[33px] leading-[1.12] sm:text-[40px]">{t("Podobnou halu postavíme i vám.", "Podobnú halu postavíme aj vám.")}</h2>
            <p className="mt-4 max-w-2xl text-[17px] leading-relaxed text-white/70">
              {t(
                "Napište nám, co vás na této realizaci zaujalo. Navrhneme řešení pro vaše podmínky.",
                "Napíšte nám, čo vás na tejto realizácii zaujalo. Navrhneme riešenie pre vaše podmienky.",
              )}
            </p>
          </div>
          <div className="md:col-span-4 md:text-right">
            <Link href={l(`/poptavka?${query}`)} className={btn.primary}>
              {t("Chci podobnou halu", "Chcem podobnú halu")}
            </Link>
          </div>
        </div>
      </section>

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
          <Link href={l("/realizace")} className={link}>
            {t("Zpět na všechny realizace", "Späť na všetky realizácie")}
          </Link>
          <Link href={l(`/realizace/${next.slug}`)} className="group flex items-center gap-6 sm:text-right">
            <span>
              <span className="block text-[14px] text-dim">{t("Další realizace", "Ďalšia realizácia")}</span>
              <span className="mt-1 block font-display text-[29px] leading-[1.12] text-ink transition-colors group-hover:text-brand">{next.place}</span>
            </span>
            <span aria-hidden className="h-[2px] w-20 origin-left scale-x-[0.6] bg-azure transition-transform duration-200 ease-out group-hover:scale-x-100" />
          </Link>
        </div>
      </nav>
    </>
  );
}
