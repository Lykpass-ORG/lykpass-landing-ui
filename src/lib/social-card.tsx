import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { LOGO_LYK, LOGO_ORANGE, LOGO_PASS, LOGO_TICKET, LOGO_VIEWBOX } from "@/lib/logo-paths";

export const cardSize = { width: 1200, height: 630 };

// The website's light theme (globals.css): the card is always drawn on paper.
const C = {
  paper: "#f6f3ec",
  surface: "#fdfbf7",
  tint: "#ece7dc",
  ink: "#0e2622",
  brand: "#ff5709",
  mute: "#55625d",
  muteOnInk: "#a9bdb6",
  line: "rgba(14, 38, 34, 0.16)",
};

// The ticket and where it tears.
const EDGE = 40;
const TICKET = { width: cardSize.width - EDGE * 2, height: cardSize.height - EDGE * 2 };
const STUB = 344;
const PAD = 52;
const NOTCH = 30;

async function assets() {
  // Cached so the cards can be prerendered at build time instead of on every request.
  "use cache";
  const fonts = join(process.cwd(), "src/assets/fonts");
  const [display, body, bodyBold, mono] = await Promise.all([
    readFile(join(fonts, "BarlowCondensed-SemiBold.ttf"), "base64"),
    readFile(join(fonts, "Geist-Medium.woff"), "base64"),
    readFile(join(fonts, "Geist-SemiBold.woff"), "base64"),
    readFile(join(fonts, "GeistMono-Medium.ttf"), "base64"),
  ]);
  return { display, body, bodyBold, mono };
}

/** Fonts are cached as base64 strings (binary does not survive the cache); decode to an ArrayBuffer. */
const ab = (b64: string) => {
  const u = Buffer.from(b64, "base64");
  return u.buffer.slice(u.byteOffset, u.byteOffset + u.byteLength) as ArrayBuffer;
};

/** The Lykpass wordmark as on the website: ink "LYK" and ticket, orange "PASS". */
function Wordmark({ height = 48 }: { height?: number }) {
  return (
    <svg width={Math.round((height * 529) / 159)} height={height} viewBox={LOGO_VIEWBOX}>
      {LOGO_LYK.map((d) => (
        <path key={d.slice(0, 16)} d={d} fill={C.ink} />
      ))}
      {LOGO_PASS.map((d) => (
        <path key={d.slice(0, 16)} d={d} fill={LOGO_ORANGE} />
      ))}
      <path d={LOGO_TICKET} fill={C.ink} />
    </svg>
  );
}

/**
 * A ticket code drawn the way the app draws its own (ink modules, orange eyes). The pattern is
 * made up from a fixed seed: it is a picture of a code, it carries nothing and opens nothing.
 */
function CodePicture({ size }: { size: number }) {
  const n = 25;
  const eyes = [
    [0, 0],
    [n - 7, 0],
    [0, n - 7],
  ];
  const inEye = (x: number, y: number) => eyes.some(([ex, ey]) => x >= ex - 1 && x <= ex + 7 && y >= ey - 1 && y <= ey + 7);
  const inMark = (x: number, y: number) => Math.abs(x - 12) <= 2 && Math.abs(y - 12) <= 2;
  let seed = 20261212;
  const next = () => (seed = (seed * 1664525 + 1013904223) % 4294967296) / 4294967296;
  const dots: [number, number][] = [];
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (!inEye(x, y) && !inMark(x, y) && next() < 0.47) dots.push([x, y]);

  return (
    <svg width={size} height={size} viewBox={`0 0 ${n} ${n}`}>
      {dots.map(([x, y]) => (
        <rect key={`${x}-${y}`} x={x + 0.04} y={y + 0.04} width={0.92} height={0.92} rx={0.3} fill={C.ink} />
      ))}
      {eyes.map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <rect x={x + 0.5} y={y + 0.5} width={6} height={6} rx={1.7} fill="none" stroke={C.ink} strokeWidth={1} />
          <rect x={x + 2} y={y + 2} width={3} height={3} rx={0.9} fill={C.brand} />
        </g>
      ))}
      <rect x={10.2} y={10.2} width={4.6} height={4.6} rx={1.2} fill={C.ink} />
      <rect x={11.4} y={11.4} width={2.2} height={2.2} rx={0.6} fill={C.brand} />
    </svg>
  );
}

// Boris is drawn 48 wide; his party hat reaches 16 above the head.
const BORIS = { width: 96, hat: 32, row: 92 };

