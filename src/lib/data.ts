export type Photo = { src: string; alt: string; w: number; h: number };

const p = (file: string, alt: string, w = 1600, h = 900): Photo => ({
  src: `/foto/${file}`,
  alt,
  w,
  h,
});

// Kontakty jsou zvlášť, aby klientské komponenty nestahovaly celý obsah webu.
export { company } from "./company";

// Hlavní slovo má prodej, pronájem jen malým písmem (zadání 11/2026).
export const contacts = [
  { name: "Roman Chalupka", role: "Prodej hal", phone: "+420727882623", phoneLabel: "+420 727 882 623", kind: "sales" },
  { name: "Ing. Romana Chalupková", role: "Pronájem", phone: "+420724323672", phoneLabel: "+420 724 323 672", kind: "rental" },
  { name: "Ing. Samir Asfour", role: "Projektant", phone: "+420731506612", phoneLabel: "+420 731 506 612", kind: "team" },
  { name: "Ing. Libor Švaříček", role: "Projektant", phone: "+420722720010", phoneLabel: "+420 722 720 010", kind: "team" },
  { name: "Ing. Ilona Divišová", role: "Účetní", phone: "+420777876727", phoneLabel: "+420 777 876 727", kind: "team" },
];

// Loga ze současného webu mont-haly.cz, šedá na průhledném pozadí.
export const sales = contacts.find((c) => c.kind === "sales")!;
export const rental = contacts.find((c) => c.kind === "rental")!;

export const clients = [
  { name: "Alza.cz", logo: "/loga/alza.png" },
  { name: "ČD DPOV", logo: "/loga/cddpov.png" },
  { name: "Mondi", logo: "/loga/mondi.png" },
  { name: "Ministerstvo vnitra ČR", logo: "/loga/mv.png" },
  { name: "Dafe Plast", logo: "/loga/dafeplast.png" },
  { name: "Huhn Group", logo: "/loga/huhn.png" },
  { name: "Zahradnictví Líbeznice", logo: "/loga/libeznice.png" },
  { name: "Rybníkářství Pohořelice", logo: "/loga/pohokapr.png" },
  // Další zákazníci z referencí nelpet.cz, loga převedená do stejné šedé.
  { name: "Škoda Auto", logo: "/loga/skoda.png" },
  { name: "Erste Leasing", logo: "/loga/erste.png" },
  { name: "ING", logo: "/loga/ing.png" },
  { name: "AGC Automotive", logo: "/loga/agc.png" },
  { name: "Algeco", logo: "/loga/algeco.png" },
  { name: "SOR Libchavy", logo: "/loga/sor.png" },
  { name: "Racio", logo: "/loga/racio.png" },
  { name: "Navos", logo: "/loga/navos.png" },
];

// Rozcestník podle účelu, jak ho chce klient v zadání (11/2026).
export type HallGroup = "skladovani-vyroba" | "sport-jezdectvi" | "zemedelstvi" | "hangary-dalsi";

export const hallGroups: { id: HallGroup; label: string; text: string }[] = [
  { id: "skladovani-vyroba", label: "Skladování a výroba", text: "Sklady, logistika a výrobní provozy." },
  { id: "sport-jezdectvi", label: "Sport a jezdectví", text: "Sportoviště a kryté jízdárny." },
  { id: "zemedelstvi", label: "Zemědělství", text: "Technika, sklizeň a chov." },
  { id: "hangary-dalsi", label: "Hangáry a další", text: "Letecké hangáry a stany." },
];

export type Hall = {
  slug: string;
  name: string;
  short: string;
  group: HallGroup;
  tagline: string;
  lead: string;
  features: { title: string; text: string }[];
  uses: string[];
  prompt: { title: string; text: string };
  photos: Photo[];
  related: string[];
  /** Technické parametry; bez nich se ukáže společné provedení hal (hallSpecs). */
  specs?: { k: string; v: string }[];
  /** Nabídka po skupinách (nůžkové stany): ukáže se místo přínosů (features) a technického provedení. */
  offer?: { title: string; items: { k: string; v: string }[] }[];
};

// Technické provedení montovaných hal. Zdroj: stránky typů hal na nelpet.cz (2020-2025), před spuštěním potvrdit u klienta.
export const hallSpecs: { k: string; v: string }[] = [
  { k: "Rozměry", v: "Šířka až 60 m podle potřeby, délka bez omezení v modulech po 5 m." },
  { k: "Konstrukce", v: "Hliníkové slitiny 6005 AT6, 6061 T6 a 6082 T6, nebo žárově zinkovaná ocel S235JR a S355JR." },
  { k: "Opláštění", v: "Technická plachta PES s PVC 670 až 900 g/m² (Thermo 1 300 g/m²), trapézový plech, nebo sendvičové panely PUR/PIR." },
  { k: "Plachta", v: "Nepromokavá, propouští denní světlo, odolná UV, teplotní stálost −30 až +70 °C, nehořlavost DIN 4102 B1." },
  { k: "Výpočet", v: "Konstrukce podle EN 13782, zatížení sněhem podle EN 1991-1-3 a větrem podle EN 1991-1-4 pro místo stavby." },
  { k: "Vybavení", v: "Vrata posuvná, křídlová i sekční, dveře včetně protipožárních, okna, větrání, antikondenzační membrány, elektroinstalace a topení." },
];

