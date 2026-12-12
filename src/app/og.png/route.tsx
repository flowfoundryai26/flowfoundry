import { ImageResponse } from "next/og";

export const runtime = "nodejs";
export const revalidate = 86400;

export function GET() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        width: "100%",
        height: "100%",
        padding: "64px 76px",
        background: "#fbfaf6",
        color: "#18212b",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          fontSize: 32,
          color: "#204fbd",
        }}
      >
        FlowFoundry AI Solutions
      </div>
      <div
        style={{
          display: "flex",
          fontSize: 78,
          letterSpacing: "-4px",
          lineHeight: 1.03,
          maxWidth: 1050,
        }}
      >
        Building Intelligent Software for a Better Digital Future.
      </div>
      <div
        style={{
          display: "flex",
          borderTop: "1px solid #bfc5c8",
          paddingTop: 20,
          fontSize: 26,
        }}
      >
        Build Once. Automate Repeatedly.
      </div>
    </div>,
    { width: 1200, height: 630 },
  );
}
