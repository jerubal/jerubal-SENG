"use client";

import { useEffect, useState } from "react";
import { SITE_CONFIG } from "@/data/portfolio";

function formatEatTime(): string {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: SITE_CONFIG.timezone,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).format(new Date());
}

interface LiveClockProps {
  className?: string;
  showLabel?: boolean;
}

export function LiveClock({ className = "", showLabel = true }: LiveClockProps) {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const update = () => setTime(formatEatTime());
    update();
    const id = window.setInterval(update, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <span
      className={`inline-flex items-center gap-1.5 font-mono text-xs text-fg-muted tabular-nums ${className}`}
      title="Local time in Mekelle, Ethiopia (East Africa Time, UTC+3)"
    >
      <span
        className="inline-block h-1.5 w-1.5 rounded-full bg-accent"
        aria-hidden="true"
      />
      <span>{time ?? "--:--:--"}</span>
      {showLabel ? <span className="text-fg-subtle">EAT</span> : null}
    </span>
  );
}