export const halls: Hall[] = [
  {
    slug: "skladove-haly",
    name: "Skladové haly",
    short: "Zboží, materiál a logistika.",
    group: "skladovani-vyroba",
    tagline: "Sklad navržený podle zboží, techniky a manipulace.",
    lead: "Sklad má usnadňovat každý pracovní den. Společně navrhneme rozměry, vjezdy a opláštění podle toho, co ukládáte a jak s materiálem manipulujete.",
    features: [
      { title: "Vrata podle manipulační techniky", text: "Poloha a rozměry vrat se odvíjejí od vaší manipulační techniky a provozu." },
      { title: "Opláštění podle zboží", text: "Plachta, plech nebo zateplené opláštění podle požadavků skladovaného zboží." },
      { title: "Možnost rozšíření", text: "Při návrhu můžeme počítat s budoucím prodloužením modulové konstrukce." },
    ],
    uses: ["Skladování zboží a materiálu", "Logistika a expedice", "Kryté parkování techniky"],
    prompt: {
      title: "Co budete skladovat a jak se bude zboží pohybovat?",
      text: "Připravte si přibližnou výšku skladování, rozměry techniky a požadavky na teplotu. Pomůže i jednoduchý nákres pozemku.",
    },
    photos: [
      p("skladove-haly.webp", "Dlouhá bílá skladová hala s paletami před vjezdem"),
      p("skladove-haly-1.webp", "Skladová hala z trapézového plechu s modrými vraty"),
      p("skladove-haly-2.webp", "Šedá skladová hala s prosklenou čelní stěnou"),
    ],
    related: ["skladova-hala-lhotka-nad-becvou", "skladova-hala-steti", "skladova-hala-libeznice"],
  },
  {
    slug: "sportovni-haly",
    name: "Sportovní haly",
    short: "Trénink, zápasy a volný čas.",
    group: "sport-jezdectvi",
    tagline: "Hala postavená kolem konkrétního hřiště a jeho výšky.",
    lead: "Pro trénink, zápasy i volný čas. Sportovní halu připravíme kolem konkrétního sportu, potřebné světlé výšky a podmínek celoročního nebo sezónního provozu.",
    features: [
      { title: "Volná hrací plocha", text: "Dispozice bez vnitřních podpěr podle zvoleného konstrukčního systému." },
      { title: "Prosvětlení a větrání", text: "Řešení prosvětlení, větrání a případného otevírání bočních stěn." },
      { title: "Zázemí podle provozu", text: "Návrh vstupů, vytápění a návaznosti na stávající sportovní areál." },
    ],
    uses: ["Tenis a padel", "Volejbal a beachvolejbal", "Víceúčelová sportoviště"],
    prompt: {
      title: "Jaký sport se bude v hale hrát?",
      text: "Důležitá je velikost hřiště včetně bezpečnostních odstupů, potřebná výška a to, zda chcete halu používat i v zimě.",
    },
    photos: [
      p("sportovni-haly-1.webp", "Beachvolejbal v montované sportovní hale"),
      p("sportovni-haly-2.webp", "Bruslení na ledové ploše pod montovanou halou"),
      p("sportovni-haly.webp", "Vodní slalom v zastřešeném kanálu"),
    ],
    related: ["sportovni-hala-nymburk", "sportovni-hala-brno"],
  },
  {
    slug: "jezdecke-haly",
    name: "Jezdecké haly",
    short: "Kryté jízdárny a tréninkové areály.",
    group: "sport-jezdectvi",
    tagline: "Krytá jízdárna pro trénink za každého počasí.",
    lead: "Krytá jízdárna vytváří prostor pro pravidelný trénink. Návrh přizpůsobíme rozměrům jízdní plochy, přístupu do areálu a požadavkům na světlo a větrání.",
    features: [
      { title: "Přehledná plocha", text: "Volný prostor s konstrukcí navrženou pro konkrétní jízdárnu." },
      { title: "Přirozené světlo", text: "Světlopropustné opláštění může omezit potřebu denního svícení." },
      { title: "Otevíratelné boční stěny", text: "Možnost otevřených nebo částečně otevíratelných bočních stěn." },
    ],
    uses: ["Kryté jízdárny", "Tréninkové areály", "Zastřešení jízdních ploch"],
    prompt: {
      title: "Jak se má jízdárna propojit s vaším areálem?",
      text: "Vedle rozměrů je užitečné znát pohyb koní, umístění vstupů a představu o podkladu a údržbě jízdní plochy.",
    },
    photos: [
      p("jezdecke-haly-1.webp", "Parkurový skok v kryté jízdárně"),
      p("jezdecke-haly.webp", "Jezdecká hala s obloukovými okny v čelní stěně"),
      p("jezdecka-hala-pavlovice.webp", "Jezdecká hala v Pavlovicích u Přerova v zimě", 1600, 1200),
    ],
    related: ["jezdecka-hala-pavlovice"],
  },
  {
    slug: "letecke-hangary",
    name: "Letecké hangáry",
    short: "Letadla, ultralighty a zázemí.",
    group: "hangary-dalsi",
    tagline: "Hangár s vraty podle rozpětí křídel a výšky letadla.",
    lead: "U hangáru rozhoduje každý průjezd a každý metr. Konstrukci a vrata navrhneme podle rozpětí křídel, výšky letadla a způsobu manipulace na ploše.",
    features: [
      { title: "Vrata podle letecké techniky", text: "Typ vrat a jejich světlé rozměry podle konkrétní letecké techniky." },
      { title: "Parkování a pohyb techniky", text: "Prostor pro parkování, pohyb techniky i přístup obsluhy." },
      { title: "Vstupy a vybavení", text: "Personální vstupy, osvětlení, větrání a další prvky podle provozu." },
    ],
    uses: ["Soukromá letadla a ultralighty", "Aerokluby", "Servisní a skladovací zázemí"],
    prompt: {
      title: "Jakou techniku potřebujete umístit?",
      text: "Napište typ a rozměry letadla, počet strojů a zamýšlené využití. Důležité jsou také rozměry dostupné plochy a příjezd.",
    },
    photos: [
      p("letecke-hangary-2.webp", "Malé letadlo zaparkované v montovaném hangáru"),
      p("letecke-hangary.webp", "Hangár se zeleným opláštěním spodní části"),
      p("letecke-hangary-1.webp", "Hangár opláštěný trapézovým plechem"),
    ],
    related: ["letecky-hangar-nachod", "letecky-hangar-vyskov"],
  },
  {
    slug: "vyrobni-haly",
    name: "Výrobní haly",
    short: "Dílny, montáž a výroba.",
    group: "skladovani-vyroba",
    tagline: "Hala navržená podle výrobního toku a technologií.",
    lead: "Výrobní hala má navazovat na váš provoz. Při návrhu vycházíme z rozmístění technologií, pohybu materiálu a požadavků na pracovní prostředí.",
    features: [
      { title: "Vjezdy podle výrobního toku", text: "Rozměry, vjezdy a vstupy s ohledem na výrobní tok." },
      { title: "Opláštění podle potřeb", text: "Možnosti zateplení, prosvětlení a větrání podle charakteru výroby." },
      { title: "Koordinace s dalšími profesemi", text: "Koordinace stavební části s osvětlením, vytápěním a dalšími profesemi." },
    ],
    uses: ["Montáž a kompletace", "Výrobní provozy", "Dílny a technické zázemí"],
    prompt: {
      title: "Jak bude vypadat běžný den ve vaší výrobě?",
      text: "Uveďte typ výroby, hlavní technologie a požadavky na prostředí. Předběžná dispozice pomůže najít vhodné řešení.",
    },
    photos: [
      p("vyrobni-haly.webp", "Zateplená výrobní hala z tmavých sendvičových panelů"),
      p("vyrobni-haly-1.webp", "Výrobní hala se sekčními vraty"),
      p("vyrobni-haly-2.webp", "Dlouhá výrobní hala se vstupním portálem"),
    ],
    related: ["skladova-hala-vamberk", "skladova-hala-veselicko", "hala-zakamenne"],
  },
  {
    slug: "zemedelske-haly",
    name: "Zemědělské haly",
    short: "Technika, sklizeň a zásoby.",
    group: "zemedelstvi",
    tagline: "Zázemí pro techniku, sklizeň a uskladnění plodin.",
    lead: "Pro techniku, sklizeň i každodenní práci. Zemědělské haly připravujeme s důrazem na praktické vjezdy, větrání a návaznost na hospodářský areál.",
    features: [
      { title: "Průjezd pro techniku", text: "Rozměry vrat a výška haly podle používaných strojů." },
      { title: "Větrání podle využití", text: "Opláštění a otevřené části přizpůsobené ukládanému materiálu." },
      { title: "Kotvení a podklad", text: "Návrh konstrukce, kotvení a podkladu pro konkrétní místo." },
    ],
    uses: ["Garážování zemědělské techniky", "Skladování plodin a materiálu", "Zastřešené hospodářské prostory"],
    prompt: {
      title: "Co má hala chránit a jakou techniku používáte?",
      text: "Popište zamýšlené využití a uveďte rozměry největších strojů. U skladování plodin záleží také na způsobu větrání a manipulace.",
    },
    photos: [
      p("zemedelske-haly-2.webp", "Zemědělská hala se žlutým opláštěním a otevřenou stájí"),
      p("zemedelske-haly-1.webp", "Krmení skotu v otevřené zemědělské hale", 1600, 901),
      p("zemedelske-haly.webp", "Dlouhá zemědělská hala s otevřenými bočními stěnami"),
    ],
    related: ["zemedelska-hala-stary-jicin"],
  },
  {
    slug: "party-stany",
    name: "Párty stany",
    short: "Společenské akce i dlouhodobé využití.",
    group: "hangary-dalsi",
    tagline: "Stany pro svatby, firemní a společenské akce.",
    lead: "Profesionální zastřešení pro společenské akce i dlouhodobé využití. Velikost a vybavení sladíme s počtem hostů, programem a charakterem místa.",
    features: [
      { title: "Velikost podle akce", text: "Modulové rozměry a varianty bočních stěn." },
      { title: "Okna, podlaha a osvětlení", text: "Možnosti transparentních částí, podlahy a osvětlení." },
      { title: "Vstupy, větrání a vytápění", text: "Řešení vstupů, větrání a případného vytápění." },
    ],
    uses: ["Hotely a gastronomické provozy", "Obecní a firemní akce", "Společenské a kulturní události"],
    prompt: {
      title: "Pro jaké akce a jak často budete stan používat?",
      text: "Napište předpokládaný počet hostů, způsob uspořádání a zda řešíte pořízení nebo pronájem. Konkrétní možnosti ověří obchodní oddělení.",
    },
    photos: [
      p("party-stany.webp", "Prosklený párty stan nasvícený při večerní akci"),
      p("party-stan-horni-dvur.webp", "Párty stan s prosklenými bočnicemi u hotelu", 1600, 1200),
      p("party-stany-2.webp", "Párty stan u jezírka s fontánou", 1400, 788),
    ],
    related: ["party-stan-horni-dvur"],
  },
  {
    slug: "nuzkove-stany",
    name: "Nůžkové stany",
    short: "Rychlé zastřešení na trhy a akce.",
    group: "hangary-dalsi",
    // Texty od klienta (2. 12. 2026), podklad tentino.cz. Nahrazují starší parametry ze záznamů nelpet.cz.
    tagline: "Rychlé zastřešení pro trhy, firemní akce i sportovní zázemí.",
    lead: "Stan postavíte během chvíle bez použití nářadí a snadno jej převezete i v osobním autě. Šestiúhelníková konstrukce HEXAGON zajišťuje spolehlivou stabilitu i za méně příznivých povětrnostních podmínek.",
    features: [],
    uses: ["Prodejní a výstavní stánky", "Firemní a sportovní akce", "Trhy a festivaly"],
    prompt: {
      title: "Kolik stanů a v jakém rozměru potřebujete?",
      text: "Napište rozměr, počet stanů a jestli chcete potisk. Pošlete logo nebo grafiku a připravíme návrh.",
    },
    photos: [
      p("nuzkove-stany.webp", "Nůžkové stany Pivovaru Chmelnice s pivními sety na náměstí"),
      p("nuzkove-stany-1.webp", "Bílý nůžkový stan s potiskem Rossmann"),
      p("nuzkove-stany-2.webp", "Nůžkový stan Erste Leasing na venkovní výstavě"),
      p("nuzkove-stany-3.webp", "Nůžkový stan Mendelovy univerzity s celoplošným potiskem"),
      p("nuzkove-stany-4.webp", "Modrý nůžkový stan s potiskem Stachema na trávě"),
    ],
    related: [],
    offer: [
      {
        title: "Rozměry na výběr",
        items: [
          { k: "Standardní", v: "2 × 2 m, 2 × 3 m, 2 × 4 m, 3 × 3 m, 3 × 4,5 m, 3 × 6 m, 4 × 4 m, 4 × 6 m, 4 × 8 m, 5 × 5 m, 6 × 6 m, 3 × 9 m a 4 × 12 m." },
          { k: "Atypické", v: "3 × 3 × 3 m a 2 × 2 × 4 m." },
        ],
      },
      {
        title: "Konstrukce podle zátěže",
        items: [
          { k: "Lehká hliníková", v: "Profil 45 mm pro snadnou manipulaci a montáž i v menším počtu osob." },
          { k: "Masivní hliníková", v: "Profil 57 mm s kovovými spoji, určený pro časté používání a náročnější povětrnostní podmínky." },
        ],
      },
      {
        title: "Opláštění, potisk a příslušenství",
        items: [
          { k: "17 barev skladem", v: "Nepromokavý polyester s UV ochranou (300 g/m² nebo zesílená varianta 450 g/m²) a odolné PVC (520 g/m²)." },
          { k: "Reklamní potisk", v: "Celoplošný potisk stanové látky nebo našité či vyměnitelné bannery na suchý zip. Digitální sublimační tisk se světlostálostí 6 až 7 z 8." },
          { k: "Příslušenství", v: "Bočnice s okny a dveřmi, polobočnice, okapy, hřeby a zátěže." },
        ],
      },
    ],
  },
];

