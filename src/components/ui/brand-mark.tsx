interface BrandMarkProps {
  size?: number;
  className?: string;
}

export function BrandMark({ size = 28, className = "" }: BrandMarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <rect
        x="2"
        y="2"
        width="60"
        height="60"
        rx="14"
        className="fill-surface-solid stroke-border-strong"
        strokeWidth="2.5"
      />
      <path
        d="M18 18L30 34V47H34V34L46 18H40.5L32 29.8L23.5 18H18Z"
        className="fill-fg"
      />
      <circle cx="46" cy="44" r="4.2" className="fill-accent" />
    </svg>
  );
}
