/** Odpověď: odstavce oddělené prázdným řádkem, `sections` = oddíly s tučným mezititulkem a odstavci, `list` = odrážky za posledním odstavcem
 *  (`b` tučně na začátku), `after` = odstavec za odrážkami. */
type Item = { q: string; a?: string; sections?: { h: string; p: string[] }[]; list?: { b?: string; t: string }[]; after?: string };

export function Faq({ items }: { items: Item[] }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: [f.a, ...(f.sections ?? []).flatMap((s) => [s.h, ...s.p]), ...(f.list ?? []).map((li) => [li.b, li.t].filter(Boolean).join(" ")), f.after].filter(Boolean).join("\n") },
    })),
  };

  return (
    <div className="border-t border-line">
      {items.map((f) => (
        <details key={f.q} className="faq group border-b border-line">
          <summary className="flex cursor-pointer items-start justify-between gap-6 py-5 text-[17px] font-semibold text-ink transition-colors hover:text-brand">
            <span>{f.q}</span>
            <span
              aria-hidden
              className="relative mt-1.5 block h-3.5 w-3.5 shrink-0 before:absolute before:left-0 before:top-1/2 before:h-[2px] before:w-full before:-translate-y-1/2 before:bg-current after:absolute after:left-1/2 after:top-0 after:h-full after:w-[2px] after:-translate-x-1/2 after:bg-current after:transition-transform after:duration-200 group-open:after:scale-y-0"
            />
          </summary>
          <div className="max-w-2xl space-y-3 pb-6 pr-10 text-[16px] leading-relaxed text-dim">
            {f.a?.split("\n\n").map((p) => (
              <p key={p}>{p}</p>
            ))}
            {f.sections?.map((s) => (
              <div key={s.h} className="space-y-3 pt-2 first:pt-0">
                <p className="font-semibold text-ink">{s.h}</p>
                {s.p.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>
            ))}
            {f.list && (
              <ul className="list-disc space-y-2 pl-5 marker:text-azure">
                {f.list.map((li) => (
                  <li key={li.t}>
                    {li.b && <strong className="font-semibold text-ink">{li.b} </strong>}
                    {li.t}
                  </li>
                ))}
              </ul>
            )}
            {f.after && <p>{f.after}</p>}
          </div>
        </details>
      ))}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </div>
  );
}
