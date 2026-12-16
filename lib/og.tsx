import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };

/** Shared Open Graph image design: brand band, page label and title. */
export function renderOg({ label, title }: { label: string; title: string }) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "linear-gradient(135deg, #0f2b27 0%, #0f5a4f 100%)",
          color: "#ecf1ef",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 16,
              background: "#ecf1ef",
              color: "#0f5a4f",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 40,
              fontWeight: 700,
            }}
          >
            A
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 30, fontWeight: 700 }}>Al Alamiya</div>
            <div style={{ fontSize: 18, letterSpacing: 2, color: "#b5c4bf" }}>OVERSEAS EMPLOYMENT PROMOTERS</div>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ width: 64, height: 3, background: "#d8b25a", marginBottom: 28 }} />
          <div style={{ fontSize: 24, color: "#d8b25a", letterSpacing: 3, marginBottom: 16 }}>{label.toUpperCase()}</div>
          <div style={{ fontSize: 60, fontWeight: 700, lineHeight: 1.1, maxWidth: 980 }}>{title}</div>
        </div>
        <div style={{ fontSize: 22, color: "#b5c4bf" }}>G-9 Markaz, Islamabad, Pakistan</div>
      </div>
    ),
    ogSize,
  );
}
