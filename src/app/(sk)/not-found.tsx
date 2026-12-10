import { NotFound } from "@/views/NotFound";

export default function Page() {
  return (
    <>
      {/* metadata z not-found se nepoužijí, titulek proto přímo (React ho přesune do <head>). */}
      <title>Stránka sa nenašla | MontHaly</title>
      <NotFound lang="sk" />
    </>
  );
}
