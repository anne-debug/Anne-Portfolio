"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * The Gap, told by scrolling.
 *
 * The section pins when it reaches the top of the window. Each further stretch
 * of scroll brings in one more place a builder has to go check — an agent, a
 * workflow, a tool, a knowledge base, the chat — and highlights it in IBM
 * blue while the earlier ones dim. A pulse runs from the builder's desk to
 * that place. After the fifth, all five stand together, the pile-up the text
 * describes, and the page lets go. Scrolling back up runs it backwards.
 *
 * The art is the isometric builder from the team's research playback (the
 * Target User slides). Everything laid over it is placed in the picture's own
 * pixel space, as percentages of a canvas with the picture's aspect ratio and
 * sized in `cqw`, so the composition scales as one piece — the rule in
 * `CLAUDE.md`. Tile content is fictional.
 *
 * With reduced motion there is no pin: the final state is shown as a still.
 */

/** The picture's own pixels; every coordinate below is in this space. */
const W = 664;
const H = 582;

/** Where the builder's laptop meets its dotted line. Pulses start here. */
const DESK = "M250 283";

/** The picture's dotted links, traced by eye, for the idle signals. */
const LINKS: string[] = [
  "M250 283 L357 225 L414 255",
  "M520 318 L612 369 L585 384",
  "M532 404 L476 434",
  "M438 455 L414 482 L313 424",
];

type Tile = {
  /** Top-left corner of the tile, in picture pixels. */
  x: number;
  y: number;
  /** The node in the picture the tile belongs to, in picture pixels. */
  node: [number, number];
  /** The pulse's route from the desk to that node. */
  route: string;
  kind: string;
  line: string;
  tag: string;
  tone: "red" | "yellow" | "blue";
  glyph: "chat" | "agent" | "flow" | "log" | "chart";
};

const TONES = {
  red: { bg: "#FFD7D9", fg: "#A2191F" },
  yellow: { bg: "#FCF4D6", fg: "#8E6A00" },
  blue: { bg: "#D0E2FF", fg: "#0043CE" },
} as const;

/** In the order they arrive. Fictional throughout. */
const TILES: Tile[] = [
  {
    x: 20, y: 70, node: [140, 222], route: `${DESK} L190 252 L140 222`,
    kind: "Chat", line: "\u201cWhere is my agent?\u201d", tag: "No answer", tone: "blue", glyph: "chat",
  },
  {
    x: 370, y: 20, node: [452, 150], route: `${DESK} L357 225 L452 150`,
    kind: "Agent", line: "Invoice triage", tag: "Run failed", tone: "red", glyph: "agent",
  },
  {
    x: 420, y: 205, node: [468, 280], route: `${DESK} L357 225 L414 255 L468 280`,
    kind: "Workflow", line: "Onboarding", tag: "Latency up", tone: "yellow", glyph: "flow",
  },
  {
    x: 410, y: 470, node: [470, 438], route: `${DESK} L330 330 L470 438`,
    kind: "Tool", line: "CRM lookup", tag: "Key expires in 2 days", tone: "yellow", glyph: "log",
  },
  {
    x: 20, y: 420, node: [290, 405], route: `${DESK} L270 345 L290 405`,
    kind: "Knowledge base", line: "Policy docs", tag: "Unused 30 days", tone: "blue", glyph: "chart",
  },
];

/** Stages: 0 the bare picture, 1–5 one tile each, 6 all five together. */
const LAST = TILES.length + 1;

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
      {kind === "chat" && <path {...common} d="M2.5 3.5h11v7h-6l-3 2.5v-2.5h-2z" />}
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
      {kind === "log" && <path {...common} d="M8 2.5l6 11H2zM8 7v3M8 12h.01" />}
      {kind === "chart" && <path {...common} d="M2.5 13.5h11M4.5 11V8M8 11V4.5M11.5 11V6.5" />}
    </svg>
  );
}

