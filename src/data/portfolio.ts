export interface ArchitectureNode {
  id: string;
  label: string;
  subtitle: string;
  plane: "edge" | "inspection" | "control" | "data";
  role: string;
  detail: string;
  x: number;
  y: number;
}

export interface ArchitectureEdge {
  from: string;
  to: string;
  label?: string;
}

export interface FieldNote {
  id: string;
  title: string;
  body: string;
}

export interface ProjectItem {
  slug: string;
  index: string;
  title: string;
  shortTitle: string;
  category: string;
  status: string;
  statusTone: "emerald" | "amber" | "rose";
  summary: string;
  role: string;
  timeframe: string;
  tech: string[];
  featured?: boolean;
  layoutHint: "full" | "wide" | "narrow";
  links: {
    label: string;
    href?: string;
    note?: string;
  }[];
  caseStudy: {
    overview: string;
    challenge: string;
    approach: string[];
    outcome: string;
    architecture?: {
      caption: string;
      nodes: ArchitectureNode[];
      edges: ArchitectureEdge[];
    };
    fieldNotes: FieldNote[];
  };
}

export interface SkillGroup {
  id: string;
  code: string;
  title: string;
  description: string;
  skills: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  type: "Experience" | "Community" | "Education";
  location?: string;
  highlights: string[];
  tags: string[];
}

export interface SimulatedProbe {
  id: string;
  label: string;
  method: "GET" | "POST";
  path: string;
  header: string;
  verdict: "ALLOW" | "INSPECT" | "BLOCK";
  statusCode: number;
  ruleId: string;
  plane: string;
  reason: string;
  latencyLabel: string;
  matchedPattern?: string;
  plainExplanation?: string;
}

export interface BuildJournalEntry {
  id: string;
  index: string;
  tag: string;
  status: "Active" | "Design Note" | "Planned";
  title: string;
  broke: string;
  fixed: string;
  learned: string;
}

export type Locale = "en" | "am";

export const SITE_CONFIG = {
  /** Update this single constant once you attach a custom domain. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://yirubal.vercel.app",
  name: "Gedion Aschalew",
  alias: "Yirubal",
  initials: "GA",
  shortRole: "Full-Stack Software Engineer",
  role: "Full-Stack Software Engineer, Mobile Developer & Cybersecurity Enthusiast",
  tagline: "Building secure, fast web & mobile systems.",
  location: "Mekelle, Ethiopia",
  timezone: "Africa/Addis_Ababa",
  timezoneLabel: "EAT (UTC+3)",
  availability: "Open to remote & on-site engineering roles",
  email: "yirubal117@gmail.com",
  github: "https://github.com/jerubal",
  linkedin: "https://linkedin.com/in/YirubAl",
  telegramHandle: "@hacknow11",
  telegramUrl: "https://t.me/hacknow11",
  resumePath: "/Gedion-Aschalew-CV.pdf",
  metaTitle: "Gedion Aschalew (Yirubal) — Full-Stack Engineer & Security Builder",
  metaDescription:
    "Portfolio of Gedion Aschalew (Yirubal): full-stack web & mobile engineer and cybersecurity enthusiast based in Mekelle, Ethiopia. Layer 7 WAF, PKI systems, Flutter, Next.js, Go, and Spring Boot.",
  copyrightYear: 2026,
} as const;

export const NAV_ITEMS = [
  { id: "about", index: "01", label: "About", href: "/#about" },
  { id: "skills", index: "02", label: "Skills", href: "/#skills" },
  { id: "projects", index: "03", label: "Projects", href: "/#projects" },
  { id: "experience", index: "04", label: "Experience", href: "/#experience" },
  { id: "contact", index: "05", label: "Contact", href: "/#contact" },
] as const;

export const HERO_PROBES: SimulatedProbe[] = [
  {
    id: "clean-get",
    label: "Clean Request",
    method: "GET",
    path: "/projects/layer-7-waf",
    header: "Host: yirubal.dev · TLS 1.3",
    verdict: "ALLOW",
    statusCode: 200,
    ruleId: "PASS-000",
    plane: "Edge Proxy -> Upstream",
    reason: "Headers normalized, method allowed, zero suspicious signatures.",
    plainExplanation:
      "This looks like a normal visitor opening a project page. Nothing tries to trick the server, so it passes straight through.",
    latencyLabel: "simulated edge check",
  },
  {
    id: "mtls-check",
    label: "mTLS Handshake",
    method: "GET",
    path: "/pki/cert-status",
    header: "X-Client-Verify: PRESENT · EdDSA",
    verdict: "INSPECT",
    statusCode: 202,
    ruleId: "PKI-204",
    plane: "TLS Termination -> CRL/OCSP Check",
    reason: "Client certificate parsed; verifying revocation status before forwarding.",
    plainExplanation:
      "The visitor presented a client certificate to prove who they are. Before letting them in, the proxy pauses to make sure that certificate has not been revoked.",
    latencyLabel: "simulated policy check",
  },
  {
    id: "sqli-probe",
    label: "SQL Injection",
    method: "POST",
    path: "/login?user=admin'+OR+1=1--",
    header: "User-Agent: curl/8.x · Content-Type: form",
    verdict: "BLOCK",
    statusCode: 403,
    ruleId: "WAF-SQLI-101",
    plane: "Inspection Plane -> Dropped",
    reason: "Tautology pattern detected in query string before reaching upstream.",
    matchedPattern: "'+OR+1=1--",
    plainExplanation:
      "The attacker tried to sneak a database condition ('OR 1=1') into the login link so it would always evaluate as true and skip password checks. The firewall drops it at the door.",
    latencyLabel: "simulated rule match",
  },
  {
    id: "path-traversal",
    label: "Path Traversal",
    method: "GET",
    path: "/files?doc=../../etc/passwd",
    header: "Host: yirubal.dev · Accept: */*",
    verdict: "BLOCK",
    statusCode: 403,
    ruleId: "WAF-PATH-207",
    plane: "Inspection Plane -> Dropped",
    reason: "Directory escape sequence (../) detected after path normalization.",
    matchedPattern: "../../etc/passwd",
    plainExplanation:
      "Instead of asking for a normal file, the request uses '../' segments to climb out of the public folder and peek at private system files. Normalization catches it immediately and blocks it.",
    latencyLabel: "simulated rule match",
  },
  {
    id: "xss-probe",
    label: "XSS Script",
    method: "GET",
    path: "/search?q=<script>alert(1)</script>",
    header: "Host: yirubal.dev · Referer: unknown",
    verdict: "BLOCK",
    statusCode: 403,
    ruleId: "WAF-XSS-305",
    plane: "Inspection Plane -> Dropped",
    reason: "Executable HTML script tag found in query parameter.",
    matchedPattern: "<script>alert(1)</script>",
    plainExplanation:
      "The request hides runnable JavaScript inside a search query. If echoed back unescaped, it could execute inside another visitor's browser. The proxy strips and drops the request.",
    latencyLabel: "simulated rule match",
  },
];

