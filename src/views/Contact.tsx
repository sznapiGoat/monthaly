import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/PageIntro";
import { CallbackForm } from "@/components/CallbackForm";
import { MapaRealizaci } from "@/components/sekce/MapaRealizaci";
import { toSummary } from "@/components/sekce/types";
import { getContent } from "@/lib/content";
import { alternates, localize, pick, type Lang } from "@/lib/i18n";
import { btn, container } from "@/lib/ui";

export const contactMeta = (lang: Lang): Metadata => ({
  title: "Kontakt",
  description: pick(lang)(
    "Prodej montovaných hal na míru: Roman Chalupka, +420 727 882 623, info@mont-haly.cz. MontHaly s.r.o., Pavlovská 21, Brno.",
    "Predaj montovaných hál na mieru: Roman Chalupka, +420 727 882 623, info@mont-haly.cz. MontHaly s.r.o., Pavlovská 21, Brno.",
  ),
  alternates: alternates(lang, "/kontakt"),
});

export function Contact({ lang }: { lang: Lang }) {
  const t = pick(lang);
  const l = (href: string) => localize(lang, href);
  const { company, contacts, realizations, rental, sales } = getContent(lang);
  const team = contacts.filter((c) => c.kind === "team");

  return (
    <>
      <PageIntro
        lang={lang}
        crumbs={[{ label: "Kontakt" }]}
        title={t("Promluvme si o vaší hale.", "Porozprávajme sa o vašej hale.")}
        lead={t("Ozvěte se přímo. Pro první rozhovor nepotřebujete hotový projekt.", "Ozvite sa priamo. Na prvý rozhovor nepotrebujete hotový projekt.")}
      />

      <section className="py-20 md:py-24">
        <div className={container}>
          <div className="grid gap-10 md:grid-cols-12 md:items-end">
            <div className="md:col-span-7">
              <p className="text-[15px] font-semibold text-link">{sales.role}</p>
              <h2 className="mt-2 font-display text-[42px] leading-[1.05] text-ink sm:text-[54px]">{sales.name}</h2>
              <a href={`tel:${sales.phone}`} className="mt-6 block text-[30px] font-semibold tabular-nums text-ink hover:text-brand sm:text-[34px]">
                {sales.phoneLabel}
              </a>
              <a href={`mailto:${company.email}`} className="mt-1 block text-[18px] text-dim hover:text-brand">
                {company.email}
              </a>
            </div>
            <p className="text-[14px] leading-relaxed text-dim md:col-span-5 md:border-l md:border-line md:pl-8">
              {t("Halu potřebujete jen na čas? Pronájem:", "Halu potrebujete len na čas? Prenájom:")}{" "}
              <span className="whitespace-nowrap text-ink">{rental.name}</span>,{" "}
              <a href={`tel:${rental.phone}`} className="whitespace-nowrap tabular-nums text-ink underline decoration-ink/30 underline-offset-4 transition-colors hover:text-brand hover:decoration-brand">
                {rental.phoneLabel}
              </a>
            </p>
          </div>

          <table className="mt-20 w-full text-left text-[16px]">
            <caption className="mb-4 text-left font-display text-[29px] text-ink">{t("Projekce a kancelář", "Projekcia a kancelária")}</caption>
            <tbody className="border-t border-ink">
              {team.map((c) => (
                <tr key={c.name} className="border-b border-line">
                  <th scope="row" className="py-4 pr-4 font-semibold text-ink">
                    {c.name}
                  </th>
                  <td className="hidden py-4 pr-4 text-dim sm:table-cell">{c.role}</td>
                  <td className="py-4 text-right">
                    <a href={`tel:${c.phone}`} className="tabular-nums text-ink hover:text-brand">
                      {c.phoneLabel}
                    </a>
                    <span className="block text-[13px] text-dim sm:hidden">{c.role}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Zavolejte mi zpět pro ty, kdo nechtějí vyplňovat celou poptávku. */}
      <section className="border-t border-line py-16 md:py-20">
        <div className={`${container} grid gap-8 lg:grid-cols-12 lg:items-center`}>
          <h2 className="font-display text-[33px] leading-[1.12] text-ink sm:text-[40px] lg:col-span-4">{t("Zavoláme vám.", "Zavoláme vám.")}</h2>
          <div className="lg:col-span-8">
            <CallbackForm lang={lang} />
          </div>
        </div>
      </section>

      <section className="bg-mist">
        <div className={`${container} grid gap-12 py-20 md:py-24 lg:grid-cols-12`}>
          <div className="lg:col-span-5">
            <h2 className="font-display text-[38px] leading-[1.12] text-ink sm:text-[45px]">{company.name}</h2>
            <dl className="mt-8 grid gap-x-8 gap-y-6 text-[16px] sm:grid-cols-2">
              <div>
                <dt className="text-[13px] text-dim">{t("Sídlo", "Sídlo")}</dt>
                <dd className="mt-1 text-ink">
                  {company.street}
                  <br />
                  {company.city}, {t(company.country, "Česká republika")}
                </dd>
              </div>
              <div>
                <dt className="text-[13px] text-dim">{t("IČ / DIČ", "IČO / DIČ")}</dt>
                <dd className="mt-1 tabular-nums text-ink">
                  {company.ico} / {company.dic}
                </dd>
              </div>
              <div>
                <dt className="text-[13px] text-dim">{t("Obchodní rejstřík", "Obchodný register")}</dt>
                <dd className="mt-1 text-ink">{t(company.register, "Krajský súd v Brne, oddiel C, vložka 148626")}</dd>
              </div>
              <div>
                <dt className="text-[13px] text-dim">{t("Datová schránka", "Dátová schránka")}</dt>
                <dd className="mt-1 text-ink">{company.dataBox}</dd>
              </div>
            </dl>
            <div className="mt-14 border-t-[3px] border-azure pt-8">
              <h2 className="font-display text-[33px] leading-[1.12] text-ink">{t("Poptávka ve třech krocích.", "Dopyt v troch krokoch.")}</h2>
              <p className="mt-4 text-[17px] leading-relaxed text-dim">
                {t(
                  "Poptávka vás provede třemi kroky: využití, orientační rozměry a kontakt. Na jejím základě připravíme kalkulaci.",
                  "Dopyt vás prevedie tromi krokmi: využitie, orientačné rozmery a kontakt. Na jeho základe pripravíme kalkuláciu.",
                )}
              </p>
              <Link href={l("/poptavka")} className={`${btn.primary} mt-8`}>
                {t("Nezávazná poptávka", "Nezáväzný dopyt")}
              </Link>
            </div>
          </div>
          {/* Mapa všech realizací místo odkazu do map (klient 2. 12. 2026). Bílý kroužek je sídlo v Brně. */}
          <div className="rounded-md bg-night p-4 text-white sm:p-6 lg:col-span-7">
            <h2 className="text-[15px] font-semibold text-white/75">
              {t("Kde už naše haly stojí. Kroužek označuje sídlo v Brně.", "Kde už naše haly stoja. Krúžok označuje sídlo v Brne.")}
            </h2>
            <div className="mt-4">
              <MapaRealizaci lang={lang} realizations={realizations.map(toSummary)} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
