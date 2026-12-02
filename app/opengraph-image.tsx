import { ImageResponse } from "next/og";
import { profile, ventures } from "@/lib/content";

export const alt = `${profile.name} — ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#FAFAF9",
          color: "#1A1A1A",
          padding: "80px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 24,
              letterSpacing: 6,
              textTransform: "uppercase",
              color: "#8B2635",
            }}
          >
            {profile.role}
          </div>
          <div style={{ fontSize: 96, fontWeight: 700, marginTop: 24 }}>
            {profile.name}
          </div>
          <div
            style={{
              fontSize: 34,
              lineHeight: 1.4,
              color: "#525252",
              marginTop: 28,
              maxWidth: 900,
            }}
          >
            {profile.intro}
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          {ventures.map((venture) => (
            <div
              key={venture.name}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                fontSize: 22,
                color: "#1A1A1A",
              }}
            >
              <div
                style={{
                  width: 14,
                  height: 14,
                  borderRadius: 7,
                  background: venture.accent,
                }}
              />
              {venture.name}
            </div>
          ))}
        </div>
      </div>
    ),
    size
  );
}
