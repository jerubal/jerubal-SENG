"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  ClipboardCopy,
  FileDown,
  FolderGit2,
  Mail,
  Moon,
  Search,
  Send,
  ShieldCheck,
  Sun,
  Terminal,
  X,
} from "lucide-react";
import { useTheme } from "next-themes";
import {
  NAV_ITEMS,
  PROJECTS,
  SITE_CONFIG,
  getRecruiterBrief,
} from "@/data/portfolio";

interface CommandMenuContextValue {
  isOpen: boolean;
  open: () => void;
  close: () => void;
  toggle: () => void;
}

const CommandMenuContext = createContext<CommandMenuContextValue | null>(null);

export function useCommandMenu() {
  const ctx = useContext(CommandMenuContext);
  if (!ctx) {
    throw new Error("useCommandMenu must be used within CommandMenuProvider");
  }
  return ctx;
}

type CommandGroup = "Navigate" | "Case Studies" | "Actions" | "Console";

interface CommandEntry {
  id: string;
  group: CommandGroup;
  label: string;
  hint?: string;
  keywords: string;
  kind:
    | "nav"
    | "project"
    | "brief"
    | "email"
    | "theme"
    | "resume"
    | "github"
    | "telegram"
    | "shell";
  payload?: string;
}

const STATIC_COMMANDS: CommandEntry[] = [
  ...NAV_ITEMS.map((item): CommandEntry => ({
    id: `nav-${item.id}`,
    group: "Navigate",
    label: item.label,
    hint: item.index,
    keywords: `go jump section ${item.label} ${item.index}`,
    kind: "nav",
    payload: item.href,
  })),
  {
    id: "nav-resume",
    group: "Navigate",
    label: "CV / Resume",
    hint: "/resume",
    keywords: "cv resume curriculum vitae printable pdf view",
    kind: "nav",
    payload: "/resume",
  },
  ...PROJECTS.map((project): CommandEntry => ({
    id: `proj-${project.slug}`,
    group: "Case Studies",
    label: project.shortTitle,
    hint: project.status,
    keywords: `${project.title} ${project.slug} ${project.tech.join(" ")} ${project.category}`,
    kind: "project",
    payload: `/projects/${project.slug}`,
  })),
  {
    id: "action-brief",
    group: "Actions",
    label: "Copy Recruiter Brief",
    hint: "clipboard",
    keywords: "copy summary recruiter brief bio stack links",
    kind: "brief",
  },
  {
    id: "action-email",
    group: "Actions",
    label: "Copy Email Address",
    hint: SITE_CONFIG.email,
    keywords: "email mail contact yirubal117",
    kind: "email",
  },
  {
    id: "action-theme",
    group: "Actions",
    label: "Toggle Dark / Light Mode",
    hint: "theme",
    keywords: "theme dark light mode appearance color",
    kind: "theme",
  },
  {
    id: "action-resume",
    group: "Actions",
    label: "Download Resume PDF",
    hint: "Gedion-Aschalew-CV.pdf",
    keywords: "cv resume pdf download",
    kind: "resume",
  },
  {
    id: "action-github",
    group: "Actions",
    label: "Open GitHub",
    hint: "jerubal",
    keywords: "github code repo jerubal",
    kind: "github",
  },
  {
    id: "action-telegram",
    group: "Actions",
    label: `Open ${SITE_CONFIG.telegramHandle}`,
    hint: "Telegram",
    keywords: "telegram hacknow11 contact handle",
    kind: "telegram",
  },
  {
    id: "cmd-whoami",
    group: "Console",
    label: "whoami",
    hint: "shell",
    keywords: "whoami bio about identity",
    kind: "shell",
    payload: "whoami",
  },
  {
    id: "cmd-inspect-waf",
    group: "Console",
    label: "inspect waf",
    hint: "shell",
    keywords: "inspect waf proxy architecture dual plane",
    kind: "shell",
    payload: "inspect waf",
  },
  {
    id: "cmd-ls",
    group: "Console",
    label: "ls projects",
    hint: "shell",
    keywords: "ls list projects",
    kind: "shell",
    payload: "ls projects",
  },
  {
    id: "cmd-hire",
    group: "Console",
    label: "sudo hire gedion",
    hint: "shell",
    keywords: "sudo hire contact job role",
    kind: "shell",
    payload: "sudo hire gedion",
  },
];

