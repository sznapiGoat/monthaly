import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import { ClickTracking } from "@/components/ClickTracking";
import { CookieConsent } from "@/components/CookieConsent";
import { Footer } from "@/components/Footer";
import { MobileCta } from "@/components/MobileCta";
import { seasonScript } from "@/lib/season";
import { Header } from "@/components/Header";
import { company } from "@/lib/company";
import { getContent } from "@/lib/content";
import { absolute, alternates, pick, type Lang } from "@/lib/i18n";
import { siteUrl } from "@/lib/site";
import "@/app/globals.css";

// Jedno bezpatkové písmo na nadpisy i text podle návrhu klienta (9. 12. 2026). Logomanuál předepisuje Helvetica Neue,
// Archivo je volně dostupný grotesk podobného ražení s osou šířky (nadpisy v rozšířeném řezu, text v běžném).
const archivo = Archivo({
  subsets: ["latin", "latin-ext"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

export const rootMetadata = (lang: Lang): Metadata => {
  const t = pick(lang);
  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: t("Montované haly pro sklady, sport a jízdárny | MontHaly", "Montované haly pre sklady, šport a jazdiarne | MontHaly"),
      template: "%s | MontHaly",
    },
    description: t(
      "Montované haly na míru pro sklady, sportoviště a jízdárny, ale i výrobu a zemědělství. Navrhneme halu pro vaše místo, spočítáme statiku a pošleme nezávaznou nabídku. Prohlédněte si skutečné realizace.",
      "Montované haly na mieru pre sklady, športoviská a jazdiarne, ale aj výrobu a poľnohospodárstvo. Navrhneme halu pre vaše miesto, vypočítame statiku a pošleme nezáväznú ponuku. Pozrite si skutočné realizácie.",
    ),
    alternates: alternates(lang, "/"),
    applicationName: "MontHaly",
    appleWebApp: { title: "MontHaly" },
    openGraph: {
      type: "website",
      locale: t("cs_CZ", "sk_SK"),
      siteName: "MontHaly",
      images: [{ url: "/foto/hero/steti.webp", width: 1600, height: 1200 }],
    },
    // Ukázková verze se nesmí dostat do vyhledávačů vedle ostrého webu.
    robots: process.env.SITE_LIVE === "1" ? { index: true, follow: true } : { index: false, follow: false },
  };
};

export const viewport: Viewport = {
  themeColor: "#2b3254",
};

const jsonLd = (lang: Lang) => ({
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: company.name,
  url: absolute(lang, "/"),
  telephone: company.phoneIntl,
  email: company.email,
  image: `${siteUrl}/foto/hero/steti.webp`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Brno",
    addressCountry: "CZ",
  },
  vatID: company.dic,
  areaServed: ["CZ", "SK"],
});

export function RootShell({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return (
    <html lang={lang} className={archivo.variable} suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: seasonScript }} />
        <a
          href="#obsah"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-white focus:px-4 focus:py-2"
        >
          {pick(lang)("Přejít k obsahu", "Prejsť na obsah")}
        </a>
        {/* Do hlavičky jen názvy hal pro rozbalovací menu, celý obsah webu do prohlížeče nepatří. */}
        <Header lang={lang} halls={getContent(lang).halls.map(({ slug, name }) => ({ slug, name }))} />
        <main id="obsah">{children}</main>
        <Footer lang={lang} />
        <MobileCta lang={lang} />
        <CookieConsent lang={lang} />
        <ClickTracking />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(lang)) }} />
      </body>
    </html>
  );
}