/** Boris, the AI assistant, as components/Boris.tsx draws him, held still. */
function BorisPicture() {
  return (
    <svg width={BORIS.width} height={(BORIS.width * 64) / 48} viewBox="0 -16 48 64">
      <defs>
        <radialGradient id="skin" cx="38%" cy="30%" r="78%">
          <stop offset="0%" stopColor="#ff9a5c" />
          <stop offset="48%" stopColor="#ff5f14" />
          <stop offset="100%" stopColor="#d93f00" />
        </radialGradient>
        <linearGradient id="sheen" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fff" stopOpacity=".55" />
          <stop offset="100%" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="hat" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#1d4a42" />
          <stop offset="55%" stopColor="#0e2622" />
          <stop offset="100%" stopColor="#081a17" />
        </linearGradient>
      </defs>
      <ellipse cx="24" cy="46.6" rx="12.5" ry="1.4" fill="#0e2622" fillOpacity=".16" />
      <path d="M24 4.5C35.2 4.5 43.6 15.6 43.6 27.4C43.6 38.2 35.2 45 24 45C12.8 45 4.4 38.2 4.4 27.4C4.4 15.6 12.8 4.5 24 4.5Z" fill="url(#skin)" />
      <path d="M9.2 35.6C12.4 40.6 17.6 43.2 24 43.2C30.4 43.2 35.6 40.6 38.8 35.6" fill="none" stroke="#ffb07a" strokeOpacity=".45" strokeWidth="1.1" strokeLinecap="round" />
      <ellipse cx="17.2" cy="12.6" rx="6.6" ry="3.6" fill="url(#sheen)" transform="rotate(-24 17.2 12.6)" />
      <g transform="translate(1.6 0) rotate(-14 24 7)">
        <path d="M16.4 7.3L24 -11.4L31.6 7.3Q24 9.8 16.4 7.3Z" fill="url(#hat)" />
        <circle cx="21.4" cy="-0.6" r="1.35" fill="#ff8a52" />
        <circle cx="26.2" cy="2.8" r="1.25" fill="#fff2ea" />
        <circle cx="24" cy="-5.6" r="1.05" fill="#fff2ea" />
        <circle cx="19.8" cy="4.6" r="1.1" fill="#ffb07a" />
        <circle cx="25.6" cy="-2.6" r=".9" fill="#ff8a52" />
        <path d="M16.2 7.1Q24 9.9 31.8 7.1" fill="none" stroke="#ffe0cd" strokeWidth="2.3" strokeLinecap="round" />
        <circle cx="24" cy="-12.3" r="3" fill="#fff2ea" />
        <circle cx="24.9" cy="-11.5" r="1.6" fill="#ffd2b8" fillOpacity=".8" />
      </g>
      <ellipse cx="11.6" cy="31.4" rx="2.9" ry="1.7" fill="#c42f00" fillOpacity=".32" />
      <ellipse cx="36.4" cy="31.4" rx="2.9" ry="1.7" fill="#c42f00" fillOpacity=".32" />
      <rect x="15" y="19.6" width="5.2" height="10.8" rx="2.6" fill="#0e2622" />
      <rect x="27.8" y="19.6" width="5.2" height="10.8" rx="2.6" fill="#0e2622" />
      <circle cx="16.8" cy="21.9" r="1.15" fill="#fff" />
      <circle cx="29.6" cy="21.9" r="1.15" fill="#fff" />
      <path d="M20.4 34.6Q24 37.6 27.6 34.6" fill="none" stroke="#0e2622" strokeWidth="1.9" strokeLinecap="round" />
    </svg>
  );
}

/** A half circle bitten out of the ticket's edge where the perforation meets it. */
function Notch({ top }: { top: boolean }) {
  return (
    <div
      style={{
        position: "absolute",
        left: TICKET.width - STUB - NOTCH / 2,
        [top ? "top" : "bottom"]: -NOTCH / 2,
        width: NOTCH,
        height: NOTCH,
        borderRadius: NOTCH,
        background: C.paper,
        display: "flex",
      }}
    />
  );
}

/**
 * The share card for Open Graph and Twitter, in the website's own design: a ticket on paper.
 * The message is on the ticket, in the page's language, and Boris says hello from its corner; past
 * the perforation, the stub carries the code and the stamp it gets at the door.
 */