const GROUP_ORDER: CommandGroup[] = [
  "Navigate",
  "Case Studies",
  "Actions",
  "Console",
];

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand("copy");
    document.body.removeChild(textarea);
  }
}

function renderEntryIcon(entry: CommandEntry, isDark: boolean) {
  switch (entry.kind) {
    case "nav":
      return <ArrowUpRight className="h-4 w-4 text-fg-subtle" aria-hidden="true" />;
    case "project":
      return <ShieldCheck className="h-4 w-4 text-accent" aria-hidden="true" />;
    case "brief":
      return <ClipboardCopy className="h-4 w-4 text-accent" aria-hidden="true" />;
    case "email":
      return <Mail className="h-4 w-4 text-fg-muted" aria-hidden="true" />;
    case "theme":
      return isDark ? (
        <Sun className="h-4 w-4 text-warn" aria-hidden="true" />
      ) : (
        <Moon className="h-4 w-4 text-fg-muted" aria-hidden="true" />
      );
    case "resume":
      return <FileDown className="h-4 w-4 text-fg-muted" aria-hidden="true" />;
    case "github":
      return <FolderGit2 className="h-4 w-4 text-fg-muted" aria-hidden="true" />;
    case "telegram":
      return <Send className="h-4 w-4 text-fg-muted" aria-hidden="true" />;
    case "shell":
      return (
        <Terminal
          className={`h-4 w-4 ${
            entry.id === "cmd-inspect-waf"
              ? "text-accent"
              : entry.id === "cmd-whoami"
                ? "text-warn"
                : entry.id === "cmd-hire"
                  ? "text-danger"
                  : "text-fg-muted"
          }`}
          aria-hidden="true"
        />
      );
  }
}

