import type { MetadataRoute } from "next";
import { halls, realizations } from "@/lib/data";
import { absolute } from "@/lib/i18n";
import { siteUrl } from "@/lib/site";

// Každá stránka v obou jazycích, s odkazem na jazykovou verzi (hreflang). U hal a realizací i fotky, ať je Google najde v obrázcích.
export default function sitemap(): MetadataRoute.Sitemap {
  const pages: [string, number, { src: string }[]?][] = [
    ["/", 1],
    ["/haly", 0.8],
    ["/realizace", 0.8],
    ["/jak-pracujeme", 0.8],
    ["/cena-montovane-haly", 0.8],
    ["/kontakt", 0.8],
    ["/poptavka", 0.8],
    ...halls.map((h): [string, number, { src: string }[]] => [`/haly/${h.slug}`, 0.9, h.photos]),
    ...realizations.map((r): [string, number, { src: string }[]] => [`/realizace/${r.slug}`, 0.6, r.photos]),
  ];
  return pages.flatMap(([href, priority, photos = []]) => {
    const images = photos.map((ph) => `${siteUrl}${ph.src}`);
    const languages = { "cs-CZ": absolute("cs", href), "sk-SK": absolute("sk", href) };
    return [
      { url: absolute("cs", href), priority, images, alternates: { languages } },
      // Slovenská verze je doplněk, vyhledávačům dáváme najevo nižší prioritu.
      { url: absolute("sk", href), priority: Math.round(priority * 0.7 * 10) / 10, images, alternates: { languages } },
    ];
  });
}
