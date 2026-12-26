import type { Metadata } from "next";
import {
  EXPERIENCE_ITEMS,
  PROJECTS,
  SITE_CONFIG,
  SKILL_GROUPS,
} from "@/data/portfolio";
import { ResumeToolbar } from "@/components/resume/resume-toolbar";

export const metadata: Metadata = {
  title: "CV / Resume",
  description: `Curriculum Vitae of ${SITE_CONFIG.name} (${SITE_CONFIG.alias}) — ${SITE_CONFIG.shortRole}.`,
  alternates: {
    canonical: "/resume",
  },
};

function cleanHost(url: string) {
  return url.replace(/^https?:\/\//, "").replace(/\/$/, "");
}

const EXPERIENCE_ENTRY = EXPERIENCE_ITEMS.find(
  (item) => item.type === "Experience"
);
const EDUCATION_ENTRY = EXPERIENCE_ITEMS.find(
  (item) => item.type === "Education"
);
const COMMUNITY_ENTRY = EXPERIENCE_ITEMS.find(
  (item) => item.type === "Community"
);

const PROJECT_HIGHLIGHTS: Record<string, string[]> = {
  "layer-7-waf": [
    "Architecting a strictly server-side Layer 7 WAF in Go with a dual-plane design separating fast reverse-proxy inspection from an out-of-band Next.js control plane.",
    "Modeled deterministic HTTP normalization, rule evaluation, and upstream forwarding stages to keep protection language-agnostic and isolate origin services.",
  ],
  "pki-certificate-management": [
    "Implemented RSA, EC, and EdDSA key generation with X.509 issuance, renewal, and revocation (CRL/OCSP) backed by SoftHSM2 PKCS#11 key isolation.",
    "Integrated Keycloak OIDC/RBAC and encrypted audit logging across requester, officer, and auditor operator workflows.",
  ],
  "rl-android-security-pipeline": [
    "Unified MobSF static scanning, SootUp call-graph vectorization, and Frida runtime hooks inside a Python Reinforcement Learning loop to cut false positives.",
  ],
  "multi-translation-reading-platform": [
    "Engineered a Dockerized PostgreSQL full-text search platform supporting multiple translations, bookmarks, highlights, progress sync, and Web Push alerts.",
  ],
  "bilingual-secure-auth-app": [
    "Built an offline-first mobile auth app pairing AES-encrypted SQFlite persistence with platform keychain/keystore storage and full English/Amharic UX.",
  ],
};

function SectionLabel({ index, title }: { index: string; title: string }) {
  return (
    <div className="mb-2.5 flex items-center gap-2 border-b border-[#e4e7ec] pb-1">
      <span className="font-mono text-[9.5px] font-semibold tracking-wider text-[#059669]">
        {index}
      </span>
      <h2 className="font-display text-[11px] font-bold tracking-[0.12em] text-[#0f172a] uppercase">
        {title}
      </h2>
    </div>
  );
}

export default function ResumePage() {
  const siteHost = cleanHost(SITE_CONFIG.url);
  const githubDisplay = cleanHost(SITE_CONFIG.github);
  const linkedinDisplay = cleanHost(SITE_CONFIG.linkedin);
  const telegramDisplay = cleanHost(SITE_CONFIG.telegramUrl);

  return (
    <div className="resume-page-shell grid-backdrop min-h-[calc(100vh-4rem)] px-4 py-8 sm:px-6 sm:py-10 md:px-8">
      <ResumeToolbar />

      {/* A4 Executive CV Sheet — intentionally light paper surface on screen and print */}
      <article
        aria-label={`Curriculum Vitae of ${SITE_CONFIG.name}`}
        className="resume-sheet mx-auto flex w-full max-w-[210mm] flex-col overflow-hidden rounded-xl border border-[#d6dbe0] bg-white text-[#181f2a] shadow-[0_24px_70px_-20px_rgba(0,0,0,0.45)] sm:min-h-[297mm]"
      >
        {/* Top brand rule */}
        <div className="h-[4px] w-full bg-[#059669]" aria-hidden="true" />

        <div className="flex flex-1 flex-col px-7 py-6 sm:px-[13mm] sm:py-[10mm]">
          {/* Header */}
          <header className="border-b border-[#e4e7ec] pb-4">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
              <div className="min-w-0">
                <div className="flex flex-wrap items-baseline gap-2.5">
                  <h1 className="font-display text-[28px] leading-none font-bold tracking-tight text-[#0b1220]">
                    {SITE_CONFIG.name}
                  </h1>
                  <span className="font-mono text-[11px] font-medium text-[#64748b]">
                    ({SITE_CONFIG.alias})
                  </span>
                </div>
                <p className="mt-1.5 text-[12px] font-semibold tracking-[0.01em] text-[#059669]">
                  Full-Stack Software Engineer · Mobile Developer · AppSec Builder
                </p>
              </div>

              <div className="shrink-0 sm:text-right">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#a7f3d0] bg-[#ecfdf5] px-2.5 py-0.5 font-mono text-[9.5px] font-semibold tracking-wider text-[#047857] uppercase">
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-[#059669]"
                    aria-hidden="true"
                  />
                  Open to Remote &amp; On-Site
                </span>
                <p className="mt-1.5 font-mono text-[9.5px] text-[#64748b]">
                  {SITE_CONFIG.location} · {SITE_CONFIG.timezoneLabel}
                </p>
              </div>
            </div>

            {/* Contact strip */}
            <div className="mt-3.5 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[9.5px] text-[#334155]">
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="transition-colors hover:text-[#059669]"
              >
                {SITE_CONFIG.email}
              </a>
              <span className="text-[#cbd5e1]" aria-hidden="true">
                /
              </span>
              <a
                href={SITE_CONFIG.github}
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-[#059669]"
              >
                {githubDisplay}
              </a>
              <span className="text-[#cbd5e1]" aria-hidden="true">
                /
              </span>
              <a
                href={SITE_CONFIG.linkedin}
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-[#059669]"
              >
                {linkedinDisplay}
              </a>
              <span className="text-[#cbd5e1]" aria-hidden="true">
                /
              </span>
              <a
                href={SITE_CONFIG.telegramUrl}
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-[#059669]"
              >
                {telegramDisplay}
              </a>
              <span className="text-[#cbd5e1]" aria-hidden="true">
                /
              </span>
              <a
                href={SITE_CONFIG.url}
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-[#059669]"
              >
                {siteHost}
              </a>
            </div>
          </header>

          {/* 01 Profile */}
          <section className="mt-4">
            <SectionLabel index="01" title="Profile" />
            <p className="text-[10.8px] leading-[1.55] text-[#334155]">
              Final-year Software Engineering student building fast, security-minded
              web and mobile applications with{" "}
              <strong className="font-semibold text-[#0f172a]">
                Next.js, TypeScript, Go, Spring Boot, and Flutter
              </strong>
              . Brings hands-on enterprise security experience from Ethiopia&apos;s
              Information Network Security Administration (INSA) spanning PKI/X.509
              lifecycle tooling, cross-platform mTLS deployment, and cyber audit—pairing
              systems-level discipline with clear technical writing.
            </p>
          </section>

          {/* 02 Experience */}
          {EXPERIENCE_ENTRY ? (
            <section className="mt-4">
              <SectionLabel index="02" title="Experience" />
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-[11.5px] font-bold text-[#0f172a]">
                    {EXPERIENCE_ENTRY.role}
                  </h3>
                  <span className="font-mono text-[9.5px] font-medium text-[#475569] tabular-nums">
                    {EXPERIENCE_ENTRY.period}
                  </span>
                </div>
                <p className="mt-0.5 text-[10.2px] font-medium text-[#059669]">
                  {EXPERIENCE_ENTRY.organization}
                  {EXPERIENCE_ENTRY.location
                    ? ` · ${EXPERIENCE_ENTRY.location}`
                    : ""}
                </p>
                <ul className="mt-2 space-y-1.5 text-[10.4px] leading-[1.48] text-[#334155]">
                  {EXPERIENCE_ENTRY.highlights.map((bullet, idx) => (
                    <li key={idx} className="flex gap-2">
                      <span
                        aria-hidden="true"
                        className="mt-[6px] h-[4px] w-[4px] shrink-0 rounded-full bg-[#059669]"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          ) : null}

          {/* 03 Selected Projects */}
          <section className="mt-4">
            <SectionLabel index="03" title="Selected Projects" />
            <div className="space-y-3">
              {PROJECTS.map((project) => {
                const bullets = PROJECT_HIGHLIGHTS[project.slug] ?? [
                  project.summary,
                ];
                return (
                  <div key={project.slug}>
                    <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                      <div className="flex min-w-0 flex-wrap items-baseline gap-x-2">
                        <h3 className="text-[11px] font-bold text-[#0f172a]">
                          {project.title}
                        </h3>
                        <span className="text-[9.5px] font-medium text-[#64748b]">
                          {project.role} · {project.status}
                        </span>
                      </div>
                      <span className="shrink-0 font-mono text-[8.8px] text-[#047857]">
                        {project.tech.join(" · ")}
                      </span>
                    </div>
                    <ul className="mt-1 space-y-1 text-[10.1px] leading-[1.44] text-[#334155]">
                      {bullets.map((line, idx) => (
                        <li key={idx} className="flex gap-2">
                          <span
                            aria-hidden="true"
                            className="mt-[5.5px] h-[3.5px] w-[3.5px] shrink-0 rounded-full bg-[#94a3b8]"
                          />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </section>

          {/* 04 Technical Skills */}
          <section className="mt-4">
            <SectionLabel index="04" title="Technical Skills" />
            <div className="grid grid-cols-1 gap-2 rounded-lg border border-[#e4e7ec] bg-[#f8fafc] p-3 sm:grid-cols-2">
              {SKILL_GROUPS.map((group) => (
                <div key={group.id} className="min-w-0">
                  <p className="font-mono text-[9px] font-semibold tracking-wider text-[#047857] uppercase">
                    {group.title}
                  </p>
                  <p className="mt-0.5 text-[9.8px] leading-[1.42] text-[#334155]">
                    {group.skills.join(", ")}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* 05 Education & Community */}
          <section className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {EDUCATION_ENTRY ? (
              <div className="min-w-0">
                <SectionLabel index="05" title="Education" />
                <h3 className="text-[10.8px] font-bold text-[#0f172a]">
                  {EDUCATION_ENTRY.role}
                </h3>
                <p className="mt-0.5 text-[10px] font-medium text-[#059669]">
                  {EDUCATION_ENTRY.organization}
                </p>
                <p className="mt-1 text-[9.8px] leading-[1.45] text-[#475569]">
                  {EDUCATION_ENTRY.highlights[0]}
                </p>
              </div>
            ) : null}

            {COMMUNITY_ENTRY ? (
              <div className="min-w-0">
                <SectionLabel index="06" title="Community & Writing" />
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="text-[10.8px] font-bold text-[#0f172a]">
                    {COMMUNITY_ENTRY.role}
                  </h3>
                  <span className="shrink-0 font-mono text-[9px] text-[#64748b] tabular-nums">
                    {COMMUNITY_ENTRY.period}
                  </span>
                </div>
                <p className="mt-0.5 text-[10px] font-medium text-[#059669]">
                  {COMMUNITY_ENTRY.organization}
                </p>
                <p className="mt-1 text-[9.8px] leading-[1.45] text-[#475569]">
                  {COMMUNITY_ENTRY.highlights[1]}
                </p>
              </div>
            ) : null}
          </section>

          {/* Bottom document bar */}
          <footer className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-[#e4e7ec] pt-3 font-mono text-[8.8px] text-[#64748b]">
            <span>Languages: English · Amharic</span>
            <span>
              Case studies &amp; architecture diagrams:{" "}
              <a
                href={SITE_CONFIG.url}
                target="_blank"
                rel="noreferrer"
                className="font-medium text-[#047857] hover:underline"
              >
                {siteHost}
              </a>
            </span>
          </footer>
        </div>
      </article>
    </div>
  );
}
