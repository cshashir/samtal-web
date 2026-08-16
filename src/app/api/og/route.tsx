import { ImageResponse } from "next/og";
import { NextRequest } from "next/server";

export const runtime = "edge";

export async function GET(_req: NextRequest) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "1200px",
          height: "630px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #1e3a8a 0%, #1d4ed8 35%, #0d9488 100%)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Dot grid overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "radial-gradient(circle, rgba(255,255,255,0.08) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
            display: "flex",
          }}
        />

        {/* Decorative circles */}
        <div
          style={{
            position: "absolute",
            width: "500px",
            height: "500px",
            borderRadius: "50%",
            background: "rgba(255,255,255,0.04)",
            top: "-150px",
            right: "-100px",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            width: "350px",
            height: "350px",
            borderRadius: "50%",
            background: "rgba(255,255,255,0.04)",
            bottom: "-100px",
            left: "-80px",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            width: "200px",
            height: "200px",
            borderRadius: "50%",
            background: "rgba(255,255,255,0.06)",
            bottom: "80px",
            right: "180px",
            display: "flex",
          }}
        />

        {/* Large Samtal mark accent (right side) */}
        <div
          style={{
            position: "absolute",
            right: "60px",
            top: "50%",
            transform: "translateY(-50%)",
            opacity: 0.15,
            display: "flex",
          }}
        >
          <svg width="300" height="300" viewBox="486 224 146 146" overflow="hidden">
            <path
              d="M487 259.667C487 240.521 502.521 225 521.667 225L596.333 225C615.479 225 631 240.521 631 259.667L631 334.333C631 353.479 615.479 369 596.333 369L521.667 369C502.521 369 487 353.479 487 334.333Z"
              fill="white"
            />
            <path
              d="M511 294C511 292.343 512.343 291 514 291L604 291C605.657 291 607 292.343 607 294L607 295.657C607 295.657 605.657 297 604 297L514 297C512.343 297 511 295.657 511 294Z"
              fill="rgba(39,228,228,0.8)"
            />
            <path d="M536 337 559 300 582 337Z" fill="rgba(39,228,228,0.8)" />
          </svg>
        </div>

        {/* Main content */}
        <div
          style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            padding: "0 90px",
            width: "100%",
            zIndex: 10,
          }}
        >
          {/* Logo row */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "16px",
              marginBottom: "40px",
            }}
          >
            <div
              style={{
                width: "64px",
                height: "64px",
                background: "rgba(255,255,255,0.15)",
                borderRadius: "18px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                border: "1.5px solid rgba(255,255,255,0.25)",
              }}
            >
              <svg
                width="40"
                height="40"
                viewBox="486 224 146 146"
                overflow="hidden"
              >
                <path
                  d="M487 259.667C487 240.521 502.521 225 521.667 225L596.333 225C615.479 225 631 240.521 631 259.667L631 334.333C631 353.479 615.479 369 596.333 369L521.667 369C502.521 369 487 353.479 487 334.333Z"
                  fill="#101B5A"
                  stroke="#042433"
                  strokeWidth="2"
                />
                <path
                  d="M511 294C511 292.343 512.343 291 514 291L604 291C605.657 291 607 292.343 607 294L607 295.657C607 295.657 605.657 297 604 297L514 297C512.343 297 511 295.657 511 294Z"
                  fill="#27E4E4"
                />
                <path d="M536 337 559 300 582 337Z" fill="#27E4E4" />
              </svg>
            </div>
            <span
              style={{
                fontSize: "36px",
                fontWeight: 800,
                color: "white",
                letterSpacing: "-0.5px",
              }}
            >
              Samtal
            </span>
          </div>

          {/* Headline */}
          <div
            style={{
              fontSize: "64px",
              fontWeight: 900,
              color: "white",
              lineHeight: 1.1,
              letterSpacing: "-2px",
              marginBottom: "24px",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <span>Stop fighting</span>
            <span>about screens.</span>
            <span
              style={{
                background: "linear-gradient(90deg, #5eead4, #a5f3fc)",
                backgroundClip: "text",
                color: "transparent",
              }}
            >
              Start talking.
            </span>
          </div>

          {/* Tagline */}
          <div
            style={{
              fontSize: "26px",
              fontWeight: 400,
              color: "rgba(255,255,255,0.75)",
              marginBottom: "44px",
              lineHeight: 1.4,
            }}
          >
            AI-powered behavioral insights for children&apos;s screen time.
          </div>

          {/* Pills */}
          <div style={{ display: "flex", gap: "12px" }}>
            {["For Parents", "AI Coaching", "Early Access"].map((label) => (
              <div
                key={label}
                style={{
                  padding: "10px 22px",
                  background: "rgba(255,255,255,0.12)",
                  border: "1.5px solid rgba(255,255,255,0.2)",
                  borderRadius: "100px",
                  color: "rgba(255,255,255,0.9)",
                  fontSize: "16px",
                  fontWeight: 600,
                  display: "flex",
                }}
              >
                {label}
              </div>
            ))}
          </div>
        </div>

        {/* Domain bottom-right */}
        <div
          style={{
            position: "absolute",
            bottom: "44px",
            right: "90px",
            fontSize: "20px",
            fontWeight: 600,
            color: "rgba(255,255,255,0.45)",
            letterSpacing: "0.5px",
            display: "flex",
          }}
        >
          samtal.in
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  );
}
