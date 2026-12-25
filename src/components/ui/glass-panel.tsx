import type { ReactNode } from "react";

interface GlassPanelProps {
  children: ReactNode;
  className?: string;
  tone?: "default" | "accent" | "warn" | "danger";
}

const TONE_BORDERS: Record<NonNullable<GlassPanelProps["tone"]>, string> = {
  default: "border-border",
  accent: "border-accent/40 shadow-[0_0_0_1px_var(--accent-soft)]",
  warn: "border-warn/40 shadow-[0_0_0_1px_var(--warn-soft)]",
  danger: "border-danger/40 shadow-[0_0_0_1px_var(--danger-soft)]",
};

export function GlassPanel({
  children,
  className = "",
  tone = "default",
}: GlassPanelProps) {
  return (
    <div
      className={`glass-panel rounded-xl transition-colors duration-200 ${TONE_BORDERS[tone]} ${className}`}
    >
      {children}
    </div>
  );
}
