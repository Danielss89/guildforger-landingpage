import { ImageResponse } from "next/og";
import { NextRequest } from "next/server";

export const runtime = "edge";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const title = searchParams.get("title") || "Create Immersive Roleplay Communities";

  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #1e1b4b 0%, #312e81 25%, #4338ca 50%, #6366f1 75%, #818cf8 100%)",
          position: "relative",
        }}
      >
        {/* Background decorative elements */}
        <div
          style={{
            position: "absolute",
            top: "10%",
            left: "10%",
            width: "300px",
            height: "300px",
            background: "radial-gradient(circle, rgba(245, 158, 11, 0.3) 0%, transparent 70%)",
            borderRadius: "50%",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "15%",
            right: "15%",
            width: "400px",
            height: "400px",
            background: "radial-gradient(circle, rgba(99, 102, 241, 0.4) 0%, transparent 70%)",
            borderRadius: "50%",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: "50%",
            right: "5%",
            width: "200px",
            height: "200px",
            background: "radial-gradient(circle, rgba(245, 158, 11, 0.2) 0%, transparent 70%)",
            borderRadius: "50%",
            display: "flex",
          }}
        />

        {/* Content container */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: "60px",
            zIndex: 10,
          }}
        >
          {/* Logo/Icon */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: "40px",
            }}
          >
            {/* Globe with hammer icon - simplified SVG representation */}
            <svg width="100" height="100" viewBox="0 0 48 48">
              <circle cx="20" cy="24" r="16" fill="#4DA6FF" />
              <ellipse
                cx="20"
                cy="24"
                rx="6"
                ry="16"
                fill="none"
                stroke="#2E7D32"
                strokeWidth="1.5"
              />
              <path d="M4 24h32" stroke="#2E7D32" strokeWidth="1.5" fill="none" />
              <path d="M6 16h28M6 32h28" stroke="#2E7D32" strokeWidth="1" fill="none" />
              <path
                d="M12 18c2-2 6-1 8 1s4 6 2 10c-1 2-4 3-6 2s-5-4-4-8c0-2 0-3 0-5z"
                fill="#2E7D32"
                opacity="0.7"
              />
              <rect x="32" y="8" width="12" height="8" rx="1" fill="#8B4513" />
              <rect x="36" y="14" width="4" height="20" fill="#DEB887" />
              <rect x="32" y="6" width="12" height="4" rx="1" fill="#A0522D" />
            </svg>
          </div>

          {/* Brand name */}
          <div
            style={{
              fontSize: "72px",
              fontWeight: 800,
              color: "white",
              letterSpacing: "-2px",
              marginBottom: "24px",
              display: "flex",
            }}
          >
            GuildForger
          </div>

          {/* Title/Tagline */}
          <div
            style={{
              fontSize: "36px",
              fontWeight: 500,
              color: "rgba(255, 255, 255, 0.9)",
              textAlign: "center",
              maxWidth: "900px",
              lineHeight: 1.3,
              display: "flex",
            }}
          >
            {title}
          </div>

          {/* Accent line */}
          <div
            style={{
              marginTop: "40px",
              width: "120px",
              height: "4px",
              background: "linear-gradient(90deg, #f59e0b, #fbbf24)",
              borderRadius: "2px",
              display: "flex",
            }}
          />

          {/* Subtitle */}
          <div
            style={{
              marginTop: "24px",
              fontSize: "22px",
              fontWeight: 400,
              color: "rgba(255, 255, 255, 0.7)",
              display: "flex",
            }}
          >
            Forums, Chat, Character Sheets, Quests & More
          </div>
        </div>

        {/* URL at bottom */}
        <div
          style={{
            position: "absolute",
            bottom: "30px",
            fontSize: "20px",
            fontWeight: 500,
            color: "rgba(255, 255, 255, 0.6)",
            display: "flex",
          }}
        >
          guildforger.online
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  );
}
