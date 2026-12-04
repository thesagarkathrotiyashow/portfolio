import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { cacheLife } from "next/cache";
import { profile, seo, ventures } from "@/lib/content";

export const alt = seo.openGraphTitle;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Satori cannot fetch from /public, so the photo is inlined. Cached, or the
// file read would make this route render on every request.
async function photoDataUri(): Promise<string> {
  "use cache";
  cacheLife("max");
  const photo = await readFile(join(process.cwd(), "public", "tedx-wide.jpg"));
  return `data:image/jpeg;base64,${photo.toString("base64")}`;
}

export default async function OpengraphImage() {
  const src = await photoDataUri();

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          background: "#0b0b0c",
          fontFamily: "sans-serif",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt=""
          width={1200}
          height={630}
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "50% 28%",
            opacity: 0.55,
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            background: "linear-gradient(90deg, #0b0b0c 32%, rgba(11,11,12,0.35) 100%)",
          }}
        />

        <div
          style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: 72,
            width: "100%",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 26, color: "#c9c9cd", letterSpacing: 1 }}>
              {profile.kicker}
            </div>
            <div
              style={{
                fontSize: 104,
                fontWeight: 700,
                color: "#ffffff",
                letterSpacing: -3,
                marginTop: 18,
                lineHeight: 1,
              }}
            >
              {profile.name}
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 18, flexWrap: "wrap" }}>
            {ventures.map((venture) => (
              <div
                key={venture.name}
                style={{
                  display: "flex",
                  fontSize: 22,
                  color: "#ffffff",
                  border: "1px solid rgba(255,255,255,0.35)",
                  borderRadius: 999,
                  padding: "10px 22px",
                }}
              >
                {venture.name}
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
    size
  );
}
