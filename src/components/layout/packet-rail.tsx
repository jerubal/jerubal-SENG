"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useUiMode } from "@/components/providers/ui-mode-provider";

const STOPS = [
  { id: "hero", stage: "received" },
  { id: "about", stage: "received" },
  { id: "skills", stage: "inspected" },
  { id: "projects", stage: "inspected" },
  { id: "experience", stage: "inspected" },
  { id: "contact", stage: "allowed" },
] as const;

type StopStage = (typeof STOPS)[number]["stage"];

const STAGE_STYLE: Record<
  StopStage,
  {
    dot: string;
    badge: string;
  }
> = {
  received: {
    dot: "bg-fg-muted",
    badge: "border-border-strong bg-surface-solid text-fg-muted",
  },
  inspected: {
    dot: "bg-warn",
    badge: "border-warn/40 bg-warn-soft text-warn",
  },
  allowed: {
    dot: "bg-accent",
    badge: "border-accent/40 bg-accent-soft text-accent",
  },
};

export function PacketRail() {
  const { viewMode, copy } = useUiMode();
  const prefersReducedMotion = useReducedMotion();
  const [activeId, setActiveId] = useState<string>("hero");

  useEffect(() => {
    const elements = STOPS.map((stop) => document.getElementById(stop.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -45% 0px",
        threshold: [0.1, 0.35, 0.6],
      }
    );

    for (const el of elements) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, [viewMode]);

  if (viewMode === "recruiter") return null;

  const activeIndex = Math.max(
    0,
    STOPS.findIndex((stop) => stop.id === activeId)
  );
  const activeStop = STOPS[activeIndex] ?? STOPS[0];
  const stageStyle = STAGE_STYLE[activeStop.stage];
  const stageLabel = copy.packetStates[activeStop.stage];
  const progressPct = (activeIndex / (STOPS.length - 1)) * 100;

  return (
    <aside
      aria-label="Request lifecycle scroll tracker"
      className="pointer-events-none fixed top-1/2 right-3 z-30 hidden -translate-y-1/2 flex-col items-end gap-2 2xl:right-6 xl:flex"
    >
      <div className="pointer-events-auto glass-panel flex flex-col items-center gap-3 rounded-2xl border border-border-strong/70 px-2.5 py-3 shadow-lg">
        <span className="font-mono text-[9px] font-semibold tracking-widest text-fg-muted uppercase [writing-mode:vertical-rl]">
          PKT
        </span>

        {/* Vertical track with traveling packet */}
        <div className="relative flex h-44 w-5 flex-col items-center justify-between py-1">
          <div
            aria-hidden="true"
            className="absolute top-1.5 bottom-1.5 left-1/2 w-px -translate-x-1/2 bg-border-strong"
          />

          <motion.span
            aria-hidden="true"
            animate={{ top: `${progressPct}%` }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { type: "spring", stiffness: 220, damping: 28 }
            }
            className={`absolute left-1/2 z-10 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full ring-4 ring-bg ${stageStyle.dot}`}
          />

          {STOPS.map((stop) => {
            const isActive = stop.id === activeId;
            return (
              <a
                key={stop.id}
                href={`#${stop.id}`}
                aria-label={`Jump to ${stop.id} (${copy.packetStates[stop.stage]})`}
                title={`${stop.id.toUpperCase()} — ${copy.packetStates[stop.stage]}`}
                className="relative z-0 flex h-3 w-3 items-center justify-center rounded-full"
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full transition-colors ${
                    isActive ? "bg-transparent" : "bg-border-strong hover:bg-fg-muted"
                  }`}
                />
              </a>
            );
          })}
        </div>
      </div>

      {/* Live status pill */}
      <div
        className={`pointer-events-auto rounded-full border px-2.5 py-1 font-mono text-[10px] font-semibold shadow-sm ${stageStyle.badge}`}
        aria-live="polite"
      >
        {stageLabel}
      </div>
    </aside>
  );
}
