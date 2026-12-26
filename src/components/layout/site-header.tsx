"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Languages, Menu, Search, X } from "lucide-react";
import { NAV_ITEMS, SITE_CONFIG } from "@/data/portfolio";
import { BrandMark } from "@/components/ui/brand-mark";
import { useCommandMenu } from "@/components/ui/command-menu";
import { LiveClock } from "@/components/ui/live-clock";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { useUiMode } from "@/components/providers/ui-mode-provider";

export function SiteHeader() {
  const { open } = useCommandMenu();
  const { viewMode, setViewMode, locale, setLocale, copy } = useUiMode();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setMobileOpen(false);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/80 bg-bg/85 backdrop-blur-md print:hidden">
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-2 px-4 sm:px-6 md:px-8">
        {/* Left: Monogram + Name */}
        <Link
          href="/"
          onClick={() => setMobileOpen(false)}
          className="group inline-flex min-w-0 shrink-0 items-center gap-2 rounded-md py-1 text-sm font-medium tracking-tight text-fg"
        >
          <BrandMark size={28} />
          <span className="truncate font-display font-semibold tracking-tight">
            {SITE_CONFIG.alias}
          </span>
        </Link>

        {/* Center: Desktop Nav */}
        <nav
          aria-label="Primary"
          className="hidden items-center gap-0.5 md:flex"
        >
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className="rounded-md px-2 py-1.5 font-mono text-xs text-fg-muted transition-colors hover:bg-bg-elevated hover:text-fg lg:px-2.5"
            >
              <span className="mr-1 hidden text-fg-subtle lg:inline">
                {item.index}
              </span>
              {copy.nav[item.id]}
            </Link>
          ))}
        </nav>

        {/* Right: Mode, Language, Console, Theme */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          {/* Desktop View Mode toggle */}
          <div
            role="group"
            aria-label={copy.modeLabel}
            className="hidden items-center rounded-lg border border-border bg-surface-solid/70 p-0.5 xl:inline-flex"
          >
            <button
              type="button"
              onClick={() => setViewMode("recruiter")}
              aria-pressed={viewMode === "recruiter"}
              className={`rounded-md px-2 py-1 font-mono text-[11px] font-medium transition-colors ${
                viewMode === "recruiter"
                  ? "bg-accent text-[#0a0b0d]"
                  : "text-fg-muted hover:text-fg"
              }`}
            >
              {copy.modeRecruiter}
            </button>
            <button
              type="button"
              onClick={() => setViewMode("engineer")}
              aria-pressed={viewMode === "engineer"}
              className={`rounded-md px-2 py-1 font-mono text-[11px] font-medium transition-colors ${
                viewMode === "engineer"
                  ? "bg-accent text-[#0a0b0d]"
                  : "text-fg-muted hover:text-fg"
              }`}
            >
              {copy.modeEngineer}
            </button>
          </div>

          {/* Language toggle (compact EN / አማ) */}
          <button
            type="button"
            onClick={() => setLocale(locale === "en" ? "am" : "en")}
            aria-label={
              locale === "en"
                ? "Switch language to Amharic"
                : "Switch language to English"
            }
            title={locale === "en" ? "አማርኛ" : "English"}
            className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-border bg-surface-solid/70 px-2 font-mono text-[11px] font-medium text-fg-muted transition-colors hover:border-accent/50 hover:text-fg"
          >
            <Languages className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{locale === "en" ? "አማ" : "EN"}</span>
          </button>

          <button
            type="button"
            onClick={open}
            aria-label="Open Proxy Console command menu"
            className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-border bg-surface-solid/70 px-2 font-mono text-xs text-fg-muted transition-colors hover:border-accent/50 hover:text-fg sm:px-2.5"
          >
            <Search className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden lg:inline">{copy.console}</span>
            <kbd className="hidden rounded border border-border bg-bg-elevated px-1.5 py-0.5 text-[10px] text-fg-muted lg:inline">
              Ctrl K
            </kbd>
          </button>

          <ThemeToggle />

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={
              mobileOpen ? "Close navigation menu" : "Open navigation menu"
            }
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface-solid/70 text-fg-muted transition-colors hover:border-border-strong hover:text-fg md:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Slim mode bar on smaller viewports (mobile & tablet) so Recruiter/Engineer switch is always one tap */}
      <div className="border-t border-border/60 bg-bg-elevated/45 xl:hidden">
        <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-3 px-4 py-1.5 sm:px-6 md:px-8">
          <div className="hidden items-center gap-3 sm:flex">
            <LiveClock />
          </div>
          <span className="font-mono text-[10px] tracking-wider text-fg-muted uppercase sm:hidden">
            {copy.modeLabel}
          </span>
          <div
            role="group"
            aria-label={copy.modeLabel}
            className="inline-flex items-center rounded-md border border-border bg-surface-solid/70 p-0.5"
          >
            <button
              type="button"
              onClick={() => setViewMode("recruiter")}
              aria-pressed={viewMode === "recruiter"}
              className={`rounded px-2 py-0.5 font-mono text-[10px] font-medium transition-colors ${
                viewMode === "recruiter"
                  ? "bg-accent text-[#0a0b0d]"
                  : "text-fg-muted hover:text-fg"
              }`}
            >
              {copy.modeRecruiter}
            </button>
            <button
              type="button"
              onClick={() => setViewMode("engineer")}
              aria-pressed={viewMode === "engineer"}
              className={`rounded px-2 py-0.5 font-mono text-[10px] font-medium transition-colors ${
                viewMode === "engineer"
                  ? "bg-accent text-[#0a0b0d]"
                  : "text-fg-muted hover:text-fg"
              }`}
            >
              {copy.modeEngineer}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      {mobileOpen ? (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="border-t border-border bg-bg/95 px-4 py-4 backdrop-blur-md sm:px-6 md:hidden"
        >
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3">
            <LiveClock />
            <span className="font-mono text-[11px] text-fg-muted">
              {SITE_CONFIG.location}
            </span>
          </div>
          <ul className="space-y-1">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <Link
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-3 rounded-lg px-2 py-2.5 font-mono text-sm text-fg-muted transition-colors hover:bg-bg-elevated hover:text-fg"
                >
                  <span className="text-xs text-accent">{item.index}</span>
                  <span>{copy.nav[item.id]}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
