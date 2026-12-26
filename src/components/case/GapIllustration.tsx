"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

/**
 * The Gap, drawn: a builder at a desk, the platform around them, and the
 * places their work is scattered across popping up one after another.
 *
 * The base is the isometric illustration from the team's research playback
 * (the Target User slides). Over it, two things move:
 *
 * - Signals run along the illustration's own dotted links, from the desk to
 *   the platform and round to the phone, so the picture reads as connected.
 * - Five tiles appear in turn, each a place the builder has to go to find
 *   something: the chat, agents, workflows, run logs, metrics. They pile up
 *   rather than replace each other, which is the point — nothing gathers them.
 *
 * Built as one composition, as `CLAUDE.md` asks: a canvas with the picture's
 * aspect ratio, every overlay placed in percentages of it and sized in `cqw`,
 * so the whole thing scales as one piece and nothing is rearranged at a
 * breakpoint. Tile labels are fictional placeholders, not product UI.
 *
 * It plays once, when it scrolls into view. With reduced motion everything is
 * shown at once and the signals stay still.
 */

/** The picture's own pixels; every coordinate below is in this space. */
const W = 664;
const H = 582;

/**
 * The dotted links in the picture, traced by eye. Polylines in picture
 * pixels; the signals ride along them.
 */
const LINKS: string[] = [
  "M250 283 L357 225 L414 255",
  "M520 318 L612 369 L585 384",
  "M532 404 L476 434",
  "M438 455 L414 482 L313 424",
];

type Tile = {
  /** Top-left corner in picture pixels. */
  x: number;
  y: number;
  /** The artifact type, set small and grey above the line. */
  kind: string;
  line: string;
  /** The status tag: Carbon red, yellow or blue. */
  tag: string;
  tone: "red" | "yellow" | "blue";
  glyph: "chat" | "agent" | "flow" | "log" | "chart";
};

const TONES = {
  red: { bg: "#FFD7D9", fg: "#A2191F" },
  yellow: { bg: "#FCF4D6", fg: "#8E6A00" },
  blue: { bg: "#D0E2FF", fg: "#0043CE" },
} as const;

/** Fictional throughout: no real agent, workflow or number. */
const TILES: Tile[] = [
  { x: 370, y: 20, kind: "Agent", line: "Invoice triage", tag: "Run failed", tone: "red", glyph: "agent" },
  { x: 420, y: 205, kind: "Workflow", line: "Onboarding", tag: "Latency up", tone: "yellow", glyph: "flow" },
  { x: 410, y: 470, kind: "Tool", line: "CRM lookup", tag: "Key expires in 2 days", tone: "yellow", glyph: "log" },
  { x: 20, y: 420, kind: "Knowledge base", line: "Policy docs", tag: "Unused 30 days", tone: "blue", glyph: "chart" },
  { x: 20, y: 70, kind: "Chat", line: "\u201cWhere is my agent?\u201d", tag: "No answer", tone: "blue", glyph: "chat" },
];

function Glyph({ kind }: { kind: Tile["glyph"] }) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  return (
    <svg viewBox="0 0 16 16" className="h-[62%] w-[62%]" aria-hidden>
      {kind === "chat" && (
        <path {...common} d="M2.5 3.5h11v7h-6l-3 2.5v-2.5h-2z" />
      )}
      {kind === "agent" && (
        <>
          <rect {...common} x="3" y="5" width="10" height="8" rx="2" />
          <path {...common} d="M8 2.5V5M6 9h.01M10 9h.01" />
        </>
      )}
      {kind === "flow" && (
        <>
          <rect {...common} x="1.5" y="2.5" width="4" height="4" rx="1" />
          <rect {...common} x="10.5" y="9.5" width="4" height="4" rx="1" />
          <path {...common} d="M5.5 4.5h3v7h2" />
        </>
      )}
      {kind === "log" && (
        <path {...common} d="M8 2.5l6 11H2zM8 7v3M8 12h.01" />
      )}
      {kind === "chart" && (
        <path {...common} d="M2.5 13.5h11M4.5 11V8M8 11V4.5M11.5 11V6.5" />
      )}
    </svg>
  );
}