/**
 * Layer 7 WAF Build Journal
 * Seeded from the architecture decisions already documented in this file.
 * Append your dated weekly entries here as the capstone progresses.
 */
export const WAF_BUILD_JOURNAL: BuildJournalEntry[] = [
  {
    id: "entry-proxy-vs-rasp",
    index: "LOG 01",
    tag: "Architecture",
    status: "Design Note",
    title: "Keeping inspection outside the application process",
    broke:
      "Embedding checks directly inside an app (RASP) ties security logic to a single language runtime and lets bad traffic reach app threads first.",
    fixed:
      "Placed a strictly server-side Go reverse proxy in front of the origin so incoming HTTP traffic is normalized and inspected before forwarding.",
    learned:
      "Separating the proxy from the upstream keeps protection language-agnostic and prevents noisy probes from consuming app resources.",
  },
  {
    id: "entry-dual-plane",
    index: "LOG 02",
    tag: "Control Plane",
    status: "Active",
    title: "Decoupling the Next.js dashboard from the hot path",
    broke:
      "Coupling policy UI calls and log rendering directly to request handling risks turning observability into a performance bottleneck.",
    fixed:
      "Split the design into a Go data plane for request forwarding/inspection and an out-of-band Next.js + TypeScript control plane for policies and verdicts.",
    learned:
      "Operators should be able to review verdicts and tweak rules without risking latency spikes or outages in proxy forwarding.",
  },
  {
    id: "entry-honest-benchmarks",
    index: "LOG 03",
    tag: "Testing",
    status: "Planned",
    title: "Holding off on benchmark numbers until real load tests run",
    broke:
      "Many student security write-ups publish synthetic '99.9% blocked' charts before testing against realistic traffic.",
    fixed:
      "Keeping the portfolio status explicitly 'In Progress' with no invented latency or block-rate graphs until repeatable load tests are finished.",
    learned:
      "Clear engineering status builds more trust with reviewers than decorative numbers that cannot be reproduced.",
  },
];

