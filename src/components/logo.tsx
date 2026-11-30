/** The site mark: the same yellow >_ tile as the favicon. */
export function LogoMark({ className = "size-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={className}>
      <rect width="32" height="32" rx="7" fill="var(--tape-yellow)" />
      <path
        d="M8 10.5l6 5.5-6 5.5M16.5 22H24"
        fill="none"
        stroke="#17191f"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
