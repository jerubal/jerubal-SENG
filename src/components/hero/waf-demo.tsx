"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  ShieldX,
} from "lucide-react";
import { HERO_PROBES, type SimulatedProbe } from "@/data/portfolio";
import { useUiMode } from "@/components/providers/ui-mode-provider";

type PipelineStage = 0 | 1 | 2;

const STAGE_META = [
  { key: "ingress", index: "01", label: "Ingress" },
  { key: "inspect", index: "02", label: "Inspect" },
  { key: "verdict", index: "03", label: "Verdict" },
] as const;

const VERDICT_STYLES: Record<
  SimulatedProbe["verdict"],
  {
    text: string;
    border: string;
    bg: string;
    bar: string;
    label: string;
    Icon: typeof ShieldCheck;
  }
> = {
  ALLOW: {
    text: "text-accent",
    border: "border-accent/40",
    bg: "bg-accent-soft",
    bar: "bg-accent",
    label: "ALLOW",
    Icon: ShieldCheck,
  },
  INSPECT: {
    text: "text-warn",
    border: "border-warn/40",
    bg: "bg-warn-soft",
    bar: "bg-warn",
    label: "INSPECT",
    Icon: ShieldAlert,
  },
  BLOCK: {
    text: "text-danger",
    border: "border-danger/40",
    bg: "bg-danger-soft",
    bar: "bg-danger",
    label: "BLOCK",
    Icon: ShieldX,
  },
};

function renderHighlightedPath(path: string, pattern?: string) {
  if (!pattern) return path;
  const idx = path.indexOf(pattern);
  if (idx === -1) return path;

  return (
    <>
      {path.slice(0, idx)}
      <mark className="rounded bg-danger-soft px-1 py-0.5 text-danger">
        {pattern}
      </mark>
      {path.slice(idx + pattern.length)}
    </>
  );
}

interface LogEntry {
  key: number;
  probe: SimulatedProbe;
}