export type RealizationCategory = "skladove" | "sportovni" | "zemedelske" | "hangary" | "eventove" | "viceucelove";

export const realizationCategories: { id: RealizationCategory; label: string }[] = [
  { id: "skladove", label: "Skladové haly" },
  { id: "sportovni", label: "Sportovní a jezdecké haly" },
  { id: "zemedelske", label: "Zemědělské haly" },
  { id: "hangary", label: "Hangáry" },
  { id: "eventove", label: "Párty stany" },
  { id: "viceucelove", label: "Víceúčelové haly" },
];

export type Realization = {
  slug: string;
  place: string;
  title: string;
  kind: string;
  category: RealizationCategory;
  hallType: string;
  dimensions?: string;
  area?: string;
  /** Celková půdorysná plocha v m², pro souhrny a řazení. */
  areaM2: number;
  summary: string;
  notes: string[];
  country?: "SK";
  /** Údaje z referencí (nelpet.cz): zákazník, rok realizace, délka montáže ve dnech, účel. */
  year?: number;
  assemblyDays?: number;
  use?: string;
  /** Přibližná poloha obce [šířka, délka] pro mapu realizací. */
  coords: [number, number];
  photos: Photo[];
};

const r = (file: string, alt: string) => p(file, alt, 1600, 1200);

