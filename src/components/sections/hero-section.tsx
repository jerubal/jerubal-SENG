"use client";

import Link from "next/link";
import { ArrowDownRight, FileDown, FileText, MapPin } from "lucide-react";
import { WafDemo } from "@/components/hero/waf-demo";
import { useUiMode } from "@/components/providers/ui-mode-provider";
import { LiveClock } from "@/components/ui/live-clock";
import { SITE_CONFIG } from "@/data/portfolio";

export function HeroSection() {
  const { viewMode, copy } = useUiMode();

  return (
    <section
      id="hero"
      aria-label="Introduction"
      className="grid-backdrop relative border-b border-border/70"
    >
      <div
        className={`mx-auto grid max-w-[1280px] items-center gap-10 px-4 py-12 sm:px-6 sm:py-16 md:px-8 lg:gap-12 lg:py-20 ${
          viewMode === "recruiter"
            ? "max-w-4xl lg:grid-cols-1"
            : "lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]"
        }`}
      >
        {/* Left: Core identity & actions */}
        <div className="min-w-0 space-y-6">
          <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-accent/35 bg-accent-soft px-3 py-1 font-mono text-[11px] font-medium text-accent">
            <span
              className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
              aria-hidden="true"
            />
            <span className="truncate">{copy.availability}</span>
          </div>

          <div className="space-y-3">
            <h1 className="font-display text-4xl font-semibold tracking-tight text-fg sm:text-5xl lg:text-6xl">
              {SITE_CONFIG.name}
            </h1>
            <p className="font-mono text-xs font-medium tracking-wide text-accent sm:text-sm">
              {copy.role}
            </p>
            <p className="max-w-xl text-base leading-relaxed text-fg-muted sm:text-lg">
              {copy.tagline}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              href="/#projects"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-[#0a0b0d] transition-opacity hover:opacity-90"
            >
              <span>{copy.viewProjects}</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <a
              href={SITE_CONFIG.resumePath}
              download="Gedion-Aschalew-CV.pdf"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-border-strong bg-surface-solid px-5 py-2.5 text-sm font-medium text-fg transition-colors hover:border-accent/60 hover:text-accent"
            >
              <FileDown className="h-4 w-4" aria-hidden="true" />
              <span>{copy.downloadCv}</span>
            </a>

            <Link
              href="/resume"
              className="inline-flex items-center justify-center gap-1.5 rounded-lg px-3 py-2.5 font-mono text-xs font-medium text-fg-muted transition-colors hover:text-accent"
            >
              <FileText className="h-3.5 w-3.5" aria-hidden="true" />
              <span>View CV</span>
            </Link>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-border/80 pt-5 font-mono text-xs text-fg-muted">
            <span className="inline-flex items-center gap-1.5">
              <MapPin
                className="h-3.5 w-3.5 text-fg-subtle"
                aria-hidden="true"
              />
              <span>{SITE_CONFIG.location}</span>
            </span>
            <LiveClock />
            {viewMode === "engineer" ? (
              <span className="hidden text-fg-muted sm:inline">
                <kbd className="rounded border border-border bg-bg-elevated px-1.5 py-0.5 text-[10px] text-fg">
                  Ctrl/Cmd + K
                </kbd>{" "}
                {copy.console.toLowerCase()}
              </span>
            ) : null}
          </div>
        </div>

        {/* Right: Simulated "Attack my portfolio" WAF lab (Engineer mode) */}
        {viewMode === "engineer" ? (
          <div className="min-w-0">
            <WafDemo />
          </div>
        ) : null}
      </div>
    </section>
  );
}
