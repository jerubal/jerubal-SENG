"use client";

import { ArrowUpRight, Mail, MapPin, Send } from "lucide-react";
import { NAV_ITEMS, SITE_CONFIG } from "@/data/portfolio";
import { useUiMode } from "@/components/providers/ui-mode-provider";
import { CopyBriefButton } from "@/components/ui/copy-brief-button";
import { CopyEmailButton } from "@/components/ui/copy-email-button";
import { GlassPanel } from "@/components/ui/glass-panel";
import { LiveClock } from "@/components/ui/live-clock";
import { SectionHeading } from "@/components/ui/section-heading";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/social-icons";

export function ContactSection() {
  const { copy } = useUiMode();
  const nav = NAV_ITEMS.find((item) => item.id === "contact")!;

  const channels = [
    {
      label: "Telegram",
      value: SITE_CONFIG.telegramHandle,
      href: SITE_CONFIG.telegramUrl,
      Icon: Send,
    },
    {
      label: "LinkedIn",
      value: "in/YirubAl",
      href: SITE_CONFIG.linkedin,
      Icon: LinkedInIcon,
    },
    {
      label: "GitHub",
      value: "github.com/jerubal",
      href: SITE_CONFIG.github,
      Icon: GitHubIcon,
    },
  ];

  return (
    <section
      id={nav.id}
      aria-labelledby="contact-heading"
      className="scroll-mt-28 xl:scroll-mt-20 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 md:px-8">
        <SectionHeading
          index={nav.index}
          label={copy.nav.contact}
          title={copy.contactTitle}
          meta={copy.packetStates.allowed}
          headingId="contact-heading"
        />

        <GlassPanel className="grid min-w-0 overflow-hidden rounded-2xl border border-border-strong/70 lg:grid-cols-12">
          <div className="flex min-w-0 flex-col justify-between gap-6 p-6 sm:p-8 lg:col-span-5">
            <div className="space-y-4">
              <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-accent/35 bg-accent-soft px-3 py-1 font-mono text-[11px] font-medium text-accent">
                <span
                  className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                  aria-hidden="true"
                />
                <span className="truncate">{copy.availability}</span>
              </div>

              <h3 className="font-display text-2xl font-semibold tracking-tight text-fg">
                {copy.tagline}
              </h3>

              <p className="text-sm leading-relaxed text-fg-muted">
                {copy.contactNote}
              </p>
            </div>

            <div className="space-y-3 border-t border-border/80 pt-5">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs text-fg-muted">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin
                    className="h-3.5 w-3.5 text-fg-subtle"
                    aria-hidden="true"
                  />
                  <span>{SITE_CONFIG.location}</span>
                </span>
                <LiveClock />
              </div>
              <CopyBriefButton />
            </div>
          </div>

          <div className="divide-y divide-border border-t border-border bg-bg-elevated/45 lg:col-span-7 lg:border-t-0 lg:border-l">
            {/* Primary email row */}
            <div className="flex min-w-0 flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
              <div className="flex min-w-0 items-center gap-3">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-accent/35 bg-accent-soft text-accent">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-[11px] tracking-wider text-fg-muted uppercase">
                    {copy.emailAction}
                  </p>
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="block truncate font-mono text-sm font-medium text-fg transition-colors hover:text-accent"
                  >
                    {SITE_CONFIG.email}
                  </a>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <CopyEmailButton />
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-3.5 py-2 text-xs font-semibold text-[#0a0b0d] transition-opacity hover:opacity-90"
                >
                  <span>{copy.emailAction}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* External channels */}
            {channels.map((channel) => {
              const Icon = channel.Icon;
              return (
                <a
                  key={channel.label}
                  href={channel.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex min-w-0 items-center justify-between gap-4 p-5 transition-colors hover:bg-surface-solid/50 sm:p-6"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-surface-solid/80 text-fg-muted transition-colors group-hover:border-accent/40 group-hover:text-accent">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-mono text-[11px] tracking-wider text-fg-muted uppercase">
                        {channel.label}
                      </p>
                      <p className="truncate font-mono text-sm font-medium text-fg">
                        {channel.value}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-fg-muted transition-colors group-hover:text-accent"
                    aria-hidden="true"
                  />
                </a>
              );
            })}
          </div>
        </GlassPanel>
      </div>
    </section>
  );
}
