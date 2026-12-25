"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { SITE_CONFIG } from "@/data/portfolio";
import { useUiMode } from "@/components/providers/ui-mode-provider";

interface CopyEmailButtonProps {
  className?: string;
}

export function CopyEmailButton({ className = "" }: CopyEmailButtonProps) {
  const { copy } = useUiMode();
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    const email = SITE_CONFIG.email;
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = email;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={copied ? copy.copied : `Copy email address ${SITE_CONFIG.email}`}
      aria-live="polite"
      className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-border-strong bg-surface-solid px-3 py-2 font-mono text-xs font-medium text-fg transition-colors hover:border-accent/60 hover:text-accent ${className}`}
    >
      {copied ? (
        <>
          <Check className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
          <span className="text-accent">{copy.copied}</span>
        </>
      ) : (
        <>
          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{copy.copy}</span>
        </>
      )}
    </button>
  );
}
