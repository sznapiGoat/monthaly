import type { Metadata } from "next";
import { Suspense } from "react";
import { PageIntro } from "@/components/PageIntro";
import { QuoteForm } from "@/components/QuoteForm";
import { getContent } from "@/lib/content";
import { testimonials } from "@/lib/data";
import { alternates, pick, type Lang } from "@/lib/i18n";
import { container } from "@/lib/ui";

export const quoteMeta = (lang: Lang): Metadata => {
  const t = pick(lang);
  return {
    title: t("Nezávazná poptávka montované haly", "Nezáväzný dopyt na montovanú halu"),
    description: t(
      "Popište svůj záměr ve třech krocích: využití, orientační rozměry a kontakt. Nabídku pošleme do několika dnů podle složitosti haly.",
      "Opíšte svoj zámer v troch krokoch: využitie, orientačné rozmery a kontakt. Ponuku pošleme do niekoľkých dní podľa zložitosti haly.",
    ),
    alternates: alternates(lang, "/poptavka"),
  };
};

export function Quote({ lang }: { lang: Lang }) {
  const t = pick(lang);
  const { halls } = getContent(lang);
  const review = testimonials.find((x) => x.name === "Jiří Hebelka")!;

  return (
    <>
      <PageIntro
        lang={lang}
        crumbs={[{ label: t("Nezávazná poptávka", "Nezáväzný dopyt") }]}
        title={t("Jakou halu máte v plánu?", "Akú halu máte v pláne?")}
        lead={t(
          "Pro první návrh stačí napsat, k čemu bude hala sloužit, jaké má mít přibližné rozměry a na jaké adrese bude umístěna (kvůli sněhové a větrové oblasti). Pokud už máte představu o opláštění, vratech, dveřích nebo termínu realizace, připište to také. S ostatním vám rádi poradíme.",
          "Na prvý návrh stačí napísať, na čo bude hala slúžiť, aké má mať približné rozmery a na akej adrese bude umiestnená (kvôli snehovej a veternej oblasti). Ak už máte predstavu o opláštení, bránach, dverách alebo termíne realizácie, pripíšte to tiež. S ostatným vám radi poradíme.",
        )}
      />
      <section className="py-14 md:py-20">
        <div className={container}>
          {/* Jen názvy hal, celý obsah webu do prohlížeče nepatří. */}
          <Suspense fallback={<div className="min-h-[600px]" />}>
            <QuoteForm lang={lang} halls={halls.map(({ slug, name }) => ({ slug, name }))} />
          </Suspense>
          <figure className="mt-16 max-w-[62ch] border-t border-line pt-6">
            <blockquote lang="cs" className="text-[17px] leading-relaxed text-ink">„{review.text}“</blockquote>
            <figcaption className="mt-3 text-[14px] text-dim">
              <span className="font-semibold text-ink">{review.name}</span>, {t("zákazník", "zákazník")}
            </figcaption>
          </figure>
        </div>
      </section>
    </>
  );
}
