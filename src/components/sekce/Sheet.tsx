/** Výkresový list: tenký rám s rohovými značkami a razítkem dole. Sdílí ho varianty Výkres, 3D a Mapa. */
export function Sheet({ children, stamp }: { children: React.ReactNode; stamp: React.ReactNode }) {
  return (
    <div className="relative border border-white/20 bg-deep/40">
      {[
        "left-[-1px] top-[-1px] border-l-2 border-t-2",
        "right-[-1px] top-[-1px] border-r-2 border-t-2",
        "bottom-[-1px] left-[-1px] border-b-2 border-l-2",
        "bottom-[-1px] right-[-1px] border-b-2 border-r-2",
      ].map((c) => (
        <span key={c} aria-hidden className={`absolute z-10 h-4 w-4 border-azure ${c}`} />
      ))}
      {children}
      <div className="border-t border-white/20 text-[12px] leading-snug text-white/75">{stamp}</div>
    </div>
  );
}

/** Jedno pole razítka: popisek a hodnota. */
export function StampCell({ label, children, className = "" }: { label: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={`px-3 py-2 ${className}`}>
      <div className="text-white/60">{label}</div>
      <div className="font-semibold text-white">{children}</div>
    </div>
  );
}
