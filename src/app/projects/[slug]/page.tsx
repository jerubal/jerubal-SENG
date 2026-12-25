import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Lock } from "lucide-react";
import { PROJECTS, type ProjectItem } from "@/data/portfolio";
import { ArchitectureDiagram } from "@/components/projects/architecture-diagram";
import { WafJournalSection } from "@/components/sections/waf-journal-section";
import { GlassPanel } from "@/components/ui/glass-panel";

const STATUS_STYLES: Record<
  ProjectItem["statusTone"],
  {
    wrapper: string;
    dot: string;
  }
> = {
  emerald: {
    wrapper: "border-accent/40 bg-accent-soft text-accent",
    dot: "bg-accent",
  },
  amber: {
    wrapper: "border-warn/40 bg-warn-soft text-warn",
    dot: "bg-warn",
  },
  rose: {
    wrapper: "border-danger/40 bg-danger-soft text-danger",
    dot: "bg-danger",
  },
};

export async function generateStaticParams() {
  return PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((item) => item.slug === slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: project.shortTitle,
    description: project.summary,
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
    openGraph: {
      title: `${project.title} — Case Study`,
      description: project.summary,
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} — Case Study`,
      description: project.summary,
    },
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const projectIndex = PROJECTS.findIndex((item) => item.slug === slug);
  if (projectIndex === -1) {
    notFound();
  }

  const project = PROJECTS[projectIndex];
  const prevProject = projectIndex > 0 ? PROJECTS[projectIndex - 1] : null;
  const nextProject =
    projectIndex < PROJECTS.length - 1 ? PROJECTS[projectIndex + 1] : null;
  const statusStyle = STATUS_STYLES[project.statusTone];

  return (
    <article className="pb-16 sm:pb-24">
      {/* Case study header */}
      <header className="grid-backdrop border-b border-border/70">
        <div className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6 sm:py-16 md:px-8">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 rounded-md font-mono text-xs text-fg-muted transition-colors hover:text-accent"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to projects</span>
          </Link>

          <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
            <div className="min-w-0 space-y-4 lg:col-span-8">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="font-mono text-xs text-fg-muted">
                  CASE STUDY {project.index}
                </span>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium ${statusStyle.wrapper}`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${statusStyle.dot}`}
                    aria-hidden="true"
                  />
                  <span>{project.status}</span>
                </span>
                <span className="font-mono text-xs text-fg-muted">
                  {project.category}
                </span>
              </div>

              <h1 className="font-display text-3xl font-semibold tracking-tight text-fg sm:text-4xl lg:text-5xl">
                {project.title}
              </h1>

              <p className="max-w-2xl text-base leading-relaxed text-fg-muted sm:text-lg">
                {project.summary}
              </p>

              {/* Project links */}
              {project.links.length > 0 ? (
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  {project.links.map((link) =>
                    link.href ? (
                      <a
                        key={link.label}
                        href={link.href}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-[#0a0b0d] transition-opacity hover:opacity-90"
                      >
                        <span>{link.label}</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    ) : (
                      <span
                        key={link.label}
                        className="inline-flex items-center gap-2 rounded-lg border border-warn/40 bg-warn-soft px-3.5 py-2 font-mono text-xs font-medium text-warn"
                      >
                        <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{link.label}</span>
                      </span>
                    )
                  )}
                </div>
              ) : null}
            </div>

            {/* Metadata panel */}
            <div className="min-w-0 lg:col-span-4">
              <GlassPanel className="overflow-hidden">
                <dl className="divide-y divide-border/80 font-mono text-xs">
                  <div className="px-5 py-3.5">
                    <dt className="text-fg-muted">Role</dt>
                    <dd className="mt-1 text-fg">{project.role}</dd>
                  </div>
                  <div className="px-5 py-3.5">
                    <dt className="text-fg-muted">Timeframe</dt>
                    <dd className="mt-1 text-fg">{project.timeframe}</dd>
                  </div>
                  <div className="px-5 py-3.5">
                    <dt className="text-fg-muted">Stack</dt>
                    <dd className="mt-2 flex flex-wrap gap-1.5">
                      {project.tech.map((tech) => (
                        <span
                          key={tech}
                          className="rounded border border-border bg-surface-solid/75 px-2 py-0.5 text-[11px] text-fg"
                        >
                          {tech}
                        </span>
                      ))}
                    </dd>
                  </div>
                </dl>
              </GlassPanel>
            </div>
          </div>
        </div>
      </header>

      {/* Main content */}
      <div className="mx-auto max-w-[1280px] space-y-12 px-4 pt-12 sm:space-y-14 sm:px-6 sm:pt-16 md:px-8">
        {/* Overview */}
        <section aria-labelledby="overview-heading" className="max-w-3xl space-y-3">
          <p className="font-mono text-xs font-medium tracking-wider text-accent uppercase">
            01 {"//"} Overview
          </p>
          <h2
            id="overview-heading"
            className="font-display text-2xl font-semibold tracking-tight text-fg"
          >
            Context & purpose
          </h2>
          <p className="text-base leading-relaxed text-fg-muted">
            {project.caseStudy.overview}
          </p>
        </section>

        {/* Architecture Diagram (when present) */}
        {project.caseStudy.architecture ? (
          <section aria-labelledby="architecture-heading" className="space-y-4">
            <div className="space-y-1.5">
              <p className="font-mono text-xs font-medium tracking-wider text-accent uppercase">
                Architecture
              </p>
              <h2
                id="architecture-heading"
                className="font-display text-2xl font-semibold tracking-tight text-fg"
              >
                System topology
              </h2>
            </div>
            <ArchitectureDiagram
              caption={project.caseStudy.architecture.caption}
              nodes={project.caseStudy.architecture.nodes}
              edges={project.caseStudy.architecture.edges}
            />
          </section>
        ) : null}

        {/* Challenge & Approach */}
        <div className="grid gap-6 lg:grid-cols-12">
          <section
            aria-labelledby="challenge-heading"
            className="min-w-0 lg:col-span-5"
          >
            <GlassPanel className="h-full space-y-3 p-6">
              <p className="font-mono text-xs font-medium tracking-wider text-warn uppercase">
                02 {"//"} Challenge
              </p>
              <h2
                id="challenge-heading"
                className="font-display text-xl font-semibold tracking-tight text-fg"
              >
                Core constraint
              </h2>
              <p className="text-sm leading-relaxed text-fg-muted sm:text-base">
                {project.caseStudy.challenge}
              </p>
            </GlassPanel>
          </section>

          <section
            aria-labelledby="approach-heading"
            className="min-w-0 lg:col-span-7"
          >
            <GlassPanel className="h-full space-y-4 p-6">
              <p className="font-mono text-xs font-medium tracking-wider text-accent uppercase">
                03 {"//"} Approach
              </p>
              <h2
                id="approach-heading"
                className="font-display text-xl font-semibold tracking-tight text-fg"
              >
                How it was built
              </h2>
              <ol className="space-y-3 text-sm leading-relaxed text-fg-muted sm:text-base">
                {project.caseStudy.approach.map((step, idx) => (
                  <li key={idx} className="flex gap-3">
                    <span className="shrink-0 font-mono text-xs font-semibold text-accent tabular-nums">
                      0{idx + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </GlassPanel>
          </section>
        </div>

        {/* Outcome */}
        <section aria-labelledby="outcome-heading" className="max-w-3xl space-y-3">
          <p className="font-mono text-xs font-medium tracking-wider text-accent uppercase">
            04 {"//"} Outcome
          </p>
          <h2
            id="outcome-heading"
            className="font-display text-2xl font-semibold tracking-tight text-fg"
          >
            Current state
          </h2>
          <p className="text-base leading-relaxed text-fg-muted">
            {project.caseStudy.outcome}
          </p>
          {project.links.some((link) => link.note) ? (
            <div className="space-y-1.5 pt-2">
              {project.links
                .filter((link) => link.note)
                .map((link) => (
                  <p
                    key={link.label}
                    className="font-mono text-xs text-fg-muted"
                  >
                    Note: {link.note}
                  </p>
                ))}
            </div>
          ) : null}
        </section>

        {/* Field Notes */}
        {project.caseStudy.fieldNotes.length > 0 ? (
          <section aria-labelledby="field-notes-heading" className="space-y-4">
            <div className="space-y-1.5">
              <p className="font-mono text-xs font-medium tracking-wider text-accent uppercase">
                05 {"//"} Field Notes
              </p>
              <h2
                id="field-notes-heading"
                className="font-display text-2xl font-semibold tracking-tight text-fg"
              >
                Engineering trade-offs & lessons
              </h2>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              {project.caseStudy.fieldNotes.map((note) => (
                <GlassPanel
                  key={note.id}
                  className="min-w-0 space-y-2.5 p-5 sm:p-6"
                >
                  <h3 className="font-display text-lg font-semibold text-fg">
                    {note.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-fg-muted">
                    {note.body}
                  </p>
                </GlassPanel>
              ))}
            </div>
          </section>
        ) : null}

        {/* WAF Build Journal (shown specifically on the Layer 7 WAF case study) */}
        {project.slug === "layer-7-waf" ? <WafJournalSection /> : null}

        {/* Previous / Next Navigation */}
        <nav
          aria-label="Case study pagination"
          className="grid gap-4 border-t border-border pt-10 sm:grid-cols-2"
        >
          {prevProject ? (
            <Link
              href={`/projects/${prevProject.slug}`}
              className="glass-panel group flex min-w-0 flex-col gap-1.5 rounded-xl border border-border p-5 transition-colors hover:border-accent/50"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-fg-muted group-hover:text-accent">
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Previous · {prevProject.index}</span>
              </span>
              <span className="truncate font-display text-lg font-semibold text-fg">
                {prevProject.shortTitle}
              </span>
            </Link>
          ) : (
            <Link
              href="/#projects"
              className="glass-panel group flex min-w-0 flex-col gap-1.5 rounded-xl border border-border p-5 transition-colors hover:border-accent/50"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-fg-muted group-hover:text-accent">
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Index</span>
              </span>
              <span className="truncate font-display text-lg font-semibold text-fg">
                All projects
              </span>
            </Link>
          )}

          {nextProject ? (
            <Link
              href={`/projects/${nextProject.slug}`}
              className="glass-panel group flex min-w-0 flex-col gap-1.5 rounded-xl border border-border p-5 text-left transition-colors hover:border-accent/50 sm:items-end sm:text-right"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-fg-muted group-hover:text-accent">
                <span>Next · {nextProject.index}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <span className="truncate font-display text-lg font-semibold text-fg">
                {nextProject.shortTitle}
              </span>
            </Link>
          ) : (
            <Link
              href="/#projects"
              className="glass-panel group flex min-w-0 flex-col gap-1.5 rounded-xl border border-border p-5 text-left transition-colors hover:border-accent/50 sm:items-end sm:text-right"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-fg-muted group-hover:text-accent">
                <span>Back to</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <span className="truncate font-display text-lg font-semibold text-fg">
                All projects
              </span>
            </Link>
          )}
        </nav>
      </div>
    </article>
  );
}
