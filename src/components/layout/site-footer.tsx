"use client";

import Link from "next/link";
import { Mail, Send, Terminal } from "lucide-react";
import { SITE_CONFIG } from "@/data/portfolio";
import { CopyBriefButton } from "@/components/ui/copy-brief-button";
import { useCommandMenu } from "@/components/ui/command-menu";
import { LiveClock } from "@/components/ui/live-clock";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/social-icons";

export function SiteFooter() {
  const { open } = useCommandMenu();

  return (
    <footer className="border-t border-border bg-bg/90 print:hidden">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between md:px-8">
        <div className="min-w-0 space-y-2">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="font-display text-sm font-semibold text-fg">
              {SITE_CONFIG.name}{" "}
              <span className="font-mono text-xs font-normal text-fg-muted">
                ({SITE_CONFIG.alias})
              </span>
            </span>
            <LiveClock />
          </div>
          <p className="font-mono text-xs text-fg-muted">
            {SITE_CONFIG.location} · {SITE_CONFIG.availability}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <CopyBriefButton variant="subtle" />

          <span className="hidden text-border-strong sm:inline" aria-hidden="true">
            |
          </span>

          <button
            type="button"
            onClick={open}
            className="inline-flex items-center gap-1.5 rounded-md font-mono text-xs text-fg-muted transition-colors hover:text-accent"
          >
            <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Ctrl/Cmd + K</span>
          </button>

          <span className="hidden text-border-strong sm:inline" aria-hidden="true">
            |
          </span>

          <div className="flex items-center gap-1.5">
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              aria-label="Email Gedion"
              className="rounded-md p-2 text-fg-muted transition-colors hover:bg-bg-elevated hover:text-fg"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={SITE_CONFIG.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
              className="rounded-md p-2 text-fg-muted transition-colors hover:bg-bg-elevated hover:text-fg"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>
            <a
              href={SITE_CONFIG.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile"
              className="rounded-md p-2 text-fg-muted transition-colors hover:bg-bg-elevated hover:text-fg"
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>
            <a
              href={SITE_CONFIG.telegramUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`${SITE_CONFIG.telegramHandle} on Telegram`}
              className="rounded-md p-2 text-fg-muted transition-colors hover:bg-bg-elevated hover:text-fg"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-border/60">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-2 px-4 py-4 font-mono text-[11px] text-fg-muted sm:px-6 md:px-8">
          <span>© {SITE_CONFIG.copyrightYear} {SITE_CONFIG.name}</span>
          <Link
            href="/#contact"
            className="rounded-sm transition-colors hover:text-accent"
          >
            no trackers · no cookie banners
          </Link>
        </div>
      </div>
    </footer>
  );
}
