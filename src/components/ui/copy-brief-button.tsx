"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { getRecruiterBrief } from "@/data/portfolio";

interface CopyBriefButtonProps {
  className?: string;
  label?: string;
  variant?: "default" | "subtle";
}

export function CopyBriefButton({
  className = "",
  label = "Copy Recruiter Brief",
  variant = "default",
}: CopyBriefButtonProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    const brief = getRecruiterBrief();
    try {
      await navigator.clipboard.writeText(brief);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = brief;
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

  const baseStyles =
    variant === "default"
      ? "inline-flex items-center gap-2 rounded-lg border border-border-strong bg-surface-solid px-3.5 py-2 font-mono text-xs text-fg transition-colors hover:border-accent/60 hover:text-accent"
      : "inline-flex items-center gap-1.5 font-mono text-xs text-fg-muted transition-colors hover:text-accent";

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`${baseStyles} ${className}`}
      aria-live="polite"
    >
      {copied ? (
        <>
          <Check className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
          <span className="text-accent">Brief copied</span>
        </>
      ) : (
        <>
          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{label}</span>
        </>
      )}
    </button>
  );
}
