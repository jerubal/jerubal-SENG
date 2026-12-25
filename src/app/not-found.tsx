import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ShieldAlert, ShieldX } from "lucide-react";
import { SITE_CONFIG } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "404 — Route Not Found",
  description: `The requested route was not found on ${SITE_CONFIG.name}'s portfolio.`,
};

export default function NotFound() {
  return (
    <div className="grid-backdrop flex min-h-[72vh] items-center justify-center px-4 py-16 sm:px-6 md:px-8">
      <div className="glass-panel w-full max-w-2xl overflow-hidden rounded-2xl border border-danger/40">
        {/* Firewall header bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-danger-soft/40 px-5 py-3">
          <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-danger">
            <ShieldX className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>404 ROUTE NOT FOUND</span>
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-danger/35 bg-surface-solid/80 px-2.5 py-0.5 font-mono text-[10px] font-medium text-danger">
            <ShieldAlert className="h-3 w-3" aria-hidden="true" />
            <span>DROPPED · SAFE</span>
          </span>
        </div>

        <div className="space-y-6 p-6 sm:p-8">
          <div className="space-y-2">
            <h1 className="font-display text-3xl font-semibold tracking-tight text-fg sm:text-4xl">
              Nothing lives at this path
            </h1>
            <p className="text-sm leading-relaxed text-fg-muted sm:text-base">
              Our simulated edge proxy checked the routing table and found no match for this URL. Not a 403 block — just a wrong turn.
            </p>
          </div>

          {/* Firewall log block */}
          <div className="overflow-x-auto rounded-xl border border-border bg-bg-elevated/80 p-4 font-mono text-xs leading-relaxed">
            <p className="text-fg-muted">
              <span className="text-fg-subtle">event=</span>
              <span className="text-danger font-semibold">route_miss</span>
            </p>
            <p className="text-fg-muted">
              <span className="text-fg-subtle">status=</span>
              <span className="text-fg">404</span>{" "}
              <span className="text-fg-subtle">(policy=</span>
              <span className="text-warn">ROUTE-MISS-404</span>
              <span className="text-fg-subtle">)</span>
            </p>
            <p className="text-fg-muted">
              <span className="text-fg-subtle">action=</span>
              <span className="text-danger">deny_unmatched_route</span>
            </p>
            <p className="text-fg-muted">
              <span className="text-fg-subtle">upstream=</span>
              <span className="text-fg">not_forwarded</span>
            </p>
            <p className="text-fg-muted">
              <span className="text-fg-subtle">hint=</span>
              <span className="text-accent">
                Return to / or press Ctrl/Cmd + K to jump anywhere
              </span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-[#0a0b0d] transition-opacity hover:opacity-90"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Return home</span>
            </Link>
            <Link
              href="/#projects"
              className="inline-flex items-center gap-2 rounded-lg border border-border-strong bg-surface-solid px-4 py-2.5 text-sm font-medium text-fg transition-colors hover:border-accent/60 hover:text-accent"
            >
              <span>View projects</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