export function CommandMenuProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [consoleLog, setConsoleLog] = useState<string[] | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);

  const router = useRouter();
  const { resolvedTheme, setTheme } = useTheme();
  const isDark = resolvedTheme !== "light";

  const open = useCallback(() => {
    lastFocusedRef.current = document.activeElement as HTMLElement | null;
    setIsOpen(true);
  }, []);

  const close = useCallback(() => {
    setIsOpen(false);
    setQuery("");
    setActiveIndex(0);
    window.setTimeout(() => lastFocusedRef.current?.focus(), 0);
  }, []);

  const toggle = useCallback(() => {
    if (isOpen) {
      close();
    } else {
      open();
    }
  }, [isOpen, open, close]);

  const showToast = useCallback((message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(null), 2200);
  }, []);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        toggle();
      } else if (e.key === "Escape" && isOpen) {
        e.preventDefault();
        close();
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, toggle, close]);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.setTimeout(() => inputRef.current?.focus(), 20);
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen]);

  const runShellCommand = useCallback(
    (raw: string): boolean => {
      const cmd = raw.trim().toLowerCase();
      if (!cmd) return false;

      if (cmd === "clear") {
        setConsoleLog(null);
        setQuery("");
        return true;
      }

      if (cmd === "help") {
        setConsoleLog([
          "$ help",
          "commands: whoami | ls projects | inspect waf | mrdevem | cat resume | hire | clear",
          "tip: type any section or project name to jump directly.",
        ]);
        return true;
      }

      if (cmd === "whoami") {
        setConsoleLog([
          "$ whoami",
          `${SITE_CONFIG.name} (${SITE_CONFIG.alias}) — ${SITE_CONFIG.location}`,
          "Full-stack engineer, mobile dev, security enthusiast. Interned across PKI, Secure Dev & Cyber Audit at INSA.",
        ]);
        return true;
      }

      if (cmd === "ls projects" || cmd === "ls") {
        setConsoleLog([
          "$ ls -1 /projects",
          ...PROJECTS.map((p) => `${p.index}  ${p.slug}  [${p.status}]`),
        ]);
        return true;
      }

      if (cmd === "inspect waf") {
        setConsoleLog([
          "$ inspect waf --plane dual",
          "edge: Go reverse proxy -> HTTP normalization",
          "inspection: strictly server-side Layer 7 engine (not RASP)",
          "control: Next.js + TypeScript dashboard out-of-band",
        ]);
        return true;
      }

      if (cmd === "mrdevem" || cmd === "@mrdevem") {
        setConsoleLog([
          "$ cat /community/mrdevem",
          "Student cybersecurity Telegram channel (@MrDevEm).",
          "Plain, witty write-ups on red/blue teaming, honeypots, salting, root detection & SSL pinning.",
        ]);
        return true;
      }

      if (cmd === "cat resume" || cmd === "resume") {
        setConsoleLog([
          "$ cat /public/Gedion-Aschalew-CV.pdf",
          "Opening Gedion-Aschalew-CV.pdf (interactive version at /resume).",
        ]);
        window.open(SITE_CONFIG.resumePath, "_blank", "noopener,noreferrer");
        return true;
      }

      if (cmd === "hire" || cmd === "sudo hire" || cmd === "sudo hire gedion") {
        setConsoleLog([
          "$ sudo hire gedion",
          `200 OK — authorization granted. Email copied: ${SITE_CONFIG.email}`,
          "Available for remote & on-site full-stack, mobile, and software engineering roles.",
        ]);
        void copyText(SITE_CONFIG.email);
        showToast("Email copied to clipboard");
        return true;
      }

      return false;
    },
    [showToast]
  );

  function executeEntry(entry: CommandEntry) {
    switch (entry.kind) {
      case "nav":
      case "project":
        close();
        if (entry.payload) router.push(entry.payload);
        break;
      case "brief":
        void copyText(getRecruiterBrief());
        showToast("Recruiter brief copied");
        close();
        break;
      case "email":
        void copyText(SITE_CONFIG.email);
        showToast("Email copied to clipboard");
        close();
        break;
      case "theme":
        setTheme(isDark ? "light" : "dark");
        close();
        break;
      case "resume":
        window.open(SITE_CONFIG.resumePath, "_blank", "noopener,noreferrer");
        close();
        break;
      case "github":
        window.open(SITE_CONFIG.github, "_blank", "noopener,noreferrer");
        close();
        break;
      case "telegram":
        window.open(SITE_CONFIG.telegramUrl, "_blank", "noopener,noreferrer");
        close();
        break;
      case "shell":
        if (entry.payload) runShellCommand(entry.payload);
        break;
    }
  }

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return STATIC_COMMANDS;
    return STATIC_COMMANDS.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [query]);

  const grouped = useMemo(
    () =>
      GROUP_ORDER.map((name) => ({
        name,
        entries: filtered.filter((item) => item.group === name),
      })).filter((g) => g.entries.length > 0),
    [filtered]
  );

  const safeActiveIndex =
    filtered.length > 0 ? Math.min(activeIndex, filtered.length - 1) : 0;

  function handleInputKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (filtered.length > 0) {
        setActiveIndex((prev) => (prev + 1) % filtered.length);
      }
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (filtered.length > 0) {
        setActiveIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
      }
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (runShellCommand(query)) return;
      const selected = filtered[safeActiveIndex];
      if (selected) executeEntry(selected);
    }
  }

  return (
    <CommandMenuContext.Provider value={{ isOpen, open, close, toggle }}>
      {children}

      <AnimatePresence>
        {isOpen ? (
          <div
            className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[12vh]"
            role="dialog"
            aria-modal="true"
            aria-label="Proxy Console command menu"
          >
            <motion.button
              type="button"
              aria-label="Close command menu"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16 }}
              onClick={close}
              className="fixed inset-0 bg-black/55 backdrop-blur-[2px]"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: -10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: -8 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="glass-panel relative z-10 flex w-full max-w-xl flex-col overflow-hidden rounded-2xl border border-border-strong shadow-2xl"
            >
              {/* Header input */}
              <div className="flex items-center gap-3 border-b border-border px-4 py-3.5">
                <Search className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setActiveIndex(0);
                  }}
                  onKeyDown={handleInputKeyDown}
                  placeholder="Jump to a section, project, or type whoami / help..."
                  aria-label="Search commands"
                  className="w-full bg-transparent font-mono text-sm text-fg placeholder:text-fg-subtle focus:outline-none"
                />
                <button
                  type="button"
                  onClick={close}
                  aria-label="Close console"
                  className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-border text-fg-subtle transition-colors hover:border-border-strong hover:text-fg"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>

              {/* Console output */}
              {consoleLog ? (
                <div className="border-b border-border bg-bg-elevated/90 px-4 py-3 font-mono text-xs leading-relaxed">
                  {consoleLog.map((line, i) => (
                    <p
                      key={`${i}-${line}`}
                      className={i === 0 ? "text-accent" : "text-fg-muted"}
                    >
                      {line}
                    </p>
                  ))}
                  <button
                    type="button"
                    onClick={() => setConsoleLog(null)}
                    className="mt-2 text-[11px] text-fg-subtle underline-offset-4 hover:text-fg hover:underline"
                  >
                    clear output
                  </button>
                </div>
              ) : null}

              {/* Command list */}
              <div className="max-h-[55vh] overflow-y-auto px-2 py-2">
                {grouped.length === 0 ? (
                  <div className="px-3 py-8 text-center font-mono text-xs text-fg-subtle">
                    No matching route. Try{" "}
                    <button
                      type="button"
                      onClick={() => {
                        setQuery("help");
                        runShellCommand("help");
                      }}
                      className="text-accent underline underline-offset-4"
                    >
                      help
                    </button>{" "}
                    or{" "}
                    <button
                      type="button"
                      onClick={() => {
                        setQuery("");
                        setActiveIndex(0);
                      }}
                      className="text-fg underline underline-offset-4"
                    >
                      reset
                    </button>
                    .
                  </div>
                ) : (
                  grouped.map((group) => (
                    <div key={group.name} className="mb-2 last:mb-0">
                      <p className="px-3 py-1.5 font-mono text-[10px] tracking-widest text-fg-subtle uppercase">
                        {group.name}
                      </p>
                      <ul>
                        {group.entries.map((entry) => {
                          const flatIndex = filtered.indexOf(entry);
                          const isActive = flatIndex === safeActiveIndex;
                          const displayLabel =
                            entry.kind === "theme"
                              ? isDark
                                ? "Switch to Light Mode"
                                : "Switch to Dark Mode"
                              : entry.label;
                          return (
                            <li key={entry.id}>
                              <button
                                type="button"
                                onMouseEnter={() => setActiveIndex(flatIndex)}
                                onClick={() => executeEntry(entry)}
                                className={`flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                                  isActive
                                    ? "bg-accent-soft text-fg"
                                    : "text-fg-muted hover:bg-bg-elevated/60 hover:text-fg"
                                }`}
                              >
                                <span className="flex min-w-0 items-center gap-2.5">
                                  {renderEntryIcon(entry, isDark)}
                                  <span className="truncate font-medium">
                                    {displayLabel}
                                  </span>
                                </span>
                                {entry.hint ? (
                                  <span className="shrink-0 font-mono text-[11px] text-fg-subtle">
                                    {entry.hint}
                                  </span>
                                ) : null}
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  ))
                )}
              </div>

              {/* Footer hints */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border bg-bg-elevated/50 px-4 py-2 font-mono text-[11px] text-fg-subtle">
                <span className="flex items-center gap-2">
                  <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent" />
                  PROXY CONSOLE
                </span>
                <span className="flex items-center gap-3">
                  <span>↑↓ move</span>
                  <span>↵ run</span>
                  <span>esc close</span>
                </span>
              </div>
            </motion.div>
          </div>
        ) : null}
      </AnimatePresence>

      {/* Subtle toast feedback */}
      <AnimatePresence>
        {toast ? (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            role="status"
            aria-live="polite"
            className="glass-panel fixed right-5 bottom-5 z-50 rounded-lg border border-accent/40 px-3.5 py-2 font-mono text-xs text-accent shadow-lg"
          >
            {toast}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </CommandMenuContext.Provider>
  );
}