export const UI_COPY: Record<
  Locale,
  {
    nav: Record<(typeof NAV_ITEMS)[number]["id"], string>;
    modeRecruiter: string;
    modeEngineer: string;
    modeLabel: string;
    viewProjects: string;
    downloadCv: string;
    console: string;
    role: string;
    tagline: string;
    availability: string;
    attackTitle: string;
    attackSubtitle: string;
    simulated: string;
    selectRequest: string;
    whyItHappened: string;
    matchedPattern: string;
    recentLog: string;
    packetStates: {
      received: string;
      inspected: string;
      allowed: string;
    };
    aboutTitle: string;
    quickFacts: string;
    skillsTitle: string;
    projectsTitle: string;
    issuedBy: string;
    verify: string;
    caseStudy: string;
    roleLabel: string;
    dateLabel: string;
    experienceTitle: string;
    contactTitle: string;
    contactNote: string;
    copy: string;
    copied: string;
    emailAction: string;
    journalEyebrow: string;
    journalTitle: string;
    journalNote: string;
    journalBroke: string;
    journalFixed: string;
    journalLearned: string;
    journalCta: string;
  }
> = {
  en: {
    nav: {
      about: "About",
      skills: "Skills",
      projects: "Projects",
      experience: "Experience",
      contact: "Contact",
    },
    modeRecruiter: "Recruiter",
    modeEngineer: "Engineer",
    modeLabel: "View mode",
    viewProjects: "View projects",
    downloadCv: "Download CV",
    console: "Console",
    role: SITE_CONFIG.role,
    tagline: SITE_CONFIG.tagline,
    availability: SITE_CONFIG.availability,
    attackTitle: "Attack my portfolio",
    attackSubtitle: "Pick a sample HTTP request and watch the simulated WAF respond.",
    simulated: "Simulated",
    selectRequest: "Select request",
    whyItHappened: "In plain words",
    matchedPattern: "Matched pattern",
    recentLog: "Session firewall log",
    packetStates: {
      received: "Received",
      inspected: "Inspected",
      allowed: "200 OK · Allowed",
    },
    aboutTitle:
      "I write systems assuming the internet is already poking at them.",
    quickFacts: "Quick Facts",
    skillsTitle: "Core stack & security tooling",
    projectsTitle: "Selected systems & security builds",
    issuedBy: "Issued by",
    verify: "Verify",
    caseStudy: "Read case study",
    roleLabel: "Role",
    dateLabel: "Validity",
    experienceTitle: "Experience, community & education",
    contactTitle: "Get in touch",
    contactNote:
      "Direct channels only — reach out by email, Telegram, LinkedIn, or GitHub.",
    copy: "Copy",
    copied: "Copied",
    emailAction: "Email",
    journalEyebrow: "WAF Build Journal",
    journalTitle: "What broke, what I fixed, what I learned",
    journalNote:
      "Honest design notes from the in-progress capstone — no invented benchmark numbers.",
    journalBroke: "Problem / tension",
    journalFixed: "Fix / decision",
    journalLearned: "Takeaway",
    journalCta: "Open WAF case study",
  },
  am: {
    nav: {
      about: "ስለ እኔ",
      skills: "ክህሎቶች",
      projects: "ፕሮጀክቶች",
      experience: "ልምድ",
      contact: "ያግኙኝ",
    },
    modeRecruiter: "ቀጣሪ",
    modeEngineer: "መሐንዲስ",
    modeLabel: "የእይታ ሁኔታ",
    viewProjects: "ፕሮጀክቶችን ይመልከቱ",
    downloadCv: "ሲቪ ያውርዱ",
    console: "ኮንሶል",
    role: "የፉል-ስታክ ሶፍትዌር መሐንዲስ፣ የሞባይል ገንቢ እና የሳይበር ደህንነት አፍቃሪ",
    tagline: "ደህንነታቸው የተጠበቀና ፈጣን የድር እና የሞባይል ስርዓቶችን እገነባለሁ።",
    availability: "ለርቀት እና በአካል ለሚሰሩ የምህንድስና ስራዎች ክፍት ነኝ",
    attackTitle: "ፖርትፎሊዮዬን ይፈትሹ",
    attackSubtitle: "የናሙና HTTP ጥያቄ ይምረጡና የተመሰለው ፋየርዎል እንዴት ምላሽ እንደሚሰጥ ይመልከቱ።",
    simulated: "የተመሰለ",
    selectRequest: "ጥያቄ ይምረጡ",
    whyItHappened: "በቀላል ቋንቋ",
    matchedPattern: "የተገኘ ንድፍ",
    recentLog: "የፋየርዎል መዝገብ",
    packetStates: {
      received: "ተቀብሏል",
      inspected: "በምርመራ ላይ",
      allowed: "200 OK · ተፈቅዷል",
    },
    aboutTitle: "ኢንተርኔት አስቀድሞ እየፈተነው እንደሆነ አስቤ ስርዓቶችን እጽፋለሁ።",
    quickFacts: "አጭር መረጃ",
    skillsTitle: "ዋና ቴክኖሎጂዎች እና የደህንነት መሳሪያዎች",
    projectsTitle: "የተመረጡ ስርዓቶች እና የደህንነት ስራዎች",
    issuedBy: "የተሰጠው በ",
    verify: "አረጋግጥ",
    caseStudy: "ዝርዝር ይመልከቱ",
    roleLabel: "ሚና",
    dateLabel: "ጊዜ",
    experienceTitle: "ልምድ፣ ማህበረሰብ እና ትምህርት",
    contactTitle: "ያግኙኝ",
    contactNote: "ቀጥታ የመገናኛ መንገዶች ብቻ — በኢሜይል፣ ቴሌግራም፣ ሊንክድኢን ወይም ጊትሀብ ያግኙኝ።",
    copy: "ቅዳ",
    copied: "ተቀድቷል",
    emailAction: "ኢሜይል",
    journalEyebrow: "የWAF ግንባታ ማስታወሻ",
    journalTitle: "ምን ተበላሸ፣ ምን ተስተካከለ፣ ምን ተማርኩ",
    journalNote: "በመገንባት ላይ ካለው ፕሮጀክት የተወሰዱ ግልጽ የንድፍ ማስታወሻዎች።",
    journalBroke: "ችግር / ውስንነት",
    journalFixed: "መፍትሔ / ውሳኔ",
    journalLearned: "የተገኘ ትምህርት",
    journalCta: "የWAF ዝርዝር ይክፈቱ",
  },
};

