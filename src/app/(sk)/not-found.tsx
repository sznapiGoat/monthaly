import type { Metadata } from "next";
import { NotFound } from "@/views/NotFound";

export const metadata: Metadata = { title: "Stránka sa nenašla" };

export default function Page() {
  return <NotFound lang="sk" />;
}
