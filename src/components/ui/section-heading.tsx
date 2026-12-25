interface SectionHeadingProps {
  index: string;
  label: string;
  title: string;
  meta?: string;
  headingId?: string;
}

export function SectionHeading({
  index,
  label,
  title,
  meta,
  headingId,
}: SectionHeadingProps) {
  return (
    <div className="mb-10 flex flex-col gap-3 border-b border-border/80 pb-5 sm:flex-row sm:items-end sm:justify-between">
      <div className="min-w-0 space-y-2">
        <p className="font-mono text-xs font-medium tracking-wider text-accent uppercase">
          <span className="text-fg-muted">{index}</span>
          <span className="mx-2 text-border-strong">{"//"}</span>
          <span>{label}</span>
        </p>
        <h2
          id={headingId}
          className="font-display text-2xl font-semibold tracking-tight text-fg sm:text-3xl"
        >
          {title}
        </h2>
      </div>
      {meta ? (
        <p className="shrink-0 font-mono text-xs text-fg-muted">{meta}</p>
      ) : null}
    </div>
  );
}
