/** Odpověď: odstavce oddělené prázdným řádkem, `list` = odrážky za posledním odstavcem. */
type Item = { q: string; a: string; list?: string[] };

export function Faq({ items }: { items: Item[] }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: [f.a, ...(f.list ?? [])].join("\n") },
    })),
  };

  return (
    <div className="border-t border-line">
      {items.map((f) => (
        <details key={f.q} className="group border-b border-line">
          <summary className="flex cursor-pointer items-start justify-between gap-6 py-5 text-[17px] font-semibold text-ink transition-colors hover:text-brand">
            <span>{f.q}</span>
            <span
              aria-hidden
              className="relative mt-1.5 block h-3.5 w-3.5 shrink-0 before:absolute before:left-0 before:top-1/2 before:h-[2px] before:w-full before:-translate-y-1/2 before:bg-current after:absolute after:left-1/2 after:top-0 after:h-full after:w-[2px] after:-translate-x-1/2 after:bg-current after:transition-transform group-open:after:scale-y-0"
            />
          </summary>
          <div className="max-w-2xl space-y-3 pb-6 pr-10 text-[16px] leading-relaxed text-dim">
            {f.a.split("\n\n").map((p) => (
              <p key={p}>{p}</p>
            ))}
            {f.list && (
              <ul className="list-disc space-y-1 pl-5 marker:text-azure">
                {f.list.map((li) => (
                  <li key={li}>{li}</li>
                ))}
              </ul>
            )}
          </div>
        </details>
      ))}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </div>
  );
}
