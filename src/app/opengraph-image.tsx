import { ImageResponse } from "next/og";
import { SITE_CONFIG } from "@/data/portfolio";

export const alt = `${SITE_CONFIG.name} (${SITE_CONFIG.alias}) — ${SITE_CONFIG.shortRole}`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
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
        {/* Top console strip */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderBottom: "1px solid #23272f",
            paddingBottom: "28px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div
              style={{
                width: "44px",
                height: "44px",
                borderRadius: "10px",
                backgroundColor: "#121418",
                border: "1.5px solid #323845",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "20px",
                fontWeight: 700,
                color: "#eaecef",
              }}
            >
              {SITE_CONFIG.initials}
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <span style={{ fontSize: "24px", fontWeight: 600 }}>
                {SITE_CONFIG.alias}
              </span>
              <span style={{ fontSize: "18px", color: "#707986" }}>
                {"//"} Inspection Console
              </span>
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
            <span
              style={{
                fontSize: "14px",
                color: "#34d399",
                border: "1px solid rgba(52,211,153,0.4)",
                backgroundColor: "rgba(52,211,153,0.12)",
                padding: "6px 14px",
                borderRadius: "999px",
              }}
            >
              200 ALLOW
            </span>
            <span
              style={{
                fontSize: "14px",
                color: "#f59e0b",
                border: "1px solid rgba(245,158,11,0.4)",
                backgroundColor: "rgba(245,158,11,0.12)",
                padding: "6px 14px",
                borderRadius: "999px",
              }}
            >
              202 INSPECT
            </span>
            <span
              style={{
                fontSize: "14px",
                color: "#f43f5e",
                border: "1px solid rgba(244,63,94,0.4)",
                backgroundColor: "rgba(244,63,94,0.12)",
                padding: "6px 14px",
                borderRadius: "999px",
              }}
            >
              403 BLOCK
            </span>
          </div>
        </div>

        {/* Main identity */}
        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div style={{ fontSize: "20px", color: "#34d399", letterSpacing: "0.02em" }}>
            {SITE_CONFIG.shortRole}
          </div>
          <div
            style={{
              fontSize: "68px",
              fontWeight: 700,
              letterSpacing: "-0.03em",
              lineHeight: 1.05,
              color: "#eaecef",
            }}
          >
            {SITE_CONFIG.name}
          </div>
          <div
            style={{
              fontSize: "28px",
              color: "#9aa3ae",
              maxWidth: "900px",
              lineHeight: 1.35,
            }}
          >
            {SITE_CONFIG.tagline}
          </div>
        </div>

        {/* Footer metadata */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #23272f",
            paddingTop: "24px",
            fontSize: "18px",
            color: "#9aa3ae",
          }}
        >
          <span>{SITE_CONFIG.location}</span>
          <span>{SITE_CONFIG.email}</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
