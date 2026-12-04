import { notFound } from "next/navigation";

// Neznámá adresa ve slovenské větvi (na mont-haly.sk každá, díky rewrite na /sk/...). Bez téhle stránky by ji chytila
// app/global-not-found.tsx a ukázala českou 404; takhle se vykreslí (sk)/not-found.tsx ve slovenském layoutu.
export default function Page() {
  notFound();
}