export async function renderSocialCard(t: Dictionary, host: string) {
  const a = await assets();
  // Fit the longest line to the column: Barlow Condensed SemiBold runs about 0.42em per character.
  const column = TICKET.width - STUB - PAD * 2;
  const longest = Math.max(t.hero.l1.length, t.hero.l2.length, t.hero.l3.length + 1.5);
  const headline = Math.round(Math.max(64, Math.min(88, column / (longest * 0.42))));
  const stamp = t.hero.stamp.toUpperCase();

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: C.paper,
          color: C.ink,
          fontFamily: "Geist",
        }}
      >
        <div
          style={{
            display: "flex",
            position: "relative",
            width: TICKET.width,
            height: TICKET.height,
            borderRadius: 22,
            background: C.surface,
            border: `1.5px solid ${C.line}`,
            boxShadow: "0 28px 60px -34px rgba(14, 38, 34, 0.45)",
          }}
        >
          {/* The ticket: who we are and what we do */}
          <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", flex: 1, padding: PAD }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: BORIS.row }}>
              <Wordmark height={50} />
              {/* Boris introduces himself, as on his own page; the languages we speak are under his words. */}
              <div style={{ display: "flex", alignItems: "center" }}>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 9 }}>
                  <div style={{ display: "flex", position: "relative", padding: "5px 18px 9px", borderRadius: 12, background: C.tint }}>
                    <span style={{ fontFamily: "Barlow Condensed", fontSize: 32, lineHeight: 1 }}>{t.boris.page.hello}</span>
                    <div style={{ position: "absolute", right: -6, top: 17, width: 14, height: 14, borderRadius: 3, background: C.tint, transform: "rotate(45deg)", display: "flex" }} />
                  </div>
                  <span style={{ fontFamily: "Geist Mono", fontSize: 14, letterSpacing: 1, color: C.mute }}>{t.boris.page.helloMeta.toUpperCase()}</span>
                </div>
                <div style={{ display: "flex", position: "relative", width: BORIS.width, height: BORIS.row, marginLeft: 16 }}>
                  <div style={{ display: "flex", position: "absolute", left: 0, top: -BORIS.hat - 2 }}>
                    <BorisPicture />
                  </div>
                </div>
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-start",
                  fontFamily: "Barlow Condensed",
                  fontSize: headline,
                  lineHeight: 0.96,
                  letterSpacing: -0.5,
                }}
              >
                <span>{t.hero.l1}</span>
                <span>{t.hero.l2}</span>
                <span
                  style={{
                    display: "flex",
                    marginTop: headline * 0.1,
                    marginLeft: -headline * 0.12,
                    padding: `${headline * 0.02}px ${headline * 0.16}px ${headline * 0.09}px`,
                    borderRadius: headline * 0.1,
                    background: C.brand,
                  }}
                >
                  {t.hero.l3}
                </span>
              </div>
            </div>

            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 24 }}>
              <span
                style={{
                  display: "flex",
                  flexShrink: 0,
                  padding: "12px 22px",
                  borderRadius: 8,
                  background: C.ink,
                  color: C.paper,
                  fontWeight: 600,
                  fontSize: 23,
                }}
              >
                {t.common.findEvents}
              </span>
              {/* Two short lines, so no language has to wrap. */}
              <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 5, fontFamily: "Geist Mono", fontSize: 17, letterSpacing: 0.5, color: C.mute }}>
                <span>{t.card.left.toUpperCase()}</span>
                <span>{t.card.right.toUpperCase()}</span>
              </div>
            </div>
          </div>

          {/* The stub: the code, and the stamp it gets at the door */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "space-between",
              position: "relative",
              width: STUB,
              padding: "40px 0 38px",
              borderRadius: "0 20px 20px 0",
              background: C.ink,
              color: "#fff",
              borderLeft: `3px dashed ${C.surface}`,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", width: STUB - 76, fontFamily: "Geist Mono", fontSize: 16, letterSpacing: 1.5, color: C.muteOnInk }}>
              <span>No. 7Q4MX2</span>
              <span>1 / 1</span>
            </div>

            <div style={{ display: "flex", position: "relative", padding: 20, borderRadius: 18, background: "#fff" }}>
              <CodePicture size={228} />
              <div
                style={{
                  position: "absolute",
                  left: stamp.length > 9 ? -12 : 14,
                  bottom: -26,
                  display: "flex",
                  padding: "2px 16px 6px",
                  border: `4px solid ${C.brand}`,
                  borderRadius: 10,
                  background: C.ink,
                  color: C.brand,
                  fontFamily: "Barlow Condensed",
                  fontSize: 44,
                  letterSpacing: 3,
                  lineHeight: 1.05,
                  transform: "rotate(-8deg)",
                }}
              >
                {stamp}
              </div>
            </div>

            <span style={{ display: "flex", fontFamily: "Geist Mono", fontSize: 21, letterSpacing: 1, color: "#fff" }}>{host}</span>
          </div>

          <Notch top />
          <Notch top={false} />
        </div>
      </div>
    ),
    {
      ...cardSize,
      fonts: [
        { name: "Barlow Condensed", data: ab(a.display), weight: 600, style: "normal" },
        { name: "Geist", data: ab(a.body), weight: 500, style: "normal" },
        { name: "Geist", data: ab(a.bodyBold), weight: 600, style: "normal" },
        { name: "Geist Mono", data: ab(a.mono), weight: 500, style: "normal" },
      ],
    },
  );
}