export function GapIllustration() {
  const ref = useRef<HTMLDivElement>(null);
  const [still, setStill] = useState(false);
  /** How many tiles have arrived. The newest is at full strength. */
  const [count, setCount] = useState(0);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          setStill(true);
          setCount(TILES.length);
          return;
        }
        TILES.forEach((_, i) =>
          timers.push(setTimeout(() => setCount(i + 1), 500 + i * 650)),
        );
      },
      { threshold: 0.35 },
    );
    io.observe(node);
    return () => {
      io.disconnect();
      timers.forEach(clearTimeout);
    };
  }, []);

  return (
    <div
      ref={ref}
      className="relative w-full select-none"
      style={{ aspectRatio: `${W} / ${H}`, containerType: "inline-size" }}
    >
      <Image
        src="/images/ibm/gap/builder-isometric.1c694d69.png"
        alt="An isometric illustration of a builder at a laptop, linked by dotted lines to a stack of platform screens, a security shield, a cloud and a phone."
        width={W}
        height={H}
        sizes="(width < 810px) 92vw, 560px"
        className="absolute inset-0 h-full w-full"
        priority={false}
      />

      {/* Signals on the picture's own links. */}
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden
      >
        {LINKS.map((d, i) => (
          <circle key={d} r="4.5" fill="#0F62FE" opacity={still ? 0 : 0.9}>
            {!still && (
              <animateMotion
                dur="3.2s"
                begin={`${i * 0.8}s`}
                repeatCount="indefinite"
                path={d}
                keyPoints="0;1"
                keyTimes="0;1"
                calcMode="linear"
              />
            )}
          </circle>
        ))}
      </svg>

      {/* The places the work is scattered across, arriving one by one.
          Older tiles dim as new ones land: the signals pile up and nothing
          gathers them. */}
      {TILES.map((t, i) => {
        const arrived = i < count;
        const newest = i === count - 1 || (still && i === TILES.length - 1);
        return (
          <div
            key={t.kind}
            aria-hidden
            className="absolute flex items-start rounded-[0.6cqw] border border-[#e0e0e0] bg-white text-left shadow-[0_0.6cqw_1.8cqw_rgba(22,22,22,0.14)]"
            style={{
              left: `${(t.x / W) * 100}%`,
              top: `${(t.y / H) * 100}%`,
              width: "36cqw",
              gap: "1.5cqw",
              padding: "1.5cqw 1.8cqw",
              opacity: arrived ? (newest ? 1 : 0.55) : 0,
              transform: arrived ? "translateY(0) scale(1)" : "translateY(2.5cqw) scale(0.9)",
              transition: still
                ? "none"
                : "opacity 450ms cubic-bezier(0.2,0,0.38,0.9), transform 550ms cubic-bezier(0.34,1.56,0.64,1)",
              zIndex: i + 1,
            }}
          >
            <span
              className="flex shrink-0 items-center justify-center rounded-[0.5cqw] bg-[#0F62FE] text-white"
              style={{ width: "5cqw", height: "5cqw" }}
            >
              <Glyph kind={t.glyph} />
            </span>
            <span className="flex min-w-0 flex-col" style={{ gap: "0.4cqw" }}>
              <span
                className="font-semibold uppercase leading-none tracking-[0.06em] text-[#6f6f6f]"
                style={{ fontSize: "1.55cqw" }}
              >
                {t.kind}
              </span>
              <span
                className="truncate font-semibold leading-tight text-[#161616]"
                style={{ fontSize: "2.3cqw" }}
              >
                {t.line}
              </span>
              <span
                className="w-fit rounded-full leading-none"
                style={{
                  fontSize: "1.6cqw",
                  padding: "0.45cqw 1.1cqw",
                  marginTop: "0.3cqw",
                  background: TONES[t.tone].bg,
                  color: TONES[t.tone].fg,
                }}
              >
                {t.tag}
              </span>
            </span>
          </div>
        );
      })}
    </div>
  );
}
