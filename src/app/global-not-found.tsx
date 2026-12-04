import type { Metadata } from "next";
import { headers } from "next/headers";
import { RootShell } from "@/components/RootShell";
import type { Lang } from "@/lib/i18n";
import { NotFound } from "@/views/NotFound";

// Adresa mimo obě jazykové větve (dva kořenové layouty, proto globální 404). Na mont-haly.sk (a pod /sk na české
// doméně) má být slovensky, jazyk proto určí doména a cesta.
const skHost = process.env.NEXT_PUBLIC_SK_URL ? new URL(process.env.NEXT_PUBLIC_SK_URL).hostname.replace(/^www\./, "") : null;

async function langOf(): Promise<Lang> {
  const h = await headers();
  const host = (h.get("x-forwarded-host") ?? h.get("host") ?? "").replace(/^www\./, "").replace(/:\d+$/, "");
  return skHost && host === skHost ? "sk" : "cs";
}

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await langOf()) === "sk" ? "Stránka sa nenašla | MontHaly" : "Stránka nenalezena | MontHaly" };
}

export default async function GlobalNotFound() {
  const lang = await langOf();
  return (
    <RootShell lang={lang}>
      <NotFound lang={lang} />
    </RootShell>
  );
}
