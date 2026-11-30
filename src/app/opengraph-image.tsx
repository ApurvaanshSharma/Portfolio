import { ImageResponse } from "next/og";

export const alt = "Apurvaansh Sharma, security engineer in training";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Fetch a subset of Archivo (as TTF) from Google Fonts at build time; fall back to the default font. */
async function archivo(wdth: number, wght: number, text: string) {
  "use cache";
  try {
    const css = await fetch(
      `https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@${wdth},${wght}&text=${encodeURIComponent(text)}`,
    ).then((r) => r.text());
    const url = css.match(/src: url\((.+?)\) format\('(?:opentype|truetype)'\)/)?.[1];
    if (!url) return null;
    return await fetch(url).then((r) => r.arrayBuffer());
  } catch {
    return null;
  }
}

// A sparse node field on the right, with a few decoys.
const nodes = Array.from({ length: 30 }, (_, i) => ({
  x: 800 + ((i * 131) % 360),
  y: 50 + ((i * 89) % 530),
  decoy: i % 7 === 3,
  lit: i % 3 === 0,
}));

export default async function OpengraphImage() {
  const line1 = "Apurvaansh";
  const line2 = "Sharma";
  const small = "Cybersecurity, AI-agent security, threat detection. Building checkpoints for systems that act on their own.";
  const [wide, cond, body] = await Promise.all([
    archivo(125, 900, line1),
    archivo(62.5, 200, line2),
    archivo(100, 400, small),
  ]);
  const fonts = [
    wide && { name: "Wide", data: wide, weight: 900 as const, style: "normal" as const },
    cond && { name: "Cond", data: cond, weight: 200 as const, style: "normal" as const },
    body && { name: "Body", data: body, weight: 400 as const, style: "normal" as const },
  ].filter(Boolean) as { name: string; data: ArrayBuffer; weight: 900 | 200 | 400; style: "normal" }[];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          background: "#0f0f12",
          color: "#e7e5de",
          fontFamily: body ? "Body" : "sans-serif",
        }}
      >
        {nodes.map((n, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              left: n.x,
              top: n.y,
              width: n.decoy ? 18 : 6,
              height: n.decoy ? 18 : 6,
              borderRadius: 9999,
              border: n.decoy ? "2px solid #9c8cff" : "none",
              background: n.decoy ? "transparent" : n.lit ? "#cbff3f" : "rgba(231,229,222,0.3)",
            }}
          />
        ))}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "64px 72px",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 26, color: "#8b8b94" }}>
            <div style={{ width: 12, height: 12, borderRadius: 9999, background: "#cbff3f" }} />
            Cybersecurity, AI-agent security, threat detection
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{
                fontFamily: wide ? "Wide" : "sans-serif",
                fontWeight: 900,
                fontSize: wide ? 118 : 128,
                letterSpacing: -4,
                lineHeight: 0.9,
              }}
            >
              {line1}
            </div>
            <div
              style={{
                fontFamily: cond ? "Cond" : "sans-serif",
                fontWeight: 200,
                fontSize: 136,
                lineHeight: 1,
                color: "#cbff3f",
                marginLeft: 6,
              }}
            >
              {line2}
            </div>
            <div style={{ marginTop: 28, fontSize: 28, color: "#8b8b94", maxWidth: 760, lineHeight: 1.3 }}>
              Building checkpoints for systems that act on their own.
            </div>
          </div>
        </div>
      </div>
    ),
    { ...size, fonts },
  );
}
