import { ImageResponse } from "next/og";
import { PROJECTS, SITE_CONFIG } from "@/data/portfolio";

export const alt = "Case study preview";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export async function generateStaticParams() {
  return PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

const TONE_STYLE = {
  emerald: {
    color: "#34d399",
    bg: "rgba(52,211,153,0.12)",
    border: "rgba(52,211,153,0.4)",
  },
  amber: {
    color: "#f59e0b",
    bg: "rgba(245,158,11,0.12)",
    border: "rgba(245,158,11,0.4)",
  },
  rose: {
    color: "#f43f5e",
    bg: "rgba(244,63,94,0.12)",
    border: "rgba(244,63,94,0.4)",
  },
} as const;

export default async function ProjectOpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = PROJECTS.find((item) => item.slug === slug);

  const title = project?.title ?? SITE_CONFIG.name;
  const category = project?.category ?? SITE_CONFIG.shortRole;
  const status = project?.status ?? "Case Study";
  const index = project?.index ?? "";
  const tech = project?.tech.slice(0, 5) ?? [];
  const tone = TONE_STYLE[project?.statusTone ?? "emerald"];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0a0b0d",
          color: "#eaecef",
          padding: "64px",
          fontFamily: "sans-serif",
          border: "1px solid #23272f",
        }}
      >
        {/* Top bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderBottom: "1px solid #23272f",
            paddingBottom: "28px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <span style={{ fontSize: "20px", fontWeight: 600, color: "#eaecef" }}>
              {SITE_CONFIG.alias}
            </span>
            <span style={{ fontSize: "18px", color: "#707986" }}>
              {"//"} CASE STUDY {index}
            </span>
          </div>

          <span
            style={{
              fontSize: "15px",
              color: tone.color,
              border: `1px solid ${tone.border}`,
              backgroundColor: tone.bg,
              padding: "6px 16px",
              borderRadius: "999px",
            }}
          >
            {status}
          </span>
        </div>

        {/* Title & summary */}
        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div style={{ fontSize: "20px", color: "#34d399" }}>{category}</div>
          <div
            style={{
              fontSize: "54px",
              fontWeight: 700,
              letterSpacing: "-0.025em",
              lineHeight: 1.1,
              color: "#eaecef",
              maxWidth: "1040px",
            }}
          >
            {title}
          </div>
          {project ? (
            <div
              style={{
                fontSize: "24px",
                color: "#9aa3ae",
                lineHeight: 1.38,
                maxWidth: "980px",
              }}
            >
              {project.summary}
            </div>
          ) : null}
        </div>

        {/* Bottom tech chips */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #23272f",
            paddingTop: "24px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            {tech.map((item) => (
              <span
                key={item}
                style={{
                  fontSize: "15px",
                  color: "#eaecef",
                  backgroundColor: "#121418",
                  border: "1px solid #323845",
                  borderRadius: "8px",
                  padding: "6px 12px",
                }}
              >
                {item}
              </span>
            ))}
          </div>
          <span style={{ fontSize: "17px", color: "#9aa3ae" }}>
            {SITE_CONFIG.name}
          </span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
