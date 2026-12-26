"use client";

import Link from "next/link";
import { ArrowLeft, FileDown, Printer } from "lucide-react";
import { SITE_CONFIG } from "@/data/portfolio";
import { CopyBriefButton } from "@/components/ui/copy-brief-button";

export function ResumeToolbar() {
  return (
    <div className="mx-auto mb-6 flex w-full max-w-[210mm] flex-wrap items-center justify-between gap-3 print:hidden">
      <Link
        href="/"
        className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface-solid/80 px-3 py-2 font-mono text-xs text-fg-muted transition-colors hover:border-accent/50 hover:text-accent"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Back to portfolio</span>
      </Link>

      <div className="flex flex-wrap items-center gap-2">
        <CopyBriefButton label="Copy brief" />

        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-2 rounded-lg border border-border-strong bg-surface-solid px-3.5 py-2 font-mono text-xs text-fg transition-colors hover:border-accent/60 hover:text-accent"
        >
          <Printer className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Print / Save PDF</span>
        </button>

        <a
          href={SITE_CONFIG.resumePath}
          download="Gedion-Aschalew-CV.pdf"
          className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2 text-xs font-semibold text-[#0a0b0d] transition-opacity hover:opacity-90"
        >
          <FileDown className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Download PDF</span>
        </a>
      </div>
    </div>
  );
}
