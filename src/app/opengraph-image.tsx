import { ImageResponse } from "next/og";

export const alt = "SAFWAH — Crypto in. Dirhams out.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%", height: "100%", background: "#ffffff", display: "flex",
          flexDirection: "column", justifyContent: "space-between", padding: 80,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ width: 40, height: 40, borderRadius: 11, background: "#131316", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{ width: 13, height: 13, borderRadius: 99, background: "#ffffff" }} />
          </div>
          <div style={{ fontSize: 34, fontWeight: 600, color: "#131316" }}>safwah</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div style={{ fontSize: 92, fontWeight: 700, letterSpacing: -4, color: "#131316", lineHeight: 1 }}>
            Crypto in. Dirhams out.
          </div>
          <div style={{ fontSize: 34, color: "#63636b" }}>
            The payment rail for the UAE — live on Polygon
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 26, color: "#63636b" }}>
          <div style={{ width: 13, height: 13, borderRadius: 99, background: "#17a34a" }} />
          <div style={{ display: "flex" }}>USDT · ETH → AED · 0% fee · on-chain VAT &amp; loyalty</div>
        </div>
      </div>
    ),
    { ...size }
  );
}
