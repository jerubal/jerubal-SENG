"use client";

import Link from "next/link";
import { ArrowRight, GitBranch, ShieldCheck } from "lucide-react";
import {
  NAV_ITEMS,
  PROJECTS,
  SITE_CONFIG,
  type ProjectItem,
} from "@/data/portfolio";
import { useUiMode } from "@/components/providers/ui-mode-provider";
import { SectionHeading } from "@/components/ui/section-heading";

const STATUS_STYLES: Record<
  ProjectItem["statusTone"],
  {
    wrapper: string;
    dot: string;
    verdict: string;
  }
> = {
  emerald: {
    wrapper: "border-accent/40 bg-accent-soft text-accent",
    dot: "bg-accent",
    verdict: "VALID",
  },
  amber: {
    wrapper: "border-warn/40 bg-warn-soft text-warn",
    dot: "bg-warn",
    verdict: "INTERNAL",
  },
  rose: {
    wrapper: "border-danger/40 bg-danger-soft text-danger",
    dot: "bg-danger",
    verdict: "ALERT",
  },
};

function StatusBadge({
  status,
  tone,
}: {
  status: string;
  tone: ProjectItem["statusTone"];
}) {
  const styles = STATUS_STYLES[tone];
  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium ${styles.wrapper}`}
    >
      <span
        className={`h-1.5 w-1.5 shrink-0 rounded-full ${styles.dot}`}
        aria-hidden="true"
      />
      <span>{status}</span>
    </span>
  );
}

const FEATURED_SLUGS = new Set([
  "layer-7-waf",
  "pki-certificate-management",
  "rl-android-security-pipeline",
]);

export function ProjectsSection() {
  const { viewMode, copy } = useUiMode();
  const nav = NAV_ITEMS.find((item) => item.id === "projects")!;
  const primaryProject = PROJECTS.find((p) => p.slug === "layer-7-waf");
  const secondaryFeatured = PROJECTS.filter(
    (p) => FEATURED_SLUGS.has(p.slug) && p.slug !== "layer-7-waf"
  );
  const compactProjects = PROJECTS.filter((p) => !FEATURED_SLUGS.has(p.slug));

  const renderCertificateHeader = (project: ProjectItem) => (
    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/80 bg-bg-elevated/55 px-5 py-2.5 font-mono text-[11px]">
      <span className="inline-flex min-w-0 items-center gap-2 text-fg-muted">
        <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />
        <span className="truncate font-semibold tracking-wider text-fg uppercase">
          {viewMode === "engineer"
            ? `CERT · ${project.index}`
            : project.index}
        </span>
        {viewMode === "engineer" ? (
          <span className="hidden text-fg-muted sm:inline">
            · {copy.issuedBy}: {SITE_CONFIG.alias}
          </span>
        ) : null}
      </span>
      <StatusBadge status={project.status} tone={project.statusTone} />
    </div>
  );

  return (
    <section
      id={nav.id}
      aria-labelledby="projects-heading"
      className="scroll-mt-28 xl:scroll-mt-20 border-b border-border/70 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 md:px-8">
        <SectionHeading
          index={nav.index}
          label={copy.nav.projects}
          title={copy.projectsTitle}
          meta={`${PROJECTS.length} certificates`}
          headingId="projects-heading"
        />

        <div className="space-y-5">
          {/* Primary certificate card: Layer 7 WAF */}
          {primaryProject ? (
            <article className="glass-panel min-w-0 overflow-hidden rounded-2xl border border-border-strong/80 transition-colors hover:border-accent/55">
              {renderCertificateHeader(primaryProject)}

              <div className="grid lg:grid-cols-[minmax(0,1.45fr)_minmax(280px,0.75fr)]">
                <div className="flex min-w-0 flex-col justify-between gap-6 p-6 sm:p-7">
                  <div className="space-y-4">
                    <p className="font-mono text-xs text-fg-muted">
                      {primaryProject.category}
                    </p>

                    <div className="space-y-2.5">
                      <h3 className="font-display text-2xl font-semibold tracking-tight text-fg sm:text-3xl">
                        {primaryProject.title}
                      </h3>
                      <p className="max-w-2xl text-base leading-relaxed text-fg-muted">
                        {primaryProject.summary}
                      </p>
                    </div>

                    <ul
                      aria-label={`${primaryProject.shortTitle} technologies`}
                      className="flex flex-wrap gap-2"
                    >
                      {primaryProject.tech.map((tech) => (
                        <li
                          key={tech}
                          className="rounded-md border border-border bg-surface-solid/75 px-2.5 py-1 font-mono text-xs text-fg"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border/80 pt-5">
                    <p className="font-mono text-xs text-fg-muted">
                      {copy.issuedBy}:{" "}
                      <span className="text-fg">{SITE_CONFIG.name}</span>
                    </p>
                    <Link
                      href={`/projects/${primaryProject.slug}`}
                      aria-label={`${copy.verify} — ${copy.caseStudy}: ${primaryProject.title}`}
                      className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-[#0a0b0d] transition-opacity hover:opacity-90"
                    >
                      <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                      <span>{copy.verify}</span>
                      <span className="font-mono text-[11px] opacity-80">
                        · {copy.caseStudy}
                      </span>
                    </Link>
                  </div>
                </div>

                <div className="flex min-w-0 flex-col justify-between gap-5 border-t border-border bg-bg-elevated/40 p-6 sm:p-7 lg:border-t-0 lg:border-l">
                  <dl className="space-y-3.5 font-mono text-xs">
                    <div>
                      <dt className="text-fg-muted">{copy.roleLabel}</dt>
                      <dd className="mt-1 text-fg">{primaryProject.role}</dd>
                    </div>
                    <div>
                      <dt className="text-fg-muted">{copy.dateLabel}</dt>
                      <dd className="mt-1 text-fg">
                        {primaryProject.timeframe}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-fg-muted">Subject ID</dt>
                      <dd className="mt-1 break-all text-fg">
                        CN={primaryProject.slug}
                      </dd>
                    </div>
                    {viewMode === "engineer" &&
                    primaryProject.caseStudy.architecture ? (
                      <div>
                        <dt className="text-fg-muted">Topology</dt>
                        <dd className="mt-1 inline-flex items-center gap-1.5 text-accent">
                          <GitBranch
                            className="h-3.5 w-3.5 shrink-0"
                            aria-hidden="true"
                          />
                          <span>Living diagram</span>
                        </dd>
                      </div>
                    ) : null}
                  </dl>
                </div>
              </div>
            </article>
          ) : null}

          {/* Two large certificate cards: PKI & Android Pipeline */}
          <div className="grid gap-5 md:grid-cols-2">
            {secondaryFeatured.map((project) => (
              <article
                key={project.slug}
                className="glass-panel flex min-w-0 flex-col overflow-hidden rounded-2xl border border-border-strong/75 transition-colors hover:border-accent/55"
              >
                {renderCertificateHeader(project)}

                <div className="flex flex-1 flex-col justify-between gap-6 p-5 sm:p-6">
                  <div className="space-y-3.5">
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-fg-muted">
                      <span>{project.category}</span>
                      {viewMode === "engineer" &&
                      project.caseStudy.architecture ? (
                        <span className="inline-flex items-center gap-1 text-accent">
                          <GitBranch className="h-3 w-3" aria-hidden="true" />
                          <span>Living diagram</span>
                        </span>
                      ) : null}
                    </div>

                    <div className="space-y-2">
                      <h3 className="font-display text-xl font-semibold tracking-tight text-fg sm:text-2xl">
                        {project.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-fg-muted sm:text-base">
                        {project.summary}
                      </p>
                    </div>

                    <dl className="grid grid-cols-1 gap-2 rounded-lg border border-border/80 bg-bg-elevated/40 p-3 font-mono text-[11px] sm:grid-cols-2">
                      <div className="min-w-0">
                        <dt className="text-fg-muted">{copy.roleLabel}</dt>
                        <dd className="mt-0.5 truncate text-fg">
                          {project.role}
                        </dd>
                      </div>
                      <div className="min-w-0">
                        <dt className="text-fg-muted">{copy.dateLabel}</dt>
                        <dd className="mt-0.5 truncate text-fg">
                          {project.timeframe}
                        </dd>
                      </div>
                    </dl>

                    <ul
                      aria-label={`${project.shortTitle} technologies`}
                      className="flex flex-wrap gap-1.5"
                    >
                      {project.tech.map((tech) => (
                        <li
                          key={tech}
                          className="rounded-md border border-border bg-surface-solid/75 px-2.5 py-1 font-mono text-[11px] text-fg"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border/80 pt-4">
                    <span className="font-mono text-[11px] text-fg-muted">
                      {copy.issuedBy}:{" "}
                      <span className="text-fg">{SITE_CONFIG.alias}</span>
                    </span>
                    <Link
                      href={`/projects/${project.slug}`}
                      aria-label={`${copy.verify} — ${copy.caseStudy}: ${project.title}`}
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-border-strong bg-surface-solid px-3.5 py-2 text-xs font-semibold text-fg transition-colors hover:border-accent/60 hover:text-accent"
                    >
                      <ShieldCheck className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                      <span>{copy.verify}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Two smaller certificate cards */}
          <div className="grid gap-4 md:grid-cols-2">
            {compactProjects.map((project) => (
              <article
                key={project.slug}
                className="glass-panel flex min-w-0 flex-col overflow-hidden rounded-xl border border-border transition-colors hover:border-accent/45"
              >
                {renderCertificateHeader(project)}

                <div className="flex flex-1 flex-col justify-between gap-5 p-5">
                  <div className="space-y-2.5">
                    <p className="font-mono text-[11px] text-fg-muted">
                      {project.category} · {project.timeframe}
                    </p>
                    <h3 className="font-display text-lg font-semibold tracking-tight text-fg">
                      {project.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-fg-muted">
                      {project.summary}
                    </p>
                    <ul
                      aria-label={`${project.shortTitle} technologies`}
                      className="flex flex-wrap gap-1.5 pt-1"
                    >
                      {project.tech.map((tech) => (
                        <li
                          key={tech}
                          className="rounded border border-border bg-bg-elevated/60 px-2 py-0.5 font-mono text-[11px] text-fg-muted"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border/70 pt-3.5">
                    <span className="font-mono text-[11px] text-fg-muted">
                      {project.role}
                    </span>
                    <Link
                      href={`/projects/${project.slug}`}
                      aria-label={`${copy.verify} — ${copy.caseStudy}: ${project.title}`}
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-md font-mono text-xs font-medium text-accent transition-opacity hover:opacity-80"
                    >
                      <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{copy.verify}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
