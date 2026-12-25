"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { WAF_BUILD_JOURNAL, type BuildJournalEntry } from "@/data/portfolio";
import { useUiMode } from "@/components/providers/ui-mode-provider";
import { GlassPanel } from "@/components/ui/glass-panel";

const STATUS_STYLE: Record<BuildJournalEntry["status"], string> = {
  Active: "border-accent/40 bg-accent-soft text-accent",
  "Design Note": "border-warn/40 bg-warn-soft text-warn",
  Planned: "border-border-strong bg-bg-elevated text-fg-muted",
};

interface WafJournalSectionProps {
  compact?: boolean;
}

export function WafJournalSection({ compact = false }: WafJournalSectionProps) {
  const { viewMode, copy } = useUiMode();

  // On the homepage (compact preview), only show in Engineer mode so Recruiter mode stays concise.
  if (compact && viewMode === "recruiter") return null;

  return (
    <section
      id="build-journal"
      aria-labelledby="waf-journal-heading"
      className={
        compact
          ? "border-b border-border/70 bg-bg-elevated/20 py-14 sm:py-16"
          : "space-y-5 scroll-mt-20"
      }
    >
      <div
        className={
          compact ? "mx-auto max-w-[1280px] px-4 sm:px-6 md:px-8" : ""
        }
      >
        <div
          className={`mb-7 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between ${
            compact ? "border-b border-border/80 pb-5" : ""
          }`}
        >
          <div className="min-w-0 space-y-1.5">
            <p className="font-mono text-xs font-medium tracking-wider text-accent uppercase">
              {copy.journalEyebrow}
            </p>
            <h2
              id="waf-journal-heading"
              className="font-display text-2xl font-semibold tracking-tight text-fg"
            >
              {copy.journalTitle}
            </h2>
            <p className="max-w-2xl text-sm text-fg-muted">
              {copy.journalNote}
            </p>
          </div>

          {compact ? (
            <Link
              href="/projects/layer-7-waf#build-journal"
              className="inline-flex shrink-0 items-center gap-1.5 font-mono text-xs font-medium text-accent transition-opacity hover:opacity-80"
            >
              <span>{copy.journalCta}</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          ) : null}
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {WAF_BUILD_JOURNAL.map((entry) => (
            <GlassPanel
              key={entry.id}
              className="flex min-w-0 flex-col gap-4 p-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-medium text-fg-muted">
                  {entry.index} · {entry.tag}
                </span>
                <span
                  className={`inline-flex items-center rounded-full border px-2 py-0.5 font-mono text-[10px] font-medium ${STATUS_STYLE[entry.status]}`}
                >
                  {entry.status}
                </span>
              </div>

              <h3 className="font-display text-base font-semibold text-fg">
                {entry.title}
              </h3>

              <dl className="space-y-3 text-xs leading-relaxed">
                <div>
                  <dt className="font-mono text-[10px] font-semibold tracking-wider text-danger uppercase">
                    {copy.journalBroke}
                  </dt>
                  <dd className="mt-1 text-fg-muted">{entry.broke}</dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] font-semibold tracking-wider text-warn uppercase">
                    {copy.journalFixed}
                  </dt>
                  <dd className="mt-1 text-fg-muted">{entry.fixed}</dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] font-semibold tracking-wider text-accent uppercase">
                    {copy.journalLearned}
                  </dt>
                  <dd className="mt-1 text-fg">{entry.learned}</dd>
                </div>
              </dl>
            </GlassPanel>
          ))}
        </div>
      </div>
    </section>
  );
}
