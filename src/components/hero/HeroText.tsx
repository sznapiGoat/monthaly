import Link from "next/link";
import { localize, pick, type Lang } from "@/lib/i18n";
import { btn } from "@/lib/ui";

/** Texty hero, které klient schválil. `split`: menší nadpis pro rozložení s obrázkem vpravo. */
export function HeroText({ lang, split = false }: { lang: Lang; split?: boolean }) {
  const t = pick(lang);
  const l = (href: string) => localize(lang, href);

  return (
    <div className={split ? "max-w-[560px]" : "max-w-[980px] [text-shadow:0_1px_2px_rgb(22_26_45/0.35),0_2px_28px_rgb(22_26_45/0.6)]"}>
      <h1 className="hero-in font-display">
        <span
          className={
            split
              ? "block text-[44px] leading-[0.93] sm:text-[58px] lg:text-[56px] xl:text-[64px]"
              : "block text-[49px] leading-[0.93] sm:text-[67px] lg:text-[78px]"
          }
        >
          Montované haly <br className={split ? "max-[379px]:hidden" : "max-[379px]:hidden lg:hidden"} />
          <span className="whitespace-nowrap">{t("na míru.", "na mieru.")}</span>
        </span>
        <span
          className={
            split
              ? "mt-2 block text-[28px] leading-[0.99] text-white/90 sm:text-[36px] lg:text-[36px] xl:text-[40px]"
              : "mt-2 block text-[31px] leading-[0.99] text-white/90 sm:text-[42px] lg:text-[49px]"
          }
        >
          {t("Od návrhu po montáž.", "Od návrhu po montáž.")}
        </span>
      </h1>
      <p
        className={`hero-in mt-7 text-[18px] leading-relaxed text-white/85 [animation-delay:120ms] ${split ? "max-w-[460px] lg:text-[17px]" : "max-w-[540px]"}`}
      >
        {t(
          "Jakýkoli rozměr, přesně podle vašeho provozu a bez kompromisů. Vlastní projektanti a montáž, kalkulaci pošleme do několika dnů.",
          "Akýkoľvek rozmer, presne podľa vašej prevádzky a bez kompromisov. Vlastní projektanti a montáž, kalkuláciu pošleme do niekoľkých dní.",
        )}
      </p>
      <div className="hero-in mt-9 flex flex-col items-start gap-5 [animation-delay:240ms] sm:flex-row sm:items-center sm:gap-8">
        <Link href={l("/poptavka")} className={btn.primary}>
          {t("Nezávazná poptávka", "Nezáväzný dopyt")}
        </Link>
        <Link
          href={l("/realizace")}
          className="py-2 text-[15px] font-semibold text-white underline decoration-white/40 underline-offset-4 transition-colors hover:decoration-white"
        >
          {t("Prohlédnout realizace", "Pozrieť realizácie")}
        </Link>
      </div>
    </div>
  );
}

/** Obal rozložení: text vlevo, obrázek vpravo (na mobilu pod sebou). */
export function SplitLayout({ text, children }: { text: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="mx-auto grid w-full max-w-[1240px] items-center gap-10 px-5 py-14 sm:px-8 lg:min-h-[680px] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12 lg:py-16">
      {text}
      <div className="hero-in [animation-delay:200ms]">{children}</div>
    </div>
  );
}

/** Obal rozložení přes celou plochu: text vlevo přes pozadí. */
export function FullLayout({ text }: { text: React.ReactNode }) {
  return (
    <div className="mx-auto flex min-h-[calc(100dvh-72px-64px)] w-full max-w-[1240px] flex-col justify-center px-5 py-16 sm:px-8 md:min-h-[620px] lg:min-h-[680px]">
      {text}
    </div>
  );
}
