import Link from "next/link";
import { btn, container } from "@/lib/ui";

/** Tmavý pás s výzvou na konci detailu haly a realizace. */
export function DarkCta({ title, text, href, label }: { title: string; text: string; href: string; label: string }) {
  return (
    <section className="bg-night text-white">
      <div className={`${container} grid gap-8 py-16 md:grid-cols-12 md:items-center md:py-20`}>
        <div className="md:col-span-8">
          <h2 className="font-display text-[33px] leading-[1.12] sm:text-[40px]">{title}</h2>
          <p className="mt-4 max-w-2xl text-[17px] leading-relaxed text-white/70">{text}</p>
        </div>
        <div className="md:col-span-4 md:text-right">
          <Link href={href} className={btn.primary}>
            {label}
          </Link>
        </div>
      </div>
    </section>
  );
}

/** Odkaz na další halu nebo realizaci: popisek, název a azurový proužek, který se při najetí natáhne. */
export function NextLink({ href, label, title, className = "" }: { href: string; label: string; title: string; className?: string }) {
  return (
    <Link href={href} className={`group flex items-center gap-6 ${className}`}>
      <span>
        <span className="block text-[14px] text-dim">{label}</span>
        <span className="mt-1 block font-display text-[29px] leading-[1.12] text-ink transition-colors group-hover:text-brand sm:text-[33px]">{title}</span>
      </span>
      <span aria-hidden className="h-[2px] w-20 origin-left scale-x-[0.6] bg-azure transition-transform duration-200 ease-out group-hover:scale-x-100" />
    </Link>
  );
}
