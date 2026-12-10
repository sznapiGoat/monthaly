import { notFound } from "next/navigation";

// Neznámé adresy pod /sk: bez tohohle by je chytila globální 404, která na české doméně mluví česky.
// notFound() vykreslí slovenskou (sk)/not-found.tsx ve slovenském layoutu.
export default function Page() {
  notFound();
}