export const ABOUT_CONTENT = {
  heading: "I write systems assuming the internet is already poking at them.",
  paragraphs: [
    "I'm Gedion Aschalew (online as Yirubal), a 5th-year Software Engineering student at Mekelle University building fast web and mobile applications—with a stubborn bias toward knowing how things break before shipping them.",
    "During my internship at Ethiopia's Information Network Security Administration (INSA), I worked across PKI Operations, Secure System Development, and Cyber Audit: shipping role-based X.509 certificate tooling, wrestling mTLS into behaving on both Nginx and Windows Server IIS, and giving a talk on digital forensics basics.",
    "Outside classes and compilers, I co-run @MrDevEm, a student cybersecurity Telegram channel where we translate red/blue teaming, honeypots, SSL pinning, and password hygiene into plain, unscripted language.",
  ],
  quickFacts: [
    { label: "Location", value: "Mekelle, Ethiopia" },
    { label: "Focus", value: "Full-Stack · Mobile · AppSec" },
    { label: "Community", value: "Co-host @MrDevEm" },
  ],
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "frontend-mobile",
    code: "01 / UI & MOBILE",
    title: "Frontend & Mobile",
    description: "Responsive interfaces and offline-first mobile apps built for real devices.",
    skills: [
      "React.js",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "Flutter",
      "Dart",
      "HTML / CSS",
    ],
  },
  {
    id: "backend-data",
    code: "02 / SERVICES",
    title: "Backend & Databases",
    description: "Reverse proxies, typed APIs, and relational storage designed to stay predictable.",
    skills: [
      "Go",
      "Node.js",
      "Java (Spring Boot)",
      "Python",
      "REST APIs",
      "PostgreSQL",
      "MySQL",
      "SQLite",
    ],
  },
  {
    id: "security-systems",
    code: "03 / DEFENSE",
    title: "Cybersecurity & Systems",
    description: "Hands-on experience with PKI, traffic inspection, identity, and mobile analysis.",
    skills: [
      "Layer 7 WAF",
      "PKI / X.509",
      "OpenSSL",
      "Bouncy Castle",
      "SoftHSM2 (PKCS#11)",
      "mTLS (Nginx & IIS)",
      "Keycloak",
      "Frida",
      "MobSF",
      "Wazuh",
      "Nmap",
      "Burp Suite",
    ],
  },
  {
    id: "infra-tools",
    code: "04 / TOOLING",
    title: "Tools & Infrastructure",
    description: "Everyday environments for reproducible builds, testing, and lab work.",
    skills: ["Docker", "Linux (Kali)", "Git & GitHub", "Apache Hadoop"],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    slug: "layer-7-waf",
    index: "01",
    title: "Server-Side Layer 7 WAF",
    shortTitle: "Layer 7 WAF",
    category: "Capstone · Systems & Security",
    status: "In Progress",
    statusTone: "emerald",
    summary:
      "A strictly server-side Layer 7 Web Application Firewall in Go featuring a dual-plane reverse-proxy inspection pipeline and Next.js management dashboard.",
    role: "Lead Architect & Developer",
    timeframe: "Final-Year BSc Capstone · In Progress",
    tech: ["Go", "Reverse Proxy", "React", "Next.js", "TypeScript"],
    featured: true,
    layoutHint: "full",
    links: [
      {
        label: "GitHub Profile",
        href: "https://github.com/jerubal",
        note: "Swap with exact repo URL in src/data/portfolio.ts when published.",
      },
    ],
    caseStudy: {
      overview:
        "Most app-level defense talks blur RASP agents with network proxies. This capstone stays strictly server-side: HTTP traffic enters a Go reverse proxy, passes through a structured inspection plane, and only forwards clean requests to the upstream application.",
      challenge:
        "Separating the data plane (fast request forwarding and inspection) from the control plane (policy management, logs, and observability) without making the dashboard a bottleneck or burying operators in unreadable raw logs.",
      approach: [
        "Designed a dual-plane architecture in Go separating proxy traffic inspection from administrative control APIs.",
        "Modeled deterministic request inspection stages for HTTP normalization, rule matching, and upstream forwarding.",
        "Built a React / Next.js + TypeScript dashboard layout for inspecting decisions, managing rules, and reviewing request verdicts.",
      ],
      outcome:
        "Currently in active development as my final-year BSc Software Engineering capstone at Mekelle University. No synthetic benchmark numbers are listed until real load tests are complete.",
      architecture: {
        caption: "Click any node to inspect how traffic separates across the data and control planes.",
        nodes: [
          {
            id: "client",
            label: "HTTP Client",
            subtitle: "External Traffic",
            plane: "edge",
            role: "Ingress",
            detail:
              "Untrusted HTTP requests arrive from browsers, API consumers, or scanners before ever touching the origin service.",
            x: 70,
            y: 120,
          },
          {
            id: "proxy",
            label: "Go Reverse Proxy",
            subtitle: "Data Plane Entry",
            plane: "edge",
            role: "Termination & Normalization",
            detail:
              "Terminates incoming connections, normalizes headers and paths so evasion tricks collapse early, and prepares the request context.",
            x: 260,
            y: 120,
          },
          {
            id: "inspect",
            label: "Inspection Pipeline",
            subtitle: "Layer 7 Engine",
            plane: "inspection",
            role: "Policy Evaluation",
            detail:
              "Evaluates requests strictly server-side (not RASP) against loaded rule sets to allow, flag, or drop malicious payloads.",
            x: 470,
            y: 120,
          },
          {
            id: "upstream",
            label: "Upstream App",
            subtitle: "Protected Origin",
            plane: "data",
            role: "Forwarded Target",
            detail:
              "Only requests cleared by the inspection pipeline are proxied onward, keeping the origin isolated from direct probing.",
            x: 680,
            y: 120,
          },
          {
            id: "control",
            label: "Next.js Dashboard",
            subtitle: "Control Plane UI",
            plane: "control",
            role: "Rules & Observability",
            detail:
              "Manages inspection policies and renders verdicts out-of-band so UI interactions never sit in the hot request path.",
            x: 470,
            y: 255,
          },
        ],
        edges: [
          { from: "client", to: "proxy", label: "HTTP/S" },
          { from: "proxy", to: "inspect", label: "Normalized" },
          { from: "inspect", to: "upstream", label: "200 Allow" },
          { from: "control", to: "inspect", label: "Policy / Logs" },
        ],
      },
      fieldNotes: [
        {
          id: "waf-not-rasp",
          title: "Why server-side proxy instead of RASP?",
          body: "RASP lives inside your app process, which is great until your stack changes or a team runs three different runtimes. Putting a Go reverse proxy in front keeps protection language-agnostic—and if a noisy scanner hits you, your app never even wastes a thread parsing the request.",
        },
        {
          id: "waf-metrics",
          title: "Why there are no fake '99.9% blocked' charts here",
          body: "Every second student security project slaps a random latency graph on the README. Until I finish repeatable load tests against the finished pipeline, honest status beats decorative numbers.",
        },
      ],
    },
  },
  {
    slug: "pki-certificate-management",
    index: "02",
    title: "Role-Based PKI Certificate Management System",
    shortTitle: "PKI Cert Manager",
    category: "INSA Internship · Enterprise Security",
    status: "Internal System",
    statusTone: "amber",
    summary:
      "Enterprise X.509 certificate lifecycle platform with RSA, EC, and EdDSA key generation, CRL/OCSP validation, SoftHSM2 PKCS#11 integration, Keycloak RBAC, and encrypted audit logs.",
    role: "Full-Stack Developer (INSA Intern Team)",
    timeframe: "Mar 2026 – Apr 2026",
    tech: ["Java (Spring Boot)", "React", "Bouncy Castle", "SoftHSM2 (PKCS#11)", "Keycloak"],
    layoutHint: "wide",
    links: [
      {
        label: "Internal Project",
        note: "Built inside INSA — presented here as an architecture case study with no public repo.",
      },
    ],
    caseStudy: {
      overview:
        "Built and demonstrated with the intern team during my internship at Ethiopia's Information Network Security Administration (INSA). The platform turns error-prone manual certificate workflows into a role-gated lifecycle interface backed by hardware-style key isolation.",
      challenge:
        "Supporting multiple modern key algorithms (RSA, EC, EdDSA) alongside strict X.509 revocation semantics (CRL and OCSP), PKCS#11 key handling via SoftHSM2, and tamper-conscious audit logging without coupling authorization logic into every controller.",
      approach: [
        "Implemented RSA, EC, and EdDSA key generation and X.509 certificate issuance, renewal, and revocation using Bouncy Castle in Spring Boot.",
        "Integrated SoftHSM2 over PKCS#11 to mirror real HSM key storage boundaries during development and demonstration.",
        "Wired Keycloak for role-based access control and added encrypted audit logging to record sensitive PKI operations.",
        "Built React interfaces tailored to operator roles for requesting, reviewing, and validating certificates.",
      ],
      outcome:
        "Successfully built and demonstrated internally during my INSA internship across PKI Operations and Secure System Development divisions.",
      architecture: {
        caption: "Click any component to inspect its role in the certificate lifecycle.",
        nodes: [
          {
            id: "operator",
            label: "React Portal",
            subtitle: "Role-Gated UI",
            plane: "edge",
            role: "Operator Interface",
            detail:
              "Exposes issuance, revocation, and validation views scoped strictly to the authenticated operator's role.",
            x: 80,
            y: 120,
          },
          {
            id: "keycloak",
            label: "Keycloak",
            subtitle: "OIDC / RBAC",
            plane: "control",
            role: "Identity & Roles",
            detail:
              "Centralizes authentication and enforces role-based access across requester, officer, and auditor workflows.",
            x: 280,
            y: 45,
          },
          {
            id: "spring",
            label: "Spring Boot API",
            subtitle: "Bouncy Castle",
            plane: "inspection",
            role: "X.509 Lifecycle Engine",
            detail:
              "Handles RSA, EC, and EdDSA key ops, certificate signing requests, lifecycle state transitions, and CRL/OCSP checks.",
            x: 340,
            y: 145,
          },
          {
            id: "hsm",
            label: "SoftHSM2",
            subtitle: "PKCS#11 Store",
            plane: "data",
            role: "Key Isolation",
            detail:
              "Emulates a Hardware Security Module via PKCS#11 so CA keys stay behind a standardized cryptographic interface.",
            x: 610,
            y: 95,
          },
          {
            id: "audit",
            label: "Audit Log",
            subtitle: "Encrypted Trail",
            plane: "data",
            role: "Accountability",
            detail:
              "Records certificate actions with encryption so sensitive administrative trails remain protected at rest.",
            x: 610,
            y: 215,
          },
        ],
        edges: [
          { from: "operator", to: "keycloak", label: "Auth" },
          { from: "operator", to: "spring", label: "JWT" },
          { from: "spring", to: "hsm", label: "PKCS#11" },
          { from: "spring", to: "audit", label: "Encrypted" },
        ],
      },
      fieldNotes: [
        {
          id: "pki-hsm",
          title: "Why bother with SoftHSM2 in dev?",
          body: "If your code assumes private keys are just `.pem` files sitting on disk, migrating to a real HSM later is a rewrite. Talking PKCS#11 through SoftHSM2 from day one keeps the awkward integration bugs visible early.",
        },
        {
          id: "pki-crl-ocsp",
          title: "Issuing a cert is the easy part",
          body: "Anyone can run an OpenSSL command once. The real engineering headache is revoking a compromised cert cleanly and making sure every relying service actually believes the CRL or OCSP responder.",
        },
      ],
    },
  },
  {
    slug: "rl-android-security-pipeline",
    index: "03",
    title: "RL-Driven Android Hybrid Security Pipeline",
    shortTitle: "Android Hybrid Pipeline",
    category: "Mobile Security · Automation",
    status: "GitHub",
    statusTone: "emerald",
    summary:
      "Automated Android security analysis orchestrator combining MobSF static analysis, Frida dynamic instrumentation, and SootUp call-graph vectorization inside an RL-driven workflow.",
    role: "Creator & Developer",
    timeframe: "Completed & Published",
    tech: ["Python", "Reinforcement Learning", "MobSF", "Frida", "SootUp"],
    layoutHint: "narrow",
    links: [
      {
        label: "View on GitHub",
        href: "https://github.com/jerubal",
        note: "Points to profile — replace with direct repository link when ready.",
      },
    ],
    caseStudy: {
      overview:
        "Static analysis misses runtime tricks; dynamic instrumentation burns time clicking blindly. This pipeline unifies both worlds by letting a Reinforcement Learning workflow coordinate static findings, call-graph vectors, and live Frida hooks.",
      challenge:
        "Gluing three completely different toolchains—MobSF reports, SootUp static call graphs, and live Frida scripts—into one reproducible Python orchestration loop.",
      approach: [
        "Automated static APK inspection through MobSF to collect baseline metadata and manifest indicators.",
        "Extracted and vectorized program call graphs using SootUp to represent app structure numerically.",
        "Connected Frida dynamic hooks so runtime observations feed back into the Reinforcement Learning orchestration loop.",
      ],
      outcome:
        "End-to-end pipeline built, tested, and published to GitHub.",
      architecture: {
        caption: "Click any stage to see how static and dynamic signals feed the RL orchestrator.",
        nodes: [
          {
            id: "apk",
            label: "Target APK",
            subtitle: "Input Binary",
            plane: "edge",
            role: "Artifact",
            detail: "Android package submitted into the automated analysis queue.",
            x: 65,
            y: 120,
          },
          {
            id: "mobsf",
            label: "MobSF",
            subtitle: "Static Scan",
            plane: "inspection",
            role: "Static Baseline",
            detail: "Extracts permissions, components, and static findings without executing the APK.",
            x: 245,
            y: 55,
          },
          {
            id: "sootup",
            label: "SootUp",
            subtitle: "Call Graphs",
            plane: "inspection",
            role: "Graph Vectorization",
            detail: "Parses bytecode into call graphs and converts structural relationships into vector representations.",
            x: 245,
            y: 185,
          },
          {
            id: "rl",
            label: "RL Orchestrator",
            subtitle: "Python Loop",
            plane: "control",
            role: "Decision Layer",
            detail: "Coordinates static signals and dynamic hook feedback to guide the hybrid analysis flow.",
            x: 475,
            y: 120,
          },
          {
            id: "frida",
            label: "Frida Hooks",
            subtitle: "Dynamic Runtime",
            plane: "data",
            role: "Live Instrumentation",
            detail: "Observes real runtime behavior on the instrumented device/emulator to catch obfuscated calls.",
            x: 675,
            y: 120,
          },
        ],
        edges: [
          { from: "apk", to: "mobsf", label: "Static" },
          { from: "apk", to: "sootup", label: "Bytecode" },
          { from: "mobsf", to: "rl", label: "Indicators" },
          { from: "sootup", to: "rl", label: "Vectors" },
          { from: "rl", to: "frida", label: "Hook Plan" },
        ],
      },
      fieldNotes: [
        {
          id: "hybrid-why",
          title: "Static says 'maybe'; Frida says 'caught red-handed'",
          body: "Static scanners are fast and paranoid—they flag half a codebase. Dynamic hooking proves what actually runs, especially when strings are obfuscated or SSL pinning gets cheeky. Running them together saves you from drowning in false positives.",
        },
      ],
    },
  },
  {
    slug: "multi-translation-reading-platform",
    index: "04",
    title: "Multi-Translation Full-Stack Reading Platform",
    shortTitle: "Reading Platform",
    category: "Full-Stack Web App",
    status: "In Development",
    statusTone: "amber",
    summary:
      "Fast web reading platform with multi-translation support, full-text search indexing, bookmarks, highlights, reading progress sync, and Web Push notifications.",
    role: "Full-Stack Developer",
    timeframe: "Personal Product Build",
    tech: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "Docker"],
    layoutHint: "narrow",
    links: [
      {
        label: "Private / In Development",
        note: "Link can be added directly in src/data/portfolio.ts once public.",
      },
    ],
    caseStudy: {
      overview:
        "Built for focused, distraction-free study across multiple translations—prioritizing fast full-text search and persistent personal annotations backed by Dockerized PostgreSQL.",
      challenge:
        "Keeping search responsive across multiple translations while accurately tying bookmarks, highlights, and reading progress back to stable passage identifiers.",
      approach: [
        "Modeled relational schemas and full-text search indexing in PostgreSQL running inside Docker.",
        "Built a clean Next.js + TypeScript reader interface with persistent bookmarks, highlights, and progress tracking.",
        "Implemented Web Push notifications to support consistent reading reminders directly in the browser.",
      ],
      outcome:
        "Core full-stack reading, indexing, and annotation flows built in a containerized local environment.",
      fieldNotes: [
        {
          id: "pg-fts",
          title: "Postgres FTS before reaching for a cluster",
          body: "It's tempting to spin up Elasticsearch the moment a product says 'search.' For structured reading corpora, PostgreSQL full-text indexing gets you remarkably far with one less moving part to babysit.",
        },
      ],
    },
  },
  {
    slug: "bilingual-secure-auth-app",
    index: "05",
    title: "Bilingual Secure Auth App (English & Amharic)",
    shortTitle: "Bilingual Auth App",
    category: "Mobile · Applied Cryptography",
    status: "Mobile Build",
    statusTone: "emerald",
    summary:
      "Offline-first Flutter authentication app featuring AES-encrypted local storage, SQFlite persistence, Flutter Secure Storage, and full English/Amharic UX.",
    role: "Mobile Developer",
    timeframe: "Personal Mobile Build",
    tech: ["Flutter", "Dart", "AES Encryption", "SQFlite", "Flutter Secure Storage"],
    layoutHint: "wide",
    links: [
      {
        label: "GitHub Profile",
        href: "https://github.com/jerubal",
        note: "Optional direct repo link can be configured in src/data/portfolio.ts.",
      },
    ],
    caseStudy: {
      overview:
        "Many mobile auth demos assume constant connectivity and English-only users. This app focuses on offline-first local security with clean localization in both English and Amharic.",
      challenge:
        "Balancing AES-encrypted local database handling with platform keychain/keystore protection via Flutter Secure Storage while keeping Amharic script typography crisp and readable.",
      approach: [
        "Encrypted sensitive local records with AES before persisting inside SQFlite.",
        "Stored cryptographic keys and secrets through Flutter Secure Storage rather than plain preferences.",
        "Built complete bilingual English and Amharic UI flows designed for clarity without layout clipping.",
      ],
      outcome:
        "Working offline-first mobile authentication app demonstrating practical local data protection and bilingual design.",
      fieldNotes: [
        {
          id: "sharedprefs",
          title: "Friends don't let friends store secrets in SharedPreferences",
          body: "Open a rooted emulator or inspect an app backup and plaintext local storage spills everything in seconds. Separating encrypted data (SQFlite + AES) from key material (platform Secure Storage) is baseline hygiene.",
        },
      ],
    },
  },
];

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: "insa",
    role: "Cybersecurity & Software Development Intern",
    organization: "Information Network Security Administration (INSA)",
    period: "Mar 2026 – Apr 2026",
    type: "Experience",
    location: "Ethiopia",
    highlights: [
      "Rotated across PKI Operations, Secure System Development, and Cyber Audit divisions.",
      "Built backend and frontend components for a role-based X.509 PKI Certificate Management System (Spring Boot, React, Bouncy Castle, SoftHSM2, Keycloak).",
      "Deployed and troubleshot cross-platform mTLS client certificate authentication on Kali Linux (Nginx) and Windows Server (IIS).",
      "Delivered a technical talk on \"Digital Forensics Basics.\"",
    ],
    tags: ["PKI", "X.509", "mTLS", "Nginx", "Windows Server IIS", "Spring Boot", "React"],
  },
  {
    id: "mrdevem",
    role: "Co-Host & Technical Writer",
    organization: "@MrDevEm (Student Cybersecurity Telegram Channel)",
    period: "2026 – Present",
    type: "Community",
    highlights: [
      "Co-runs an educational cybersecurity community translating dense security topics into plain, witty posts.",
      "Breaks down red/blue teaming, honeypots, hashing & salting, social engineering, root detection, and SSL pinning for student builders.",
    ],
    tags: ["Technical Writing", "AppSec", "Red/Blue Team", "Mobile Security"],
  },
  {
    id: "mekelle-uni",
    role: "BSc in Software Engineering (5th Year, In Progress)",
    organization: "Mekelle University — School of Computing (EiT-M)",
    period: "In Progress",
    type: "Education",
    location: "Mekelle, Ethiopia",
    highlights: [
      "Final-year capstone: strictly server-side Layer 7 Web Application Firewall in Go with a Next.js control dashboard.",
    ],
    tags: ["Software Engineering", "Systems", "Capstone: Layer 7 WAF"],
  },
];

export function getRecruiterBrief(): string {
  return [
    `${SITE_CONFIG.name} (${SITE_CONFIG.alias}) — ${SITE_CONFIG.shortRole}`,
    `Location: ${SITE_CONFIG.location} (${SITE_CONFIG.timezoneLabel})`,
    `Focus: Full-stack web, mobile (Flutter), and security-minded systems engineering`,
    `Core Stack: Next.js, React, TypeScript, Go, Node.js, Spring Boot, Flutter, PostgreSQL, Docker, PKI/X.509, mTLS`,
    `Recent Experience: Cybersecurity & Software Development Intern @ INSA (Mar–Apr 2026)`,
    `Education: BSc Software Engineering, Mekelle University (5th Year, In Progress)`,
    `Flagship Builds: Server-Side Layer 7 WAF (Go/Next.js) · PKI Cert Manager (Spring/Bouncy Castle/SoftHSM2) · RL Android Hybrid Security Pipeline (Python/MobSF/Frida/SootUp)`,
    `Email: ${SITE_CONFIG.email}`,
    `GitHub: ${SITE_CONFIG.github}`,
    `LinkedIn: ${SITE_CONFIG.linkedin}`,
  ].join("\n");
}
