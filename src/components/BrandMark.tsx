interface BrandMarkProps {
  className?: string;
}

export function BrandMark({ className = 'w-9 h-9 text-dark-primary shrink-0' }: BrandMarkProps) {
  return (
    <svg className={className} viewBox="0 0 36 36" fill="none" aria-hidden="true">
      <rect x="1.5" y="1.5" width="33" height="33" rx="4" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M9 24L11.5 13L16 17.5L18 11L20 17.5L24.5 13L27 24H9Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path d="M10 26.5H26" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