export function WafDemo() {
  const prefersReducedMotion = useReducedMotion();
  const { viewMode, copy } = useUiMode();
  const [selectedId, setSelectedId] = useState<string>(
    HERO_PROBES.find((p) => p.verdict === "BLOCK")?.id ?? HERO_PROBES[0].id
  );
  const [stage, setStage] = useState<PipelineStage>(2);
  const [isRunning, setIsRunning] = useState(false);
  const [log, setLog] = useState<LogEntry[]>([]);
  const logCounterRef = useRef(0);
  const timersRef = useRef<number[]>([]);

  const probe =
    HERO_PROBES.find((item) => item.id === selectedId) ?? HERO_PROBES[0];
  const verdictMeta = VERDICT_STYLES[probe.verdict];
  const VerdictIcon = verdictMeta.Icon;

  const clearTimers = useCallback(() => {
    for (const id of timersRef.current) {
      window.clearTimeout(id);
    }
    timersRef.current = [];
  }, []);

  useEffect(() => {
    return () => clearTimers();
  }, [clearTimers]);

  const appendLog = useCallback((entryProbe: SimulatedProbe) => {
    logCounterRef.current += 1;
    const key = logCounterRef.current;
    setLog((prev) => [{ key, probe: entryProbe }, ...prev].slice(0, 4));
  }, []);

  const runProbe = useCallback(
    (probeId: string) => {
      const target =
        HERO_PROBES.find((item) => item.id === probeId) ?? HERO_PROBES[0];
      clearTimers();
      setSelectedId(target.id);

      if (prefersReducedMotion) {
        setStage(2);
        setIsRunning(false);
        appendLog(target);
        return;
      }

      setStage(0);
      setIsRunning(true);

      const t1 = window.setTimeout(() => {
        setStage(1);
      }, 240);

      const t2 = window.setTimeout(() => {
        setStage(2);
        setIsRunning(false);
        appendLog(target);
      }, 680);

      timersRef.current = [t1, t2];
    },
    [appendLog, clearTimers, prefersReducedMotion]
  );

  return (
    <div
      className="glass-panel min-w-0 overflow-hidden rounded-2xl border border-border-strong/70"
      aria-label="Simulated WAF attack and inspection demo"
    >
      {/* Console top bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-bg-elevated/60 px-4 py-3 sm:px-5">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span
              className={`h-2 w-2 shrink-0 rounded-full ${
                isRunning ? "bg-warn" : verdictMeta.bar
              }`}
              aria-hidden="true"
            />
            <span className="truncate font-mono text-[11px] font-semibold tracking-wider text-fg uppercase">
              {copy.attackTitle}
            </span>
          </div>
          <p className="mt-0.5 truncate text-[11px] text-fg-muted">
            {copy.attackSubtitle}
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <span className="inline-flex items-center rounded-md border border-border-strong bg-surface-solid/80 px-2 py-0.5 font-mono text-[10px] font-medium tracking-wider text-fg-muted uppercase">
            {copy.simulated}
          </span>
          <button
            type="button"
            onClick={() => runProbe(probe.id)}
            aria-label={`Replay ${probe.label} inspection`}
            title="Replay pipeline"
            className="inline-flex h-6 w-6 items-center justify-center rounded-md border border-border bg-surface-solid/70 text-fg-muted transition-colors hover:border-border-strong hover:text-fg"
          >
            <RotateCcw className="h-3 w-3" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        {/* Attack / request selector */}
        <div className="space-y-2">
          <p className="font-mono text-[11px] tracking-wider text-fg-muted uppercase">
            {copy.selectRequest}
          </p>
          <div
            role="group"
            aria-label="Sample HTTP requests and attacks"
            className="flex flex-wrap gap-2"
          >
            {HERO_PROBES.map((item) => {
              const active = item.id === probe.id;
              const style = VERDICT_STYLES[item.verdict];
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => runProbe(item.id)}
                  aria-pressed={active}
                  className={`inline-flex min-w-0 items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-left transition-colors ${
                    active
                      ? `${style.border} ${style.bg} text-fg`
                      : "border-border bg-surface-solid/50 text-fg-muted hover:border-border-strong hover:text-fg"
                  }`}
                >
                  <span className="text-xs font-medium text-fg">
                    {item.label}
                  </span>
                  <span
                    className={`font-mono text-[10px] font-semibold ${style.text}`}
                  >
                    {style.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Request payload preview */}
        <div className="min-w-0 rounded-xl border border-border bg-bg-elevated/70 px-3.5 py-3 font-mono text-xs">
          <div className="flex min-w-0 flex-wrap items-baseline gap-x-2 gap-y-1">
            <span className="shrink-0 font-semibold text-accent">
              {probe.method}
            </span>
            <span className="min-w-0 break-all text-fg">
              {renderHighlightedPath(probe.path, probe.matchedPattern)}
            </span>
          </div>
          {viewMode === "engineer" ? (
            <p className="mt-1.5 break-words text-[11px] text-fg-muted">
              {probe.header}
            </p>
          ) : null}
        </div>

        {/* Pipeline stages */}
        <div className="grid grid-cols-3 gap-2" aria-label="Pipeline progression">
          {STAGE_META.map((item, idx) => {
            const reached = stage >= idx;
            const isCurrent = stage === idx && isRunning;
            const isFinalStage = idx === 2 && stage === 2 && !isRunning;

            let nodeBorder = "border-border";
            let nodeBg = "bg-surface-solid/40";
            let barClass = "bg-border";
            let stateText = "waiting";
            let stateColor = "text-fg-muted";

            if (isFinalStage) {
              nodeBorder = verdictMeta.border;
              nodeBg = verdictMeta.bg;
              barClass = verdictMeta.bar;
              stateText = `${probe.statusCode} ${verdictMeta.label}`;
              stateColor = verdictMeta.text;
            } else if (isCurrent) {
              nodeBorder = "border-warn/50";
              nodeBg = "bg-warn-soft";
              barClass = "bg-warn";
              stateText = "active";
              stateColor = "text-warn";
            } else if (reached) {
              nodeBorder = "border-accent/40";
              nodeBg = "bg-accent-soft";
              barClass = "bg-accent";
              stateText = "checked";
              stateColor = "text-accent";
            }

            return (
              <div
                key={item.key}
                className={`relative min-w-0 overflow-hidden rounded-lg border px-2.5 py-2 transition-colors duration-200 sm:px-3 ${nodeBorder} ${nodeBg}`}
              >
                <div className="flex items-center justify-between gap-1">
                  <span className="font-mono text-[10px] text-fg-muted">
                    {item.index}
                  </span>
                  {idx < 2 ? (
                    <ArrowRight
                      className="hidden h-3 w-3 shrink-0 text-fg-subtle sm:block"
                      aria-hidden="true"
                    />
                  ) : null}
                </div>
                <p className="mt-0.5 truncate text-xs font-medium text-fg">
                  {item.label}
                </p>
                <p
                  className={`mt-0.5 truncate font-mono text-[10px] font-medium ${stateColor}`}
                >
                  {stateText}
                </p>
                <div className="mt-1.5 h-0.5 w-full overflow-hidden rounded-full bg-border/60">
                  <motion.div
                    initial={false}
                    animate={{ scaleX: reached ? 1 : 0 }}
                    transition={{
                      duration: prefersReducedMotion ? 0 : 0.25,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    style={{ transformOrigin: "left" }}
                    className={`h-full w-full ${barClass}`}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Verdict output */}
        <div
          className={`min-h-[150px] rounded-xl border p-3.5 transition-colors duration-200 sm:p-4 ${
            isRunning
              ? "border-border bg-bg-elevated/50"
              : `${verdictMeta.border} ${verdictMeta.bg}`
          }`}
          aria-live="polite"
          aria-atomic="true"
        >
          <AnimatePresence mode="wait">
            {isRunning ? (
              <motion.div
                key="evaluating"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.14 }}
                className="flex min-h-[116px] flex-col justify-center gap-1.5 font-mono text-xs"
              >
                <p className="font-medium text-warn">
                  INSPECTING · Stage {STAGE_META[stage].index} (
                  {STAGE_META[stage].label})
                </p>
                <p className="text-fg-muted">
                  Checking method, normalized path, and payload signatures.
                </p>
              </motion.div>
            ) : (
              <motion.div
                key={probe.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.18 }}
                className="space-y-2.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 font-mono text-xs font-semibold ${verdictMeta.text}`}
                  >
                    <VerdictIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>
                      {probe.statusCode} {verdictMeta.label}
                    </span>
                  </span>
                  <span className="rounded border border-border-strong/70 bg-surface-solid/80 px-2 py-0.5 font-mono text-[11px] font-medium text-fg">
                    {probe.ruleId}
                  </span>
                </div>

                <div className="space-y-1">
                  <p className="font-mono text-[10px] font-medium tracking-wider text-fg-muted uppercase">
                    {copy.whyItHappened}
                  </p>
                  <p className="text-sm leading-relaxed text-fg">
                    {probe.plainExplanation ?? probe.reason}
                  </p>
                </div>

                {viewMode === "engineer" ? (
                  <dl className="grid grid-cols-1 gap-2 border-t border-border/70 pt-2.5 font-mono text-[11px] sm:grid-cols-2">
                    <div className="min-w-0">
                      <dt className="text-fg-muted">Route</dt>
                      <dd className="mt-0.5 break-words text-fg">
                        {probe.plane}
                      </dd>
                    </div>
                    <div className="min-w-0">
                      <dt className="text-fg-muted">
                        {probe.matchedPattern ? copy.matchedPattern : "Mode"}
                      </dt>
                      <dd className="mt-0.5 break-all text-fg">
                        {probe.matchedPattern ?? probe.latencyLabel}
                      </dd>
                    </div>
                  </dl>
                ) : null}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Session firewall log (Engineer mode only) */}
        {viewMode === "engineer" && log.length > 0 ? (
          <div className="rounded-xl border border-border bg-bg-elevated/45 p-3 font-mono text-[11px]">
            <p className="mb-2 text-[10px] tracking-wider text-fg-muted uppercase">
              {copy.recentLog}
            </p>
            <ul className="space-y-1.5">
              {log.map((entry) => {
                const style = VERDICT_STYLES[entry.probe.verdict];
                return (
                  <li
                    key={entry.key}
                    className="flex items-center justify-between gap-2 text-fg-muted"
                  >
                    <span className="truncate">
                      <span className={`font-semibold ${style.text}`}>
                        {entry.probe.statusCode} {style.label}
                      </span>{" "}
                      <span className="text-fg">{entry.probe.label}</span>
                    </span>
                    <span className="shrink-0 text-[10px] text-fg-muted">
                      {entry.probe.ruleId}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        ) : null}
      </div>
    </div>
  );
}
