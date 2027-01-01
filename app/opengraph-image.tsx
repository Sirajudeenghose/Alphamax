import { ImageResponse } from "next/og";

export const runtime = "nodejs";
export const alt =
  "Alphamax — Dance & Event Management in Kanchipuram, Tamil Nadu";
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
          backgroundColor: "#050505",
          backgroundImage:
            "radial-gradient(circle at 50% 42%, rgba(245, 158, 11, 0.20) 0%, rgba(245, 158, 11, 0.06) 36%, rgba(5, 5, 5, 0) 70%)",
          padding: "56px 68px",
          fontFamily: "sans-serif",
          color: "#ffffff",
          position: "relative",
        }}
      >
        {/* Inner thin amber frame */}
        <div
          style={{
            position: "absolute",
            top: "28px",
            right: "28px",
            bottom: "28px",
            left: "28px",
            border: "1px solid rgba(251, 191, 36, 0.28)",
            display: "flex",
          }}
        />

        {/* Top hairline accent */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "14px",
            }}
          >
            <div
              style={{
                width: "28px",
                height: "1px",
                backgroundColor: "rgba(251, 191, 36, 0.7)",
                display: "flex",
              }}
            />
            <span
              style={{
                fontSize: "15px",
                letterSpacing: "0.32em",
                color: "rgba(252, 211, 77, 0.9)",
                textTransform: "uppercase",
                fontWeight: 400,
              }}
            >
              KANCHIPURAM · TAMIL NADU
            </span>
          </div>
          <span
            style={{
              fontSize: "13px",
              letterSpacing: "0.26em",
              color: "rgba(255, 255, 255, 0.45)",
              textTransform: "uppercase",
            }}
          >
            ALL OVER TN
          </span>
        </div>

        {/* Center wordmark */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            gap: "20px",
          }}
        >
          <div
            style={{
              fontSize: "112px",
              fontWeight: 300,
              letterSpacing: "-0.03em",
              lineHeight: 1,
              color: "#ffffff",
              display: "flex",
            }}
          >
            Alphamax
          </div>
          <div
            style={{
              width: "72px",
              height: "1px",
              backgroundColor: "rgba(251, 191, 36, 0.55)",
              display: "flex",
            }}
          />
          <div
            style={{
              fontSize: "24px",
              fontWeight: 300,
              letterSpacing: "0.06em",
              color: "rgba(212, 212, 216, 0.9)",
              display: "flex",
            }}
          >
            Dance &amp; Event Management · Weddings · Corporate · Choreography
          </div>
        </div>

        {/* Bottom bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
            borderTop: "1px solid rgba(255, 255, 255, 0.12)",
            paddingTop: "22px",
          }}
        >
          <span
            style={{
              fontSize: "18px",
              fontWeight: 300,
              letterSpacing: "0.14em",
              color: "rgba(252, 211, 77, 0.9)",
            }}
          >
            +91 90251 61757
          </span>
          <span
            style={{
              fontSize: "18px",
              fontWeight: 300,
              letterSpacing: "0.08em",
              color: "rgba(255, 255, 255, 0.72)",
            }}
          >
            @alphamax_company
          </span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