export const realizations: Realization[] = [
  {
    slug: "skladova-hala-steti",
    areaM2: 1125,
    place: "Štětí",
    coords: [50.453, 14.374],
    title: "Skladová hala ve Štětí",
    kind: "Skladová hala",
    category: "skladove",
    hallType: "skladove-haly",
    dimensions: "25 × 45 × 5 m",
    area: "1 125 m²",
    summary: "Velkorysá skladovací plocha o rozloze 1 125 m². Montovaná hala s půdorysem 25 × 45 m pro skladové využití.",
    notes: ["Plocha 1 125 m²", "Šířka 25 m", "Délka 45 m"],
    photos: [
      r("steti.webp", "Skladová hala ve Štětí podél železniční vlečky"),
      r("steti-1.webp", "Montáž ocelové konstrukce haly ve Štětí s jeřábem"),
      r("steti-2.webp", "Prázdný interiér skladové haly ve Štětí"),
    ],
  },
  {
    slug: "skladove-haly-mosnov",
    areaM2: 1920,
    place: "Mošnov",
    coords: [49.686, 18.120],
    title: "Dvě skladové haly v Mošnově",
    kind: "Skladové haly",
    category: "skladove",
    hallType: "skladove-haly",
    dimensions: "2× 16 × 60 × 7 m",
    area: "2 × 960 m²",
    summary: "Dvojice velkokapacitních skladových hal. Každá z hal nabízí půdorysnou plochu 960 m² a rozměry 16 × 60 × 7 m.",
    notes: ["Dvě samostatné haly", "Celková půdorysná plocha 1 920 m²", "Rozměry jedné haly 16 × 60 × 7 m"],
    photos: [
      // mosnov.webp vyřazena: na plotě visí cedule „Stavbu provádí NADIR“.
      r("mosnov-1.webp", "Dvě bílé skladové haly v Mošnově za oplocením areálu"),
      r("mosnov-2.webp", "Montáž konstrukce haly v Mošnově z plošiny"),
    ],
  },
  {
    slug: "skladova-hala-litvinov",
    areaM2: 900,
    place: "Litvínov",
    coords: [50.600, 13.611],
    title: "Skladová hala v Litvínově",
    kind: "Skladová hala",
    category: "skladove",
    hallType: "skladove-haly",
    dimensions: "20 × 45 × 5 m",
    area: "900 m²",
    summary: "Skladová hala s půdorysem 20 × 45 m. Fotografie ukazují konstrukční řešení a výslednou podobu haly v areálu.",
    notes: ["Plocha 900 m²", "Skladovací využití", "Rozměry 20 × 45 × 5 m"],
    year: 2024,
    assemblyDays: 3,
    photos: [
      r("litvinov.webp", "Bílá skladová hala v Litvínově na mokrém asfaltu"),
      r("litvinov-1.webp", "Konstrukce střechy haly v Litvínově během montáže"),
      r("litvinov-2.webp", "Boční pohled na dlouhou halu v Litvínově"),
    ],
  },
  {
    slug: "skladova-hala-opatovice",
    areaM2: 800,
    place: "Opatovice nad Labem",
    coords: [50.146, 15.790],
    title: "Skladová hala v Opatovicích",
    kind: "Skladová hala",
    category: "skladove",
    hallType: "skladove-haly",
    dimensions: "20 × 40 × 5 m",
    area: "800 m²",
    summary: "Skladové zázemí o ploše 800 m² v Opatovicích nad Labem. Ukázka montované haly o rozměrech 20 × 40 × 5 m.",
    notes: ["Plocha 800 m²", "Skladovací využití", "Rozměry 20 × 40 × 5 m"],
    photos: [
      r("opatovice.webp", "Skladová hala v Opatovicích nad Labem"),
      r("opatovice-1.webp", "Stavba konstrukce haly v Opatovicích s manipulátorem"),
      r("opatovice-2.webp", "Opláštění haly v Opatovicích z pracovní plošiny"),
    ],
  },
  {
    slug: "skladova-hala-vamberk",
    areaM2: 375,
    place: "Vamberk",
    coords: [50.118, 16.291],
    title: "Skladová hala ve Vamberku",
    kind: "Skladová hala",
    category: "skladove",
    hallType: "skladove-haly",
    dimensions: "15 × 25 × 4 m",
    area: "375 m²",
    summary: "Skladová hala o rozměrech 15 × 25 × 4 m. Fotografie zachycují podobu stavby a její začlenění do stávajícího areálu.",
    notes: ["Skladovací využití", "Plocha 375 m²", "Rozměry 15 × 25 × 4 m"],
    photos: [
      r("vamberk.webp", "Skladová hala ve Vamberku na travnaté ploše"),
      r("vamberk-1.webp", "Ocelová konstrukce haly ve Vamberku během montáže"),
      r("vamberk-2.webp", "Hala ve Vamberku vedle stávající budovy"),
    ],
  },
  {
    slug: "skladova-hala-veselicko",
    areaM2: 216,
    place: "Veselíčko",
    // Veselíčko u Lipníka nad Bečvou (okres Přerov), druhé je u Písku. Ověřit u klienta.
    coords: [49.531, 17.513],
    title: "Skladová hala ve Veselíčku",
    kind: "Skladová hala",
    category: "skladove",
    hallType: "skladove-haly",
    dimensions: "12 × 18 × 4 m",
    area: "216 m²",
    summary: "Kompaktní skladová hala o ploše 216 m². Příklad zastřešení menší skladovací plochy s přehlednou dispozicí.",
    notes: ["Skladovací využití", "Plocha 216 m²", "Výška 4 m"],
    photos: [
      r("veselicko.webp", "Šedá skladová hala ve Veselíčku se dvěma vraty"),
      r("veselicko-1.webp", "Montážníci při stavbě konstrukce ve Veselíčku"),
      r("veselicko-2.webp", "Opláštění haly ve Veselíčku z pracovní plošiny"),
    ],
  },
  {
    slug: "hala-zakamenne",
    areaM2: 288,
    place: "Zákamenné",
    coords: [49.365, 19.300],
    title: "Víceúčelová hala v Zákamenném",
    kind: "Víceúčelová hala",
    category: "viceucelove",
    hallType: "vyrobni-haly",
    dimensions: "12 × 24 × 4 m",
    area: "288 m²",
    summary: "Montovaná hala s praktickým uspořádáním a přímým přístupem z areálu. Ukázka řešení pro víceúčelové využití.",
    notes: ["Modulová konstrukce", "Rozměry 12 × 24 × 4 m", "Realizace na Slovensku"],
    country: "SK",
    year: 2024,
    assemblyDays: 2,
    photos: [
      r("zakamenne.webp", "Víceúčelová hala v Zákamenném s prosklenou čelní stěnou"),
      r("zakamenne-1.webp", "Hala v Zákamenném v areálu firmy"),
      r("zakamenne-2.webp", "Stavba konstrukce haly v Zákamenném"),
    ],
  },
  {
    slug: "skladova-hala-lhotka-nad-becvou",
    areaM2: 450,
    place: "Lhotka nad Bečvou",
    coords: [49.454, 18.001],
    title: "Skladová hala v Lhotce nad Bečvou",
    kind: "Skladová hala",
    category: "skladove",
    hallType: "skladove-haly",
    dimensions: "15 × 30 × 6 m",
    area: "450 m²",
    summary:
      "Montovaná hala 15 × 30 × 6 m spojuje stěny z trapézového plechu s úspornou PVC střechou v barevném provedení. Modulová konstrukce umožňuje halu později prodloužit bez složitých stavebních úprav.",
    notes: ["Stěny z trapézového plechu, PVC střecha", "Vrata a vysoká světlá výška", "Připraveno na prodloužení"],
    year: 2023,
    assemblyDays: 2,
    photos: [
      r("lhotka.webp", "Skladová hala s tmavým plechovým opláštěním v Lhotce nad Bečvou při západu slunce"),
      r("lhotka-1.webp", "Opláštění haly v Lhotce nad Bečvou během montáže"),
      r("lhotka-2.webp", "Ocelová konstrukce haly v Lhotce nad Bečvou"),
    ],
  },
  {
    slug: "skladova-hala-libeznice",
    areaM2: 600,
    place: "Líbeznice",
    coords: [50.191, 14.494],
    title: "Skladová hala v Líbeznicích",
    kind: "Skladová hala",
    category: "skladove",
    hallType: "skladove-haly",
    dimensions: "20 × 30 × 4 m",
    area: "600 m²",
    summary:
      "Skladová hala 20 × 30 × 4 m s potiskem plachty, který z ní dělá i reklamní plochu. Světlopropustné opláštění snižuje náklady na svícení a průmyslová sekční vrata zrychlují manipulaci.",
    notes: ["Potisk plachty s logem", "Světlopropustné opláštění", "Průmyslová sekční vrata"],
    year: 2024,
    assemblyDays: 3,
    photos: [
      r("libeznice.webp", "Bílá skladová hala s potiskem loga v Líbeznicích a paletami před vjezdem"),
      r("libeznice-1.webp", "Boční pohled na skladovou halu v Líbeznicích"),
      r("libeznice-2.webp", "Montáž konstrukce haly v Líbeznicích s jeřábem a plošinami"),
    ],
  },
  {
    slug: "sportovni-hala-brno",
    areaM2: 950,
    place: "Brno",
    coords: [49.195, 16.608],
    title: "Sportovní hala v Brně",
    kind: "Sportovní hala",
    category: "sportovni",
    hallType: "sportovni-haly",
    dimensions: "25 × 38 × 6 m",
    area: "950 m²",
    summary:
      "Zastřešené sportoviště pro beachvolejbal. Konstrukce bez středových sloupů nechává celou plochu volnou pro hru. V zimě se hala vytápí, v létě se dají sundat bočnice a vznikne vzdušný přístřešek.",
    notes: ["Hrací prostor bez středových sloupů", "Vytápění v zimě, otevřené bočnice v létě", "Plachty s potiskem partnerů"],
    year: 2015,
    assemblyDays: 4,
    photos: [
      p("brno.webp", "Hráči beachvolejbalu ve sportovní hale v Brně"),
      p("brno-1.webp", "Interiér haly v Brně s otevřenou střešní konstrukcí"),
      p("brno-2.webp", "Večerní pohled na nasvícenou sportovní halu v Brně"),
    ],
  },
  // Reference převzaté ze starého webu nelpet.cz (podklady/nelpet-reference.json). Fotky vlastní, převedené na 1600 × 1200.
  {
    slug: "atypicka-hala-praha",
    areaM2: 600,
    place: "Praha",
    coords: [50.087, 14.421],
    title: "Hala s pultovou střechou v Praze",
    kind: "Atypická hala",
    category: "skladove",
    hallType: "skladove-haly",
    dimensions: "15 × 40 × 4,5/9 m",
    area: "600 m²",
    summary: "Manipulační sklad s pultovou střechou v Praze. Hala 15 × 40 m je na jedné straně vysoká 4,5 m, na druhé 9 m.",
    notes: ["Pultová střecha, výška 4,5 až 9 m", "Manipulační sklad", "Montáž za 4 dny"],
    year: 2020,
    assemblyDays: 4,
    use: "Manipulační sklad",
    photos: [
      r("atypicka-hala-praha.webp", "Hala s pultovou střechou v Praze"),
      r("atypicka-hala-praha-1.webp", "Hala s pultovou střechou v Praze, další pohled"),
      r("atypicka-hala-praha-2.webp", "Hala s pultovou střechou v Praze, další pohled"),
      r("atypicka-hala-praha-3.webp", "Hala s pultovou střechou v Praze, další pohled"),
    ],
  },
  {
    slug: "skladova-hala-pavlov",
    areaM2: 720,
    place: "Pavlov",
    coords: [49.399, 15.244],
    title: "Skladová hala v Pavlově",
    kind: "Skladová hala",
    category: "skladove",
    hallType: "skladove-haly",
    dimensions: "18 × 40 × 4 m",
    area: "720 m²",
    summary: "Skladová hala 18 × 40 m pro logistickou firmu v Pavlově. Plocha 720 m², montáž za dva dny.",
    notes: ["Plocha 720 m²", "Logistický sklad", "Montáž za 2 dny"],
    year: 2022,
    assemblyDays: 2,
    use: "Skladování",
    photos: [
      r("skladova-hala-pavlov.webp", "Skladová hala v Pavlově"),
      r("skladova-hala-pavlov-1.webp", "Skladová hala v Pavlově, další pohled"),
      r("skladova-hala-pavlov-2.webp", "Skladová hala v Pavlově, další pohled"),
      r("skladova-hala-pavlov-3.webp", "Skladová hala v Pavlově, další pohled"),
    ],
  },
  {
    slug: "skladova-hala-mnichovo-hradiste",
    areaM2: 558,
    place: "Mnichovo Hradiště",
    coords: [50.523, 14.974],
    title: "Skladová hala v Mnichově Hradišti",
    kind: "Skladová hala",
    category: "skladove",
    hallType: "skladove-haly",
    dimensions: "18 × 31 × 4,5 m",
    area: "558 m²",
    summary: "Skladová hala 18 × 31 m u výrobního závodu v Mnichově Hradišti. Montáž zabrala dva dny.",
    notes: ["Plocha 558 m²", "Sklad u výrobního závodu", "Montáž za 2 dny"],
    year: 2022,
    assemblyDays: 2,
    use: "Skladování",
    photos: [
      r("skladova-hala-mnichovo-hradiste.webp", "Skladová hala v Mnichově Hradišti"),
      r("skladova-hala-mnichovo-hradiste-1.webp", "Skladová hala v Mnichově Hradišti, další pohled"),
      r("skladova-hala-mnichovo-hradiste-2.webp", "Skladová hala v Mnichově Hradišti, další pohled"),
    ],
  },
  {
    slug: "skladova-hala-hurbanovo",
    areaM2: 280,
    place: "Hurbanovo",
    coords: [47.876, 18.198],
    title: "Skladová hala v Hurbanovu",
    kind: "Skladová hala",
    category: "skladove",
    hallType: "skladove-haly",
    dimensions: "14 × 20 × 6 m",
    area: "280 m²",
    summary: "Skladová hala v areálu pivovaru v Hurbanovu. Rozměry 14 × 20 m a boční výška 6 m, montáž za dva dny.",
    notes: ["Boční výška 6 m", "Areál pivovaru", "Realizace na Slovensku"],
    year: 2022,
    assemblyDays: 2,
    use: "Skladování",
    country: "SK",
    photos: [
      r("skladova-hala-hurbanovo.webp", "Skladová hala v Hurbanovu"),
      r("skladova-hala-hurbanovo-1.webp", "Skladová hala v Hurbanovu, další pohled"),
      r("skladova-hala-hurbanovo-2.webp", "Skladová hala v Hurbanovu, další pohled"),
      r("skladova-hala-hurbanovo-3.webp", "Skladová hala v Hurbanovu, další pohled"),
    ],
  },
  {
    slug: "skladova-hala-vrable",
    areaM2: 576,
    place: "Vráble",
    coords: [48.244, 18.306],
    title: "Skladová hala ve Vráblích",
    kind: "Skladová hala",
    category: "skladove",
    hallType: "skladove-haly",
    dimensions: "18 × 32 × 7 m",
    area: "576 m²",
    summary: "Skladová hala na materiál pro výrobní firmu ve Vráblích. Boční výška 7 m, montáž za čtyři dny.",
    notes: ["Plocha 576 m²", "Boční výška 7 m", "Realizace na Slovensku"],
    year: 2021,
    assemblyDays: 4,
    use: "Skladování materiálu",
    country: "SK",
    photos: [
      r("skladova-hala-vrable.webp", "Skladová hala ve Vráblích"),
      r("skladova-hala-vrable-1.webp", "Skladová hala ve Vráblích, další pohled"),
      r("skladova-hala-vrable-2.webp", "Skladová hala ve Vráblích, další pohled"),
    ],
  },
  {
    slug: "skladova-hala-dolny-kubin",
    areaM2: 327,
    place: "Dolný Kubín",
    coords: [49.215, 19.295],
    title: "Skladová hala v Dolném Kubíně",
    kind: "Skladová hala",
    category: "skladove",
    hallType: "skladove-haly",
    dimensions: "21,8 × 15 × 6 m",
    area: "327 m²",
    summary: "Skladová hala na výrobky v Dolném Kubíně. Opláštění v červené barvě, montáž za dva dny.",
    notes: ["Barevné opláštění", "Boční výška 6 m", "Realizace na Slovensku"],
    year: 2021,
    assemblyDays: 2,
    use: "Skladování výrobků",
    country: "SK",
    photos: [
      r("skladova-hala-dolny-kubin.webp", "Skladová hala v Dolném Kubíně"),
      r("skladova-hala-dolny-kubin-1.webp", "Skladová hala v Dolném Kubíně, další pohled"),
      r("skladova-hala-dolny-kubin-2.webp", "Skladová hala v Dolném Kubíně, další pohled"),
    ],
  },
  {
    slug: "skladova-hala-kysucke-nove-mesto",
    areaM2: 225,
    place: "Kysucké Nové Mesto",
    coords: [49.300, 18.787],
    title: "Skladová hala v Kysuckém Novém Mestě",
    kind: "Skladová hala",
    category: "skladove",
    hallType: "skladove-haly",
    dimensions: "15 × 15 × 5,5 m",
    area: "225 m²",
    summary: "Skladová hala 15 × 15 m v Kysuckém Novém Mestě. Plechové opláštění se zeleným pruhem, postavená za jediný den.",
    notes: ["Plechové opláštění", "Montáž za 1 den", "Realizace na Slovensku"],
    year: 2023,
    assemblyDays: 1,
    use: "Skladování",
    country: "SK",
    photos: [
      r("skladova-hala-kysucke-nove-mesto.webp", "Skladová hala v Kysuckém Novém Mestě"),
      r("skladova-hala-kysucke-nove-mesto-1.webp", "Skladová hala v Kysuckém Novém Mestě, další pohled"),
      r("skladova-hala-kysucke-nove-mesto-2.webp", "Skladová hala v Kysuckém Novém Mestě, další pohled"),
    ],
  },
  {
    slug: "skladova-hala-presov",
    areaM2: 150,
    place: "Prešov",
    coords: [49.000, 21.239],
    title: "Skladová hala v Prešově",
    kind: "Skladová hala",
    category: "skladove",
    hallType: "skladove-haly",
    dimensions: "10 × 15 × 4 m",
    area: "150 m²",
    summary: "Kompaktní skladová hala 10 × 15 m v Prešově, postavená za jeden den.",
    notes: ["Plocha 150 m²", "Montáž za 1 den", "Realizace na Slovensku"],
    year: 2022,
    assemblyDays: 1,
    use: "Skladování",
    country: "SK",
    photos: [
      r("skladova-hala-presov.webp", "Skladová hala v Prešově"),
      r("skladova-hala-presov-1.webp", "Skladová hala v Prešově, další pohled"),
    ],
  },
  {
    slug: "skladova-hala-cerna-hora",
    areaM2: 312,
    place: "Černá Hora",
    coords: [49.413, 16.580],
    title: "Skladová hala v Černé Hoře",
    kind: "Skladová hala",
    category: "skladove",
    hallType: "skladove-haly",
    dimensions: "12 × 26 × 4 m",
    area: "312 m²",
    summary: "Skladová hala na plastové obaly v Černé Hoře. Montáž 12 × 26 m zabrala dva dny.",
    notes: ["Plocha 312 m²", "Sklad obalů", "Montáž za 2 dny"],
    year: 2019,
    assemblyDays: 2,
    use: "Skladování plastových obalů",
    photos: [
      r("skladova-hala-cerna-hora.webp", "Skladová hala v Černé Hoře"),
      r("skladova-hala-cerna-hora-1.webp", "Skladová hala v Černé Hoře, další pohled"),
      r("skladova-hala-cerna-hora-3.webp", "Skladová hala v Černé Hoře, další pohled"),
    ],
  },
  {
    slug: "skladova-hala-ostrava",
    areaM2: 1200,
    place: "Ostrava",
    coords: [49.835, 18.293],
    title: "Skladová hala v Ostravě",
    kind: "Skladová hala",
    category: "skladove",
    hallType: "skladove-haly",
    dimensions: "20 × 60 × 4,5 m",
    area: "1 200 m²",
    summary: "Velkoplošný sklad 20 × 60 m pro velkoobchod v Ostravě. Plocha 1 200 m², montáž za dva dny.",
    notes: ["Plocha 1 200 m²", "Délka 60 m", "Montáž za 2 dny"],
    year: 2023,
    assemblyDays: 2,
    use: "Skladování",
    photos: [
      r("skladova-hala-ostrava.webp", "Skladová hala v Ostravě"),
      r("skladova-hala-ostrava-1.webp", "Skladová hala v Ostravě, další pohled"),
      r("skladova-hala-ostrava-2.webp", "Skladová hala v Ostravě, další pohled"),
    ],
  },
  {
    slug: "skladova-hala-kelcany",
    areaM2: 875,
    place: "Kelčany",
    coords: [49.007, 17.178],
    title: "Skladová hala v Kelčanech",
    kind: "Skladová hala",
    category: "skladove",
    hallType: "skladove-haly",
    dimensions: "25 × 35 × 5 m",
    area: "875 m²",
    summary: "Skladová hala 25 × 35 m v Kelčanech. Široký prostor bez vnitřních podpěr, montáž za tři dny.",
    notes: ["Šířka 25 m", "Plocha 875 m²", "Montáž za 3 dny"],
    year: 2023,
    assemblyDays: 3,
    use: "Skladování",
    photos: [
      r("skladova-hala-kelcany.webp", "Skladová hala v Kelčanech"),
      r("skladova-hala-kelcany-1.webp", "Skladová hala v Kelčanech, další pohled"),
      r("skladova-hala-kelcany-2.webp", "Skladová hala v Kelčanech, další pohled"),
      r("skladova-hala-kelcany-3.webp", "Skladová hala v Kelčanech, další pohled"),
    ],
  },
  {
    slug: "skladova-hala-maly-rohozec",
    areaM2: 1275,
    place: "Malý Rohozec",
    coords: [50.609, 15.158],
    title: "Skladová hala v Malém Rohozci",
    kind: "Skladová hala",
    category: "skladove",
    hallType: "skladove-haly",
    dimensions: "17 × 75 × 4 m",
    area: "1 275 m²",
    summary: "Dlouhá skladová hala 17 × 75 m pro výrobce obalů. Plocha 1 275 m², montáž za čtyři dny.",
    notes: ["Délka 75 m", "Plocha 1 275 m²", "Montáž za 4 dny"],
    year: 2022,
    assemblyDays: 4,
    use: "Skladování",
    photos: [
      r("skladova-hala-maly-rohozec.webp", "Skladová hala v Malém Rohozci"),
      r("skladova-hala-maly-rohozec-1.webp", "Skladová hala v Malém Rohozci, další pohled"),
    ],
  },
  {
    slug: "skladove-haly-liban",
    areaM2: 1390,
    place: "Libáň",
    coords: [50.375, 15.216],
    title: "Dvě skladové haly v Libáni",
    kind: "Skladové haly",
    category: "skladove",
    hallType: "skladove-haly",
    dimensions: "15 × 50 a 20 × 32 m, výška 8,5 m",
    area: "1 390 m²",
    summary: "Dvě vysoké skladové haly na plastové součástky: 15 × 50 m a 20 × 32 m, obě s boční výškou 8,5 m.",
    notes: ["Dvě haly, celkem 1 390 m²", "Boční výška 8,5 m", "Sklad součástek"],
    year: 2018,
    assemblyDays: 15,
    use: "Skladování plastových součástek",
    photos: [
      r("skladove-haly-liban.webp", "Dvě skladové haly v Libáni"),
      r("skladove-haly-liban-1.webp", "Dvě skladové haly v Libáni, další pohled"),
      r("skladove-haly-liban-2.webp", "Dvě skladové haly v Libáni, další pohled"),
      r("skladove-haly-liban-3.webp", "Dvě skladové haly v Libáni, další pohled"),
    ],
  },
  {
    slug: "skladova-hala-kladno",
    areaM2: 1000,
    place: "Kladno",
    coords: [50.147, 14.103],
    title: "Skladová hala v Kladně",
    kind: "Skladová hala",
    category: "skladove",
    hallType: "skladove-haly",
    dimensions: "20 × 50 × 4,5 m",
    area: "1 000 m²",
    summary: "Skladová hala 20 × 50 m v Kladně. Plocha 1 000 m², montáž za tři dny.",
    notes: ["Plocha 1 000 m²", "Šířka 20 m", "Montáž za 3 dny"],
    year: 2021,
    assemblyDays: 3,
    use: "Skladování",
    photos: [
      r("skladova-hala-kladno.webp", "Skladová hala v Kladně"),
      r("skladova-hala-kladno-1.webp", "Skladová hala v Kladně, další pohled"),
      r("skladova-hala-kladno-2.webp", "Skladová hala v Kladně, další pohled"),
    ],
  },
  {
    slug: "skladova-hala-veseli-nad-moravou",
    areaM2: 192,
    place: "Veselí nad Moravou",
    coords: [48.954, 17.379],
    title: "Skladová hala ve Veselí nad Moravou",
    kind: "Skladová hala",
    category: "skladove",
    hallType: "skladove-haly",
    dimensions: "12 × 16 × 5 m",
    area: "192 m²",
    summary: "Montovaná skladová hala ve Veselí nad Moravou. Plechové opláštění, postavená za jeden den.",
    notes: ["Plechové opláštění", "Plocha 192 m²", "Montáž za 1 den"],
    year: 2023,
    assemblyDays: 1,
    use: "Skladování",
    photos: [
      r("skladova-hala-veseli-nad-moravou.webp", "Skladová hala ve Veselí nad Moravou"),
      r("skladova-hala-veseli-nad-moravou-1.webp", "Skladová hala ve Veselí nad Moravou, další pohled"),
      r("skladova-hala-veseli-nad-moravou-2.webp", "Skladová hala ve Veselí nad Moravou, další pohled"),
      r("skladova-hala-veseli-nad-moravou-3.webp", "Skladová hala ve Veselí nad Moravou, další pohled"),
    ],
  },
  {
    slug: "zemedelska-hala-stary-jicin",
    areaM2: 840,
    place: "Starý Jičín",
    coords: [49.577, 17.960],
    title: "Zemědělská hala ve Starém Jičíně",
    kind: "Zemědělská hala",
    category: "zemedelske",
    hallType: "zemedelske-haly",
    dimensions: "12 × 70 × 4,5 m",
    area: "840 m²",
    summary: "Dlouhá zemědělská hala 12 × 70 m pro ustájení a chov telat. Montáž zabrala tři dny.",
    notes: ["Ustájení telat", "Délka 70 m", "Montáž za 3 dny"],
    year: 2019,
    assemblyDays: 3,
    use: "Ustájení a chov telat",
    photos: [
      r("zemedelska-hala-stary-jicin.webp", "Zemědělská hala ve Starém Jičíně"),
      r("zemedelska-hala-stary-jicin-1.webp", "Zemědělská hala ve Starém Jičíně, další pohled"),
      r("zemedelska-hala-stary-jicin-2.webp", "Zemědělská hala ve Starém Jičíně, další pohled"),
      r("zemedelska-hala-stary-jicin-3.webp", "Zemědělská hala ve Starém Jičíně, další pohled"),
    ],
  },
  {
    slug: "letecky-hangar-nachod",
    areaM2: 375,
    place: "Náchod",
    coords: [50.404, 16.116],
    title: "Letecký hangár v Náchodě",
    kind: "Letecký hangár",
    category: "hangary",
    hallType: "letecke-hangary",
    dimensions: "25 × 15 × 3,75 m",
    area: "375 m²",
    summary: "Hangár 25 × 15 m na letadla na letišti ve Vysokově u Náchoda. Montáž za tři dny.",
    notes: ["Šířka 25 m pro letadla", "Letiště Vysokov", "Montáž za 3 dny"],
    year: 2022,
    assemblyDays: 3,
    use: "Sklad letadel",
    photos: [
      r("letecky-hangar-nachod.webp", "Letecký hangár v Náchodě"),
      r("letecky-hangar-nachod-1.webp", "Letecký hangár v Náchodě, další pohled"),
      r("letecky-hangar-nachod-2.webp", "Letecký hangár v Náchodě, další pohled"),
      r("letecky-hangar-nachod-3.webp", "Letecký hangár v Náchodě, další pohled"),
    ],
  },
  {
    slug: "letecky-hangar-vyskov",
    areaM2: 300,
    place: "Vyškov",
    coords: [49.278, 16.999],
    title: "Letecký hangár ve Vyškově",
    kind: "Letecký hangár",
    category: "hangary",
    hallType: "letecke-hangary",
    dimensions: "20 × 15 × 3,5 m",
    area: "300 m²",
    summary: "Hangár pro dvě letadla ve Vyškově. Zelené plechové opláštění, montáž za tři dny.",
    notes: ["Pro 2 letadla", "Plechové opláštění", "Montáž za 3 dny"],
    year: 2019,
    assemblyDays: 3,
    use: "Garáž pro 2 letadla",
    photos: [
      r("letecky-hangar-vyskov.webp", "Letecký hangár ve Vyškově"),
      r("letecky-hangar-vyskov-1.webp", "Letecký hangár ve Vyškově, další pohled"),
    ],
  },
  {
    slug: "sportovni-hala-nymburk",
    areaM2: 924,
    place: "Nymburk",
    coords: [50.185, 15.041],
    title: "Zastřešené kluziště v Nymburku",
    kind: "Sportovní hala",
    category: "sportovni",
    hallType: "sportovni-haly",
    dimensions: "22 × 42 × 3 m",
    area: "924 m²",
    summary: "Hala 22 × 42 m nad kluzištěm v Nymburku. Plocha 924 m² bez vnitřních podpěr, montáž za tři dny.",
    notes: ["Zastřešené kluziště", "Plocha 924 m²", "Montáž za 3 dny"],
    year: 2024,
    assemblyDays: 3,
    use: "Kluziště",
    photos: [
      r("sportovni-hala-nymburk.webp", "Zastřešené kluziště v Nymburku"),
      r("sportovni-hala-nymburk-1.webp", "Zastřešené kluziště v Nymburku, další pohled"),
      r("sportovni-hala-nymburk-2.webp", "Zastřešené kluziště v Nymburku, další pohled"),
      r("sportovni-hala-nymburk-3.webp", "Zastřešené kluziště v Nymburku, další pohled"),
    ],
  },
  {
    slug: "jezdecka-hala-pavlovice",
    areaM2: 1200,
    place: "Pavlovice u Přerova",
    coords: [49.470, 17.551],
    title: "Jezdecká hala v Pavlovicích u Přerova",
    kind: "Sportovní hala",
    category: "sportovni",
    hallType: "jezdecke-haly",
    dimensions: "30 × 40 × 4 m",
    area: "1 200 m²",
    summary: "Krytá jízdárna 30 × 40 m pro koně. Plocha 1 200 m² bez vnitřních podpěr, montáž za pět dnů.",
    notes: ["Krytá jízdárna", "Šířka 30 m", "Montáž za 5 dnů"],
    year: 2021,
    assemblyDays: 5,
    use: "Jízdárna pro koně",
    photos: [
      r("jezdecka-hala-pavlovice.webp", "Jezdecká hala v Pavlovicích u Přerova"),
      r("jezdecka-hala-pavlovice-1.webp", "Jezdecká hala v Pavlovicích u Přerova, další pohled"),
      r("jezdecka-hala-pavlovice-2.webp", "Jezdecká hala v Pavlovicích u Přerova, další pohled"),
    ],
  },
  {
    slug: "party-stan-horni-dvur",
    areaM2: 200,
    place: "Horní Dvůr",
    coords: [49.103, 17.732],
    title: "Párty stan v Horním Dvoře",
    kind: "Párty stan",
    category: "eventove",
    hallType: "party-stany",
    dimensions: "10 × 20 × 2,5 m",
    area: "200 m²",
    summary: "Párty stan 10 × 20 m s prosklenými bočnicemi pro hotelové akce. Postavený za jeden den.",
    notes: ["Prosklené bočnice", "Plocha 200 m²", "Montáž za 1 den"],
    year: 2024,
    assemblyDays: 1,
    use: "Eventové akce",
    photos: [
      r("party-stan-horni-dvur.webp", "Párty stan v Horním Dvoře"),
      r("party-stan-horni-dvur-1.webp", "Párty stan v Horním Dvoře, další pohled"),
      r("party-stan-horni-dvur-2.webp", "Párty stan v Horním Dvoře, další pohled"),
    ],
  },
];

