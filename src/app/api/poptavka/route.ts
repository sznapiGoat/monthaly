import { getHall } from "@/lib/data";
import type { Lang } from "@/lib/i18n";
import { area, emptyQuote, validateContact, type QuoteInput } from "@/lib/quote";

const clip = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

// Jednoduchý limit proti skriptům, které by zahltily schránku a vyčerpaly kvótu Resendu: nejvýš 5 odeslání
// z jedné IP za 10 minut. Paměť jedné instance funkce (Vercel je mezi požadavky znovu používá), bez databáze.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function tooMany(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_PER_WINDOW;
}

const originHost = (origin: string | null) => {
  try {
    return origin ? new URL(origin).host : null;
  } catch {
    return null;
  }
};

const escape = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

export async function POST(request: Request) {
  // Formulář se odesílá jen z vlastního webu. Prohlížeč posílá Origin u každého POST, skript bez něj neprojde.
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  if (!host || originHost(request.headers.get("origin")) !== host) {
    return Response.json({ ok: false, error: "Neplatný požadavek." }, { status: 403 });
  }

  const ip = request.headers.get("x-real-ip") ?? request.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "?";
  if (tooMany(ip)) {
    return Response.json({ ok: false, error: "Příliš mnoho pokusů, zkuste to prosím za pár minut, nebo zavolejte." }, { status: 429 });
  }

  let body: Record<string, unknown>;
  try {
    const parsed: unknown = await request.json();
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw new Error();
    body = parsed as Record<string, unknown>;
  } catch {
    return Response.json({ ok: false, error: "Neplatný požadavek." }, { status: 400 });
  }

  const lang: Lang = body.lang === "sk" ? "sk" : "cs";
  const q: QuoteInput = {
    ...emptyQuote(lang),
    typ: clip(body.typ, 60),
    sirka: clip(body.sirka, 10),
    delka: clip(body.delka, 10),
    vyska: clip(body.vyska, 10),
    misto: clip(body.misto, 160),
    oplasteni: clip(body.oplasteni, 60),
    vybaveni: Array.isArray(body.vybaveni) ? body.vybaveni.slice(0, 10).map((v) => clip(v, 40)) : [],
    termin: clip(body.termin, 60),
    jmeno: clip(body.jmeno, 120),
    firma: clip(body.firma, 150),
    email: clip(body.email, 180),
    telefon: clip(body.telefon, 35),
    zprava: clip(body.zprava, 1500),
    realizace: clip(body.realizace, 160),
    stanRozmer: clip(body.stanRozmer, 40),
    stanPocet: clip(body.stanPocet, 6),
    stanKonstrukce: clip(body.stanKonstrukce, 60),
    popis: clip(body.popis, 1500),
    web: clip(body.web, 200),
  };

  // Robot vyplnil skryté pole. Tváříme se, že je vše v pořádku.
  if (q.web) return Response.json({ ok: true });

  // „Zavolejte mi zpět“: jen jméno a telefon, bez poptávkového formuláře.
  const callback = body.druh === "zavolat";
  const errors = validateContact(q, lang, !callback);
  if (callback && !q.telefon) errors.kontakt = lang === "sk" ? "Vyplňte telefón, aby sme vám mohli zavolať." : "Vyplňte telefon, ať vám můžeme zavolat.";
  if (Object.keys(errors).length) {
    return Response.json({ ok: false, errors }, { status: 422 });
  }

  const typLabel = getHall(q.typ)?.name ?? "Potřebuje poradit s výběrem";
  const plocha = area(q.sirka, q.delka);
  const rows: [string, string][] = callback
    ? [
        ["Požadavek", "Zavolat zpět"],
        ["Jméno", q.jmeno],
        ["Telefon", q.telefon],
        ["Odesláno ze stránky", clip(body.stranka, 120) || "neuvedeno"],
        ["Jazyk webu", lang === "sk" ? "slovenská verze" : "česká verze"],
      ]
    : [
    ["Typ haly", typLabel],
    // Druhý krok se liší podle typu: nůžkové stany, „Potřebuji poradit“, nebo hala.
    ...((q.typ === "nuzkove-stany"
      ? [
          ["Rozměr stanu", q.stanRozmer || "neuvedeno"],
          ["Počet kusů", q.stanPocet || "neuvedeno"],
          ["Konstrukce", q.stanKonstrukce || "neuvedeno"],
          ["Příslušenství", q.vybaveni.join(", ") || "neuvedeno"],
          ["Místo dodání", q.misto || "neuvedeno"],
        ]
      : q.typ === "nevim"
        ? [
            ["Záměr", q.popis || "neuvedeno"],
            ["Rozměry", [q.sirka && `šířka ${q.sirka} m`, q.delka && `délka ${q.delka} m`, q.vyska && `boční výška ${q.vyska} m`].filter(Boolean).join(", ") || "neuvedeno"],
            ["Místo stavby", q.misto || "neuvedeno"],
          ]
        : [
            ["Rozměry", [q.sirka && `šířka ${q.sirka} m`, q.delka && `délka ${q.delka} m`, q.vyska && `boční výška ${q.vyska} m`].filter(Boolean).join(", ") || "neuvedeno"],
            ["Plocha", plocha ? `${plocha} m²` : "neuvedeno"],
            ["Místo stavby", q.misto || "neuvedeno"],
            ["Opláštění", q.oplasteni],
            ["Vybavení", q.vybaveni.join(", ") || "neuvedeno"],
          ]) as [string, string][]),
    ["Termín", q.termin],
    ...(q.realizace ? ([["Inspirace realizací", q.realizace]] as [string, string][]) : []),
    ["Jméno", q.jmeno],
    ["Firma", q.firma || "neuvedeno"],
    ["E-mail", q.email || "neuvedeno"],
    ["Telefon", q.telefon || "neuvedeno"],
    ["Zpráva", q.zprava || "bez zprávy"],
    ["Jazyk webu", lang === "sk" ? "slovenská verze" : "česká verze"],
      ];

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.POPTAVKA_TO;

  // Bez nastaveného klíče a příjemce běží formulář v ukázkovém režimu a nic neodesílá. Osobní údaje do logu nepíšeme.
  if (!apiKey || !to) {
    console.info("[poptavka] ukázkový režim, e-mail se neodesílá:", callback ? "zavolat zpět" : typLabel, lang);
    return Response.json({ ok: true, demo: true });
  }

  const html = `<h2 style="font-family:sans-serif">${callback ? "Žádost o zavolání z webu" : "Nová poptávka z webu"}</h2><table style="font-family:sans-serif;border-collapse:collapse">${rows
    .map(
      ([k, v]) =>
        `<tr><td style="padding:6px 16px 6px 0;color:#4f5f6f;vertical-align:top">${escape(k)}</td><td style="padding:6px 0;white-space:pre-wrap">${escape(v)}</td></tr>`,
    )
    .join("")}</table>`;
  const text = rows.map(([k, v]) => `${k}: ${v}`).join("\n");

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.POPTAVKA_FROM ?? "MontHaly web <onboarding@resend.dev>",
      to: to.split(",").map((s) => s.trim()),
      reply_to: q.email || undefined,
      subject: `${lang === "sk" ? "[SK] " : ""}${callback ? `Zavolejte mi zpět: ${q.jmeno}, ${q.telefon}` : `Poptávka: ${typLabel}${q.misto ? `, ${q.misto}` : ""} (${q.jmeno})`}`,
      html,
      text,
    }),
  });

  if (!res.ok) {
    console.error("[poptavka] odeslání selhalo", res.status, await res.text());
    return Response.json({ ok: false, error: "Poptávku se nepodařilo odeslat." }, { status: 502 });
  }

  return Response.json({ ok: true });
}
