import { ImageResponse } from "next/og";

export const ogAlt =
  "The RAS — AI-powered websites, automation, and full-stack web applications";

export const ogSize = {
  width: 1200,
  height: 630,
};

export const ogContentType = "image/png";

export function renderOgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          position: "relative",
          overflow: "hidden",
          backgroundColor: "#05070f",
          color: "#eef2ff",
          padding: "60px 72px 52px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: 6,
            background: "linear-gradient(90deg, #22d3ee 0%, #7c3aed 100%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: -140,
            top: -180,
            width: 520,
            height: 520,
            borderRadius: 9999,
            background:
              "linear-gradient(160deg, rgba(124,58,237,0.32), rgba(34,211,238,0.06))",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: -180,
            bottom: -240,
            width: 480,
            height: 480,
            borderRadius: 9999,
            background:
              "linear-gradient(20deg, rgba(34,211,238,0.14), rgba(124,58,237,0.04))",
          }}
        />

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            position: "relative",
          }}
        >
          <div style={{ display: "flex", alignItems: "center" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: 56,
                height: 56,
                borderRadius: 16,
                background: "linear-gradient(135deg, #22d3ee 0%, #7c3aed 100%)",
                color: "#ffffff",
                fontSize: 28,
                fontWeight: 800,
              }}
            >
              R
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                marginLeft: 18,
              }}
            >
              <div
                style={{
                  fontSize: 26,
                  fontWeight: 700,
                  letterSpacing: 1.5,
                  color: "#ffffff",
                }}
              >
                THE RAS
              </div>
              <div
                style={{
                  marginTop: 4,
                  fontSize: 11,
                  fontWeight: 600,
                  letterSpacing: 3.2,
                  color: "#8b98b0",
                }}
              >
                AI-POWERED WEB STUDIO
              </div>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              border: "1px solid rgba(255,255,255,0.14)",
              borderRadius: 999,
              padding: "10px 20px",
              fontSize: 14,
              color: "#cbd5e1",
            }}
          >
            Mumbai · Working worldwide
          </div>
        </div>

        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            position: "relative",
            paddingTop: 18,
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: 15,
              fontWeight: 700,
              letterSpacing: 5,
              color: "#22d3ee",
            }}
          >
            WEBSITES · AI AUTOMATION · WEB APPS
          </div>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              marginTop: 22,
              maxWidth: 980,
              fontSize: 70,
              lineHeight: 1.05,
              fontWeight: 800,
              letterSpacing: -2.5,
              color: "#ffffff",
            }}
          >
            Websites that sell{" "}
            <span style={{ color: "#22d3ee" }}>while you sleep.</span>
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 26,
              maxWidth: 860,
              fontSize: 26,
              lineHeight: 1.45,
              color: "#94a3b8",
            }}
          >
            Custom websites, AI agents, and full-stack systems that capture
            leads and book calls around the clock.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.12)",
            paddingTop: 22,
            position: "relative",
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: 19,
              fontWeight: 600,
              color: "#e2e8f0",
            }}
          >
            theras.in
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 15,
              letterSpacing: 0.4,
              color: "#64748b",
            }}
          >
            Web design · Automation · E-commerce · Web apps
          </div>
        </div>
      </div>
    ),
    {
      ...ogSize,
    },
  );
}