export const faq = [
  {
    q: "Kolik montovaná hala stojí?",
    a: "Cena závisí na rozměrech, místě stavby, zatížení, konstrukci, opláštění a vybavení. Pro konkrétní nabídku stačí začít účelem, přibližnou velikostí a obcí, kde má hala stát.",
  },
  {
    q: "Jak dlouho trvá dodání a montáž?",
    a: "Halu na klíč stavíme v termínech již od čtyř týdnů. Přesný termín se odvíjí od typu haly, rozsahu dodávky, připravenosti podkladu a potřebné dokumentace. Délka samotné montáže se odvíjí od rozměrů, typu a konkrétního vybavení haly. Například plachtovou (PVC) halu o rozměrech 20 × 50 × 4 m, vybavenou jedněmi posuvnými vraty a vchodovými dveřmi, zvládneme postavit za 3 dny. Dobu přípravy, dodání a vlastní montáže vám rozlišíme v konkrétní nabídce.",
  },
  {
    q: "Musím znát přesné rozměry?",
    a: "Nemusíte. Napište, co má být uvnitř a jak chcete prostor používat. S volbou vhodných rozměrů a uspořádání vám pomůžeme.",
  },
  {
    q: "Co musí být připravené na pozemku?",
    a: "Záleží na podloží, způsobu kotvení a zatížení konkrétní haly. Před montáží je potřeba společně ověřit podklad, přístup techniky a připravenost místa.",
  },
  {
    q: "Zajistíte projektovou dokumentaci?",
    a: "Projektová dokumentace patří mezi nabízené služby. Potřebný rozsah a návaznost na další podklady si potvrdíme podle konkrétního záměru.",
  },
  {
    q: "Může být hala zateplená?",
    a: "Ano, podle konstrukce a využití lze zvolit odpovídající izolační řešení. Probereme požadovanou teplotu, vlhkost, větrání i plánovaný způsob vytápění.",
  },
  {
    q: "Jaká je záruka?",
    a: "U vybraných řešení nabízíme záruku až 6 let. Konkrétní délku, rozsah a podmínky pro konstrukci, opláštění a další části uvádíme v nabídce a smlouvě.",
  },
];

