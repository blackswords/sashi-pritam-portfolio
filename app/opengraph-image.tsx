import { ImageResponse } from "next/og"

export const runtime = "edge"
export const alt = "Sashi Pritam Manandi Anand — Software Engineer & AI Specialist"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default async function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          backgroundColor: "#141210",
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.07) 1px, transparent 0)",
          backgroundSize: "34px 34px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 88,
            height: 88,
            borderRadius: 20,
            backgroundColor: "#1C1916",
            border: "1.5px solid rgba(222,160,53,0.4)",
            color: "#F5F3EF",
            fontSize: 36,
            fontWeight: 700,
            marginBottom: 48,
          }}
        >
          SP
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            color: "#F5F3EF",
          }}
        >
          <div style={{ fontSize: 64, fontWeight: 600, letterSpacing: "-0.02em" }}>
            Sashi Pritam Manandi Anand
          </div>
          <div style={{ fontSize: 32, fontWeight: 500, color: "#DEA035", marginTop: 20 }}>
            Software Engineer &amp; AI Specialist
          </div>
          <div style={{ fontSize: 24, fontWeight: 400, color: "#A39B8F", marginTop: 28 }}>
            AI/ML · Data Engineering · Full-Stack Development
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  )
}
