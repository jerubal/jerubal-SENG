"use client";

import { ABOUT_CONTENT, NAV_ITEMS } from "@/data/portfolio";
import { useUiMode } from "@/components/providers/ui-mode-provider";
import { GlassPanel } from "@/components/ui/glass-panel";
import { SectionHeading } from "@/components/ui/section-heading";

export function AboutSection() {
  const { viewMode, copy } = useUiMode();
  const nav = NAV_ITEMS.find((item) => item.id === "about")!;
  const paragraphs =
    viewMode === "recruiter"
      ? ABOUT_CONTENT.paragraphs.slice(0, 2)
      : ABOUT_CONTENT.paragraphs;

  return (
    <section
      id={nav.id}
      aria-labelledby="about-heading"
      className="scroll-mt-28 xl:scroll-mt-20 border-b border-border/70 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 md:px-8">
        <SectionHeading
          index={nav.index}
          label={copy.nav.about}
          title={copy.aboutTitle}
          headingId="about-heading"
        />

        <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="min-w-0 space-y-4 lg:col-span-7">
            {paragraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className="max-w-2xl text-base leading-relaxed text-fg-muted"
              >
                {paragraph}
              </p>
            ))}
          </div>

          <div className="min-w-0 lg:col-span-5">
            <GlassPanel className="overflow-hidden">
              <div className="border-b border-border bg-bg-elevated/60 px-5 py-3">
                <p className="font-mono text-[11px] font-medium tracking-wider text-fg-muted uppercase">
                  {copy.quickFacts}
                </p>
              </div>
              <dl className="divide-y divide-border/80">
                {ABOUT_CONTENT.quickFacts.map((fact) => (
                  <div
                    key={fact.label}
                    className="flex flex-col gap-1 px-5 py-3.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                  >
                    <dt className="shrink-0 font-mono text-xs text-fg-muted">
                      {fact.label}
                    </dt>
                    <dd className="min-w-0 text-sm font-medium text-fg sm:text-right">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </GlassPanel>
          </div>
        </div>
      </div>
    </section>
  );
}