// Hodnocení zákazníků z webu nelpet.cz, doslovné úryvky bez názvu původní firmy ([…] = vynechaný text).
// Citace zůstávají česky i na slovenské verzi, jsou to slova zákazníků. `slug` = související realizace.
export const testimonials: { text: string; name: string; company: string; slug?: string; topic: "haly" | "stany" }[] = [
  {
    text: "Byli jsme příjemně překvapeni, jak kvalitou materiálů, ze kterých je hala vyrobena, tak i profesionálním přístupem pracovníků při montáži haly. A nemohu pominout ani rychlost montáže této haly, která byla postavena za dva dny.",
    name: "Martin Mičánek",
    company: "oblastní ředitel, OMA CZ, a.s.",
    slug: "skladova-hala-cerna-hora",
    topic: "haly",
  },
  {
    text: "Rychlost vyrobení dílů ke stavbě haly překonala ostatní firmy o třetinu času. […] Oceňuji vstřícnost, komunikaci, rychlost, pečlivost a ochotu v době celého projektu.",
    name: "Petr Hronek",
    company: "AGC Automotive Czech a.s.",
    topic: "haly",
  },
  {
    text: "Neočekávaná výpověď z pronajatých skladových prostorů byla pro nás v srpnu 2019 doslova likvidační. […] Byli jsme mile překvapeni rychlým jednáním, následným zpracováním nabídky.",
    name: "Ing. Josef Paroubek",
    company: "TEPOSTOP, s.r.o.",
    topic: "haly",
  },
  {
    text: "Konstruktivní jednání […], kvalitní konstrukce, profesionální a rychlé provedení stavby hangáru pro dvě letadla.",
    name: "Roman Šindelář",
    company: "Swissgreen a.s.",
    slug: "letecky-hangar-vyskov",
    topic: "haly",
  },
  {
    text: "Spolehlivost a férovost je zde na prvním místě. Veškeré komplikace a problémy, které provází téměř každou stavbu, byly řešeny ihned, bez odkladů.",
    name: "Jiří Hebelka",
    company: "zákazník",
    topic: "haly",
  },
  {
    text: "Potvrzujeme, že veškeré práce byly provedeny ve skvělé kvalitě a na vysoké profesionální úrovni, což oceňujeme zejména k náročným pracovním podmínkám způsobených pandemií COVID-19.",
    name: "Ing. Aleš Novák",
    company: "ALFATEC GROUP a.s.",
    topic: "haly",
  },
  {
    text: "Na stanech oceňujeme zejména výbornou kvalitu zpracování, jednoduchost při převozu a nakonec i jednoduchost při stavbě samotné. Na postavení malého stanu vystačí jedna osoba, na větší stačí dvě.",
    name: "David Gabriel",
    company: "Erste Leasing a.s.",
    topic: "stany",
  },
  {
    text: "Rychle rozložitelné, pevné a stabilní, s kvalitním potiskem plachtoviny. Vedle ceny oceňujeme též vstřícné jednání pana Chalupky, který nám ochotně zodpověděl naše dotazy a pomohl s výběrem vhodných parametrů stanu před samotnou výrobou.",
    name: "Martin Zamazal",
    company: "Arcidiecézní charita Olomouc",
    topic: "stany",
  },
];

