"use client";

import {
  EXPERIENCE_ITEMS,
  NAV_ITEMS,
  type ExperienceItem,
} from "@/data/portfolio";
import { useUiMode } from "@/components/providers/ui-mode-provider";
import { GlassPanel } from "@/components/ui/glass-panel";
import { SectionHeading } from "@/components/ui/section-heading";

const TYPE_STYLES: Record<
  ExperienceItem["type"],
  {
    badge: string;
    dot: string;
  }
> = {
  Experience: {
    badge: "border-accent/40 bg-accent-soft text-accent",
    dot: "bg-accent",
  },
  Community: {
    badge: "border-warn/40 bg-warn-soft text-warn",
    dot: "bg-warn",
  },
  Education: {
    badge: "border-border-strong bg-bg-elevated text-fg",
    dot: "bg-fg-muted",
  },
};

export function ExperienceSection() {
  const { viewMode, copy } = useUiMode();
  const nav = NAV_ITEMS.find((item) => item.id === "experience")!;

  return (
    <section
      id={nav.id}
      aria-labelledby="experience-heading"
      className="scroll-mt-28 xl:scroll-mt-20 border-b border-border/70 bg-bg-elevated/25 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 md:px-8">
        <SectionHeading
          index={nav.index}
          label={copy.nav.experience}
          title={copy.experienceTitle}
          meta={
            viewMode === "engineer"
              ? `${EXPERIENCE_ITEMS.length} entries`
              : undefined
          }
          headingId="experience-heading"
        />

        <ol className="relative space-y-6 border-l border-border pl-6 sm:pl-8">
          {EXPERIENCE_ITEMS.map((item) => {
            const styles = TYPE_STYLES[item.type];
            return (
              <li key={item.id} className="relative min-w-0">
                <span
                  aria-hidden="true"
                  className={`absolute top-6 -left-[29px] h-2.5 w-2.5 rounded-full ring-4 ring-bg sm:-left-[37px] ${styles.dot}`}
                />

                <GlassPanel className="min-w-0 p-5 sm:p-6">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium ${styles.badge}`}
                        >
                          {item.type}
                        </span>
                        {item.location ? (
                          <span className="font-mono text-xs text-fg-muted">
                            {item.location}
                          </span>
                        ) : null}
                      </div>

                      <h3 className="pt-1 font-display text-lg font-semibold text-fg sm:text-xl">
                        {item.role}
                      </h3>
                      <p className="text-sm font-medium text-fg-muted">
                        {item.organization}
                      </p>
                    </div>

                    <p className="shrink-0 font-mono text-xs text-fg-muted tabular-nums">
                      {item.period}
                    </p>
                  </div>

                  <ul className="mt-4 space-y-2 text-sm leading-relaxed text-fg-muted">
                    {item.highlights.map((highlight, idx) => (
                      <li key={idx} className="flex gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1 w-1 shrink-0 rounded-full bg-fg-subtle"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>

                  {viewMode === "engineer" ? (
                    <ul
                      aria-label={`${item.organization} tags`}
                      className="mt-4 flex flex-wrap gap-1.5 border-t border-border/70 pt-4"
                    >
                      {item.tags.map((tag) => (
                        <li
                          key={tag}
                          className="rounded border border-border bg-surface-solid/70 px-2 py-0.5 font-mono text-[11px] text-fg-muted"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </GlassPanel>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
