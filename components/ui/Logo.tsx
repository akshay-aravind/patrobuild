/** PatroBuild mark: stacked courses (like masonry or a section drawing) with the top course in signal orange. */
export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden className={className} fill="currentColor">
      <rect x="0" y="0" width="24" height="6" fill="#E76B35" />
      <rect x="0" y="9" width="17" height="6" />
      <rect x="0" y="18" width="24" height="6" />
    </svg>
  );
}

export default function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark />
      <span className="font-display text-[1.2rem] uppercase leading-none tracking-[-0.02em]" dir="ltr">
        <span className="font-bold">Patro</span>
        <span className="font-light">Build</span>
      </span>
    </span>
  );
}
