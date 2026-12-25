"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { localize, pagePath, pick, type Lang } from "@/lib/i18n";
import { track } from "@/lib/track";

// „Zavolejte mi zpět“ pro ty, kdo nechtějí vyplňovat celou poptávku: jméno a telefon. Bez jména obchodníka (klient 2. 12. 2026).
export function CallbackForm({ lang, tone = "light" }: { lang: Lang; tone?: "light" | "azure" }) {
  const t = pick(lang);
  const pathname = pagePath(lang, usePathname());
  const [jmeno, setJmeno] = useState("");
  const [telefon, setTelefon] = useState("");
  const [web, setWeb] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "demo" | "error">("idle");
  const [error, setError] = useState("");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (jmeno.trim().length < 2 || !telefon.trim()) {
      setError(t("Vyplňte prosím jméno a telefon.", "Vyplňte, prosím, meno a telefón."));
      return;
    }
    setError("");
    setStatus("sending");
    try {
      const res = await fetch("/api/poptavka", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ druh: "zavolat", jmeno, telefon, web, stranka: pathname, lang }),
      });
      const data = await res.json().catch(() => ({}));
      // Bez nastaveného odesílání (ukázková verze) se nic neodešle: nepředstírat, že někdo zavolá.
      setStatus(!res.ok ? "error" : data.demo ? "demo" : "done");
      // Konverze stejně jako u poptávky, rozlišená typem (GTM ji předá do GA4).
      if (res.ok && !data.demo) {
        track("generate_lead", { lead_type: "zavolat", page_path: pathname });
      }
    } catch {
      setStatus("error");
    }
  };

  const muted = tone === "azure" ? "text-night/90" : "text-dim";
  const field =
    "mt-1.5 block w-full rounded-md border bg-white px-4 py-3 text-[16px] text-ink focus:outline-none focus:ring-2 " +
    (tone === "azure" ? "border-night/20 focus:border-night focus:ring-night/30" : "border-line focus:border-brand focus:ring-azure/40");

  if (status === "demo") {
    return (
      <p role="status" className="text-[17px] font-semibold">
        {t("Toto je ukázková verze webu, číslo se nikam neodeslalo.", "Toto je ukážková verzia webu, číslo sa nikam neodoslalo.")}
      </p>
    );
  }

  if (status === "done") {
    return (
      <p role="status" className="text-[17px] font-semibold">
        {t("Děkujeme. Brzy se vám ozveme.", "Ďakujeme. Čoskoro sa vám ozveme.")}
      </p>
    );
  }

  return (
    <form onSubmit={submit} noValidate>
      <p className="text-[15px] font-semibold">
        {t("Nechcete vyplňovat formulář? Zanechte nám své telefonní číslo.", "Nechcete vypĺňať formulár? Nechajte nám svoje telefónne číslo.")}
      </p>
      <div className="mt-4 grid items-end gap-3 sm:grid-cols-[1fr_1fr_auto]">
        <label className="block text-[14px] font-semibold">
          {t("Jméno", "Meno")}
          <input value={jmeno} onChange={(e) => setJmeno(e.target.value)} autoComplete="name" className={field} />
        </label>
        <label className="block text-[14px] font-semibold">
          {t("Telefon", "Telefón")}
          <input type="tel" value={telefon} onChange={(e) => setTelefon(e.target.value)} autoComplete="tel" className={`${field} tabular-nums`} />
        </label>
        <button
          type="submit"
          disabled={status === "sending"}
          className={`whitespace-nowrap rounded-md px-5 py-3 text-[15px] font-semibold transition-[color,background-color,border-color,transform] duration-150 ease-out active:scale-[0.97] disabled:opacity-60 ${
            tone === "azure" ? "bg-night text-white hover:bg-brand" : "bg-brand text-white hover:bg-night"
          }`}
        >
          {status === "sending" ? t("Odesílám…", "Odosielam…") : t("Zavolejte mi", "Zavolajte mi")}
        </button>
      </div>
      <label className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden>
        {t("Nevyplňujte", "Nevypĺňajte")}
        <input tabIndex={-1} autoComplete="off" value={web} onChange={(e) => setWeb(e.target.value)} />
      </label>
      {(error || status === "error") && (
        <p role="alert" className="mt-2 text-[14px] font-semibold text-[#b42318]">
          {error || t("Nepodařilo se odeslat. Zavolejte nám prosím přímo.", "Nepodarilo sa odoslať. Zavolajte nám, prosím, priamo.")}
        </p>
      )}
      <p className={`mt-2 text-[13px] ${muted}`}>
        {t("Číslo použijeme jen k tomuto zavolání.", "Číslo použijeme len na toto zavolanie.")}{" "}
        <Link href={localize(lang, "/ochrana-osobnich-udaju")} className="underline underline-offset-4">
          {t("Jak pracujeme s údaji", "Ako pracujeme s údajmi")}
        </Link>
      </p>
    </form>
  );
}