export const steps = [
  {
    title: "Nejdřív vaše potřeby",
    short: "Pochopíme zadání.",
    text: "Vaše zadání si projdeme společně. Zajímá nás využití, pohyb lidí a techniky, místo stavby i plánovaný rozvoj. Pokud přesné rozměry zatím neznáte, pomůžeme je určit.",
    shortText: "Využití, místo, rozměry a představa o provozu. Začínáme otázkami, které ovlivní celý návrh.",
    note: "Co pomůže: obec, orientační rozměry, fotografie nebo nákres místa.",
  },
  {
    title: "Návrh a nabídka",
    short: "Připravíme řešení.",
    text: "Probereme vhodnou konstrukci, opláštění, vstupy a potřebné vybavení. Nabídka vymezí rozsah dodávky, cenu a předpoklady termínu.",
    shortText: "Sladíme konstrukci, opláštění i vybavení. V nabídce vymezíme rozsah dodávky a cenu.",
    note: "Co budete mít: konkrétní návrh a jasně popsaný rozsah.",
  },
  {
    title: "Příprava a montáž",
    short: "Příprava a montáž.",
    text: "Podle dohody připravíme potřebnou dokumentaci a sladíme návaznosti. Před zahájením montáže ověříme připravenost staveniště, přístup techniky a podklad.",
    shortText: "Dokumentace, připravené staveniště a samotná hala. Vše podle dohodnutého rozsahu.",
    note: "Co si potvrdíme: dokumentaci, přípravu místa a harmonogram.",
  },
  {
    title: "Předání a další péče",
    short: "Předání prostoru.",
    text: "Při předání projdeme hotové řešení a podmínky používání. Záruční podmínky, doporučená údržba i případný servis se vztahují ke konkrétní dodávce.",
    shortText: "Spolu s halou dostanete potřebné informace pro její provoz a údržbu.",
    note: "Co následuje: užívání haly a kontakt pro další potřeby.",
  },
];

export const getHall = (slug: string) => halls.find((h) => h.slug === slug);
export const getRealization = (slug: string) => realizations.find((x) => x.slug === slug);
export const hallTypeOptions = halls.map((h) => ({ value: h.slug, label: h.name }));

/** Podobné realizace: nejdřív stejná kategorie, pak nejbližší plochou. */
export const similarRealizations = (item: Realization, count = 3) =>
  realizations
    .filter((r) => r !== item)
    .sort((a, b) => Number(b.category === item.category) - Number(a.category === item.category) || Math.abs(a.areaM2 - item.areaM2) - Math.abs(b.areaM2 - item.areaM2))
    .slice(0, count);
