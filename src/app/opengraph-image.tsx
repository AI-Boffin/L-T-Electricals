import { ImageResponse } from "next/og";
import { business } from "@/lib/business";

export const alt = "L&T Electrical Solutions Ltd — Electrical work done properly. Local electrician in Blackburn, Darwen, Accrington and Great Harwood.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: "100%", height: "100%", padding: "56px 64px", background: "linear-gradient(120deg, #061335 0%, #0c1a4b 60%, #2553ff 100%)", color: "white", fontFamily: "sans-serif" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 62, height: 62, borderRadius: 16, background: "#ffd33d" }}><svg width="38" height="44" viewBox="0 0 24 24"><path fill="#0c1a4b" d="M13 2 3 14h8l-1 8 11-13h-8l1-7z" /></svg></div>
          <span style={{ fontSize: 36, fontWeight: 700 }}>{business.name}</span>
        </div>
        <span style={{ fontSize: 22, padding: "12px 20px", border: "1px solid #ffffff40", borderRadius: 30 }}>20+ years of experience</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <span style={{ fontSize: 80, fontWeight: 700, lineHeight: 1.08 }}>Electrical work</span>
        <span style={{ fontSize: 80, fontWeight: 700, lineHeight: 1.08, color: "#ffd33d" }}>done properly.</span>
        <span style={{ marginTop: 24, fontSize: 26 }}>Soffit lighting · Home EV chargers · Rewires · EICRs</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 15, borderTop: "1px solid #ffffff40", paddingTop: 24 }}>
        <span style={{ fontSize: 24 }}>Blackburn · Darwen · Accrington · Great Harwood</span>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 23 }}><span style={{ color: "#ffd33d", fontWeight: 700 }}>Call Liam: {business.phone}</span><span>lntelectricals.co.uk</span></div>
      </div>
    </div>, size,
  );
}