function Picture({ stage, still }: { stage: number; still: boolean }) {
  const active = stage >= 1 && stage <= TILES.length ? stage - 1 : -1;

  return (
    <div
      className="gap-canvas relative w-full select-none"
      style={{ aspectRatio: `${W} / ${H}`, containerType: "inline-size" }}
    >
      {/* White-background art. On the light page it multiplies into the
          cream; on the dark page the canvas becomes a pale panel for it. */}
      <Image
        src="/images/ibm/gap/builder-isometric.832c0590.png"
        alt="An isometric illustration of a builder at a laptop, linked by dotted lines to a stack of platform screens, a security shield, a cloud and a phone."
        width={W}
        height={H}
        sizes="(width < 810px) 92vw, 560px"
        className="gap-art absolute inset-0 h-full w-full"
      />

      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
        aria-hidden
      >
        {/* Idle signals on the picture's own links. */}
        {!still &&
          LINKS.map((d, i) => (
            <circle key={d} r="4" fill="#0F62FE" opacity="0.75">
              <animateMotion dur="3.2s" begin={`${i * 0.8}s`} repeatCount="indefinite" path={d} />
            </circle>
          ))}

        {/* The active place: its route lit, a pulse running down it, and a
            ring on the node. Keyed to the stage so it replays each step. */}
        {active >= 0 && (
          <g key={active}>
            <path
              d={TILES[active].route}
              fill="none"
              stroke="#0F62FE"
              strokeWidth="2"
              strokeDasharray="3 5"
              strokeLinecap="round"
              opacity="0.9"
            />
            <circle
              r="5.5"
              fill="#0F62FE"
              className={still ? "" : "gap-pulse"}
              style={{ offsetPath: `path("${TILES[active].route}")` }}
            />
            <circle
              cx={TILES[active].node[0]}
              cy={TILES[active].node[1]}
              r="16"
              fill="none"
              stroke="#0F62FE"
              strokeWidth="2"
              className={still ? "" : "gap-ring"}
              style={{ transformOrigin: `${TILES[active].node[0]}px ${TILES[active].node[1]}px` }}
            />
          </g>
        )}
      </svg>

      {TILES.map((t, i) => {
        const arrived = stage > i;
        const isActive = i === active;
        const together = stage >= LAST;
        const opacity = !arrived ? 0 : isActive || together ? 1 : 0.4;
        return (
          <div
            key={t.kind}
            aria-hidden
            className="absolute flex items-start rounded-[0.6cqw] border text-left"
            style={{
              left: `${(t.x / W) * 100}%`,
              top: `${(t.y / H) * 100}%`,
              width: "36cqw",
              gap: "1.5cqw",
              padding: "1.5cqw 1.8cqw",
              background: "#ffffff",
              borderColor: isActive ? "#0F62FE" : "#e0e0e0",
              boxShadow: isActive
                ? "0 0 0 1px #0F62FE, 0 1.2cqw 3cqw rgba(15,98,254,0.25)"
                : "0 0.6cqw 1.8cqw rgba(22,22,22,0.14)",
              opacity,
              transform: !arrived
                ? "translateY(2.5cqw) scale(0.9)"
                : isActive
                  ? "translateY(0) scale(1.04)"
                  : "translateY(0) scale(1)",
              transition: still
                ? "none"
                : "opacity 400ms cubic-bezier(0.2,0,0.38,0.9), transform 500ms cubic-bezier(0.34,1.56,0.64,1), border-color 300ms, box-shadow 300ms",
              zIndex: isActive ? 20 : i + 1,
            }}
          >
            <span
              className="flex shrink-0 items-center justify-center rounded-[0.5cqw] text-white"
              style={{ width: "5cqw", height: "5cqw", background: "#0F62FE" }}
            >
              <Glyph kind={t.glyph} />
            </span>
            <span className="flex min-w-0 flex-col" style={{ gap: "0.4cqw" }}>
              <span
                className="font-semibold uppercase leading-none tracking-[0.06em]"
                style={{ fontSize: "1.55cqw", color: "#6f6f6f" }}
              >
                {t.kind}
              </span>
              <span
                className="truncate font-semibold leading-tight"
                style={{ fontSize: "2.3cqw", color: "#161616" }}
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

/** Five dots and a count, in the corner under the picture. */
function Progress({ stage }: { stage: number }) {
  const shown = Math.min(stage, TILES.length);
  return (
    <div aria-hidden className="flex items-center gap-3 font-mono text-[13px] text-light-grey">
      <span className="tabular-nums">
        {String(shown).padStart(2, "0")} / {String(TILES.length).padStart(2, "0")}
      </span>
      <span className="flex gap-1.5">
        {TILES.map((t, i) => (
          <span
            key={t.kind}
            className="h-1.5 w-1.5 rounded-full transition-colors duration-300"
            style={{ background: i < shown ? "#0F62FE" : "currentColor", opacity: i < shown ? 1 : 0.35 }}
          />
        ))}
      </span>
    </div>
  );
}

/**
 * The pinned scene: `children` is the section's heading and text, on the
 * left from tablet up and under the picture on a phone.
 */
export function GapScene({ children }: { children: ReactNode }) {
  const wrap = useRef<HTMLDivElement>(null);
  const [stage, setStage] = useState(0);
  const [still, setStill] = useState(false);

  useEffect(() => {
    const node = wrap.current;
    if (!node) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    const measure = () => {
      frame = 0;
      if (reduce.matches) {
        setStill(true);
        setStage(LAST);
        return;
      }
      const rect = node.getBoundingClientRect();
      const run = rect.height - window.innerHeight;
      const p = run > 0 ? Math.min(1, Math.max(0, -rect.top / run)) : 1;
      setStage(Math.min(LAST, Math.floor(p * (LAST + 1))));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    /* The tall wrapper is the scroll the story takes; the sticky child is
       what stays on screen. Shorter on a phone. Without motion it is just
       the child. */
    <div ref={wrap} className={still ? "w-full" : "w-full h-[220vh] tablet:h-[300vh]"}>
      <div
        className={
          still
            ? "w-full"
            : "sticky top-0 flex h-[100svh] w-full items-center pt-[72px] tablet:pt-0"
        }
      >
        <div className="grid w-full grid-cols-1 items-center gap-6 tablet:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] tablet:gap-10">
          <div className="order-2 tablet:order-1">{children}</div>
          <div className="order-1 flex w-full flex-col gap-3 tablet:order-2">
            <Picture stage={stage} still={still} />
            {!still && <Progress stage={stage} />}
          </div>
        </div>
      </div>
    </div>
  );
}
