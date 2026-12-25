"use client";

import { NAV_ITEMS, SKILL_GROUPS } from "@/data/portfolio";
import { useUiMode } from "@/components/providers/ui-mode-provider";
import { GlassPanel } from "@/components/ui/glass-panel";
import { SectionHeading } from "@/components/ui/section-heading";

export function SkillsSection() {
  const { viewMode, copy } = useUiMode();
  const nav = NAV_ITEMS.find((item) => item.id === "skills")!;

  return (
    <section
      id={nav.id}
      aria-labelledby="skills-heading"
      className="scroll-mt-28 xl:scroll-mt-20 border-b border-border/70 bg-bg-elevated/25 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 md:px-8">
        <SectionHeading
          index={nav.index}
          label={copy.nav.skills}
          title={copy.skillsTitle}
          meta={viewMode === "engineer" ? `${SKILL_GROUPS.length} groups` : undefined}
          headingId="skills-heading"
        />

        <div className="grid gap-4 sm:gap-5 md:grid-cols-2">
          {SKILL_GROUPS.map((group) => (
            <GlassPanel
              key={group.id}
              className="flex min-w-0 flex-col p-5 sm:p-6"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0 space-y-1.5">
                  {viewMode === "engineer" ? (
                    <p className="font-mono text-[11px] font-medium tracking-wider text-accent uppercase">
                      {group.code}
                    </p>
                  ) : null}
                  <h3 className="font-display text-lg font-semibold text-fg">
                    {group.title}
                  </h3>
                </div>
                {viewMode === "engineer" ? (
                  <span className="shrink-0 rounded-md border border-border bg-bg-elevated/70 px-2 py-0.5 font-mono text-[11px] text-fg-muted tabular-nums">
                    {group.skills.length}
                  </span>
                ) : null}
              </div>

              <p className="mt-2 text-sm leading-relaxed text-fg-muted">
                {group.description}
              </p>

              <ul
                aria-label={`${group.title} skills`}
                className="mt-5 flex flex-wrap gap-2"
              >
                {group.skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-md border border-border bg-surface-solid/75 px-2.5 py-1 font-mono text-xs text-fg"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </GlassPanel>
          ))}
        </div>
      </div>
    </section>
  );
}
