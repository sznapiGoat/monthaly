// Staré adresy nelpet.cz a nelpet.sk → odpovídající stránky nového webu.
// Platí bez ohledu na doménu (mont-haly.cz žádné takové adresy nemá). Zaberou, až hosting nebo DNS nelpet.cz
// začne posílat i cestu; dnes tam všechno končí na úvodní stránce.
// Pořadí rozhoduje: konkrétní reference, pak kategorie, nakonec zbytek.

// Číslo na konci staré adresy (…-v-kladne-63) → stránka realizace.
const references: Record<number, string> = {
  2: "atypicka-hala-praha",
  4: "skladova-hala-cerna-hora",
  7: "sportovni-hala-brno",
  12: "skladove-haly-liban",
  16: "zemedelska-hala-stary-jicin",
  17: "letecky-hangar-vyskov",
  50: "skladova-hala-vrable",
  53: "skladova-hala-dolny-kubin",
  62: "skladova-hala-brno-13x25",
  63: "skladova-hala-kladno",
  64: "jezdecka-hala-pavlovice",
  65: "skladova-hala-hurbanovo",
  67: "skladova-hala-brno-15x40",
  68: "skladova-hala-presov",
  74: "skladova-hala-maly-rohozec",
  75: "letecky-hangar-nachod",
  76: "skladova-hala-pavlov",
  83: "skladova-hala-mnichovo-hradiste",
  89: "skladova-hala-lhotka-nad-becvou",
  92: "skladova-hala-ostrava",
  93: "skladova-hala-veseli-nad-moravou",
  96: "skladova-hala-kysucke-nove-mesto",
  98: "skladova-hala-kelcany",
  102: "skladova-hala-vamberk",
  107: "skladova-hala-libeznice",
  109: "skladova-hala-opatovice",
  110: "hala-zakamenne",
  111: "party-stan-horni-dvur",
  114: "skladova-hala-litvinov",
  117: "sportovni-hala-nymburk",
};

// Reference, které na novém webu (zatím) nejsou, vedou na stránku daného typu haly.
const categories: [string, string][] = [
  ["skladove-haly", "/haly/skladove-haly"],
  ["sportovni-haly", "/haly/sportovni-haly"],
  ["zemedelske-haly", "/haly/zemedelske-haly"],
  ["letecke-hangary", "/haly/letecke-hangary"],
  ["nuzkove-stany", "/haly/nuzkove-stany"],
  ["eventove-akce", "/haly/party-stany"],
  ["atypicka-zastreseni", "/haly"],
];

const pages: [string, string][] = [
  ["/montovane-haly/skladove-haly", "/haly/skladove-haly"],
  ["/montovane-haly/sportovni-haly", "/haly/sportovni-haly"],
  ["/montovane-haly/jezdecke-haly", "/haly/jezdecke-haly"],
  ["/montovane-haly/vyrobni-haly", "/haly/vyrobni-haly"],
  ["/montovane-haly/zemedelske-haly", "/haly/zemedelske-haly"],
  ["/montovane-haly/letecke-hangary", "/haly/letecke-hangary"],
  ["/montovane-haly/eventove-haly-party-stany", "/haly/party-stany"],
  // Až vznikne stránka o povolení, změnit cíl na ni.
  ["/montovane-haly/montovane-haly-a-stavebni-povoleni", "/jak-pracujeme"],
  ["/montovane-haly/:path*", "/haly"],
  ["/montovane-haly-cenik", "/haly"],
  // Ještě starší WordPress (do roku 2019).
  ["/skladove-montovane-haly/:path*", "/haly/skladove-haly"],
  ["/sportovni-haly/:path*", "/haly/sportovni-haly"],
  ["/jizdarny/:path*", "/haly/jezdecke-haly"],
  ["/vyrobni-haly/:path*", "/haly/vyrobni-haly"],
  ["/zemedelske-haly/:path*", "/haly/zemedelske-haly"],
  ["/nuzkove-stany/:path*", "/haly/nuzkove-stany"],
  ["/party-stany-pagody/:path*", "/haly/party-stany"],
  ["/realizace/centrum-viktoria", "/realizace/sportovni-hala-brno"],
  ["/realizace/:slug(hala-brno|hala-diviacka-nova-ves|hala-lanskroun|hala-praha|hala-ratiskovice|hala-vlcnov)", "/haly/skladove-haly"],
  ["/realizace/:slug(bozi-styl|ing-group|racio|rybnikarstvi-pohorelice-2|stachema)", "/haly/nuzkove-stany"],
  ["/portfolio_category/:path*", "/realizace"],
  ["/prodej/montovane-haly/:path*", "/haly"],
  // Pronájem je na webu jen v kontaktech (dohoda s klientem).
  ["/pronajem/:path*", "/kontakt"],
  ["/o-nas", "/jak-pracujeme"],
  ["/o-webu/mimosoudni-reseni-spotrebitelskych-sporu", "/mimosoudni-reseni-spotrebitelskych-sporu"],
  ["/o-webu/:path*", "/ochrana-osobnich-udaju"],
  // Sortiment, který MontHaly nenabízí.
  ...["bazar", "prodej", "ostatni-produkty", "pergoly-a-pristresky", "pivni-sety", "odpadkove-kose"].map((x): [string, string] => [`/${x}/:path*`, "/"]),
];

export const nelpetRedirects: [string, string][] = [
  ...Object.entries(references).map(([id, slug]): [string, string] => [`/reference/:category/:slug(.*-${id})`, `/realizace/${slug}`]),
  ...categories.map(([category, destination]): [string, string] => [`/reference/${category}/:path*`, destination]),
  ["/reference/:path*", "/realizace"],
  ...pages,
];
