"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

import { CURSOR, GITHUB, JAVASCRIPT, MONGODB, OPENAI, TYPESCRIPT } from "./brandIcons";
import { DESIGNS } from "./peelArt";

/**
 * "My toolkit": Anne's tool stickers tucked into a cabinet drawer, after the
 * Framer "Photo Pile" (Anne Profolio v4.0, node YgpHEnzvY).
 *
 * The stickers stand in a row behind a low drawer front, so only their tops
 * show. When the row scrolls into view they rise to that peeking height one
 * after another; under the pointer a sticker pops up out of the drawer and
 * straightens. No cards and no names: the logos are the content.
 *
 * Phones and tablets (below 1200px) have no hover, so there one tap anywhere
 * on the drawer makes every sticker bounce up out of it, one after another, and
 * straighten; another tap tucks them all back. Popped stickers stay upright and
 * only grow a little, so they keep clear of each other. On phones the stickers
 * are sized from the row's width so tilted neighbours never touch either
 * (Anne, 2026-11-22). Desktop is as before.
 *
 * Framer, Figma, Notion, Claude and React reuse the peel-board artwork
 * (peelArt.tsx). GPT and Cursor use the official marks from simple-icons
 * (brandIcons.ts), because the peel-board versions did not look like them.
 */

type Tool =
  | { name: string; peel: keyof typeof DESIGNS; tilt: number }
  | { name: string; path: string; color: string; tilt: number; under?: string };

const TOOLS: Tool[] = [
  { name: "Framer", peel: "framer", tilt: -8 },
  { name: "Figma", peel: "figma", tilt: 6 },
  { name: "Notion", peel: "notion", tilt: -4 },
  { name: "Claude", peel: "claude", tilt: 7 },
  { name: "React", peel: "react", tilt: -6 },
  { name: "Cursor", path: CURSOR, color: "#111111", tilt: 5 },
  { name: "ChatGPT", path: OPENAI, color: "#111111", tilt: -5 },
  { name: "TypeScript", path: TYPESCRIPT, color: "#3178C6", tilt: 6 },
  // the JS mark is a yellow square with the letters cut out; black shows through them
  { name: "JavaScript", path: JAVASCRIPT, color: "#F7DF1E", tilt: -7, under: "#111111" },
  { name: "MongoDB", path: MONGODB, color: "#47A248", tilt: 4 },
  { name: "GitHub", path: GITHUB, color: "#181717", tilt: -5 },
];

const shadow = { filter: "drop-shadow(0 2px 3px rgba(0,0,0,0.2))" };

function Sticker({ tool }: { tool: Tool }) {
  if ("peel" in tool) {
    const d = DESIGNS[tool.peel];
    return (
      <svg viewBox="0 0 300 300" className="size-full" aria-hidden>
        <g style={shadow}>{d.shape({ fill: d.cutColor, stroke: d.cutColor, strokeWidth: d.cut })}</g>
        {d.art}
      </svg>
    );
  }
  // a single-path mark: a thick white outline of the same path is the die-cut edge
  return (
    <svg viewBox="-3 -3 30 30" className="size-full" aria-hidden>
      <path d={tool.path} fill="#fff" stroke="#fff" strokeWidth={3.2} strokeLinejoin="round" style={shadow} />
      {tool.under ? <rect x={1} y={1} width={22} height={22} fill={tool.under} /> : null}
      <path d={tool.path} fill={tool.color} />
    </svg>
  );
}

export function StickerPile() {
  const reduce = useReducedMotion() ?? false;
  const [seen, setSeen] = useState(false);
  const [settled, setSettled] = useState(false);
  const [open, setOpen] = useState(false);
  // tap-to-pop is for phone and tablet widths only; desktop keeps hover alone
  const [tapMode, setTapMode] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 1199.98px)");
    const sync = () => {
      setTapMode(mq.matches);
      if (!mq.matches) setOpen(false);
    };
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  return (
    <div
      className={`relative mx-auto h-[60px] w-full max-w-[960px] [--drawer:28px] tablet:h-[88px] tablet:[--drawer:36px] desktop:h-[148px] desktop:[--drawer:48px] ${
        tapMode ? "cursor-pointer select-none" : ""
      }`}
      style={{ WebkitTapHighlightColor: "transparent" }}
      /* phones and tablets: one tap on the drawer pops every sticker out, the next tucks them back */
      onClick={tapMode ? () => setOpen((o) => !o) : undefined}
      role={tapMode ? "button" : undefined}
      tabIndex={tapMode ? 0 : undefined}
      aria-expanded={tapMode ? open : undefined}
      aria-label={tapMode ? (open ? "Tuck the tool stickers back" : "Pop out the tool stickers") : undefined}
      onKeyDown={
        tapMode
          ? (e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setOpen((o) => !o);
              }
            }
          : undefined
      }
    >
      {/* desktop 148 (Anne, 2026-11-20); phone 80 and tablet 100, just above the first version's 76/88 (Anne, 2026-11-22).
          Then a thinner drawer front on phone (28) and tablet (36), desktop keeps 48, so the
          box shrank by the same amount and the stickers keep the same room above them. */}
      {/* the row watches the viewport as a whole; each sticker follows */}
      <motion.ul
        aria-label="Tools I use"
        className="absolute inset-x-0 bottom-[var(--drawer)] flex items-end justify-between px-1 tablet:justify-center tablet:gap-4 tablet:px-4 desktop:gap-6"
        /* the row stands on the drawer's top edge; anything that drops lower than the drawer's bottom is cut off */
        style={{ clipPath: "inset(-400px -400px calc(2px - var(--drawer)) -400px)" }}
        onViewportEnter={() => setSeen(true)}
        viewport={{ once: true, amount: 0.5 }}
      >
        {TOOLS.map((t, i) => {
          const out = open;
          return (
            <motion.li
              key={t.name}
              /* phones: an eleventh of the row less a 6px gutter, so even tilted ~8deg the stickers keep clear of each other */
              className="relative aspect-square w-[calc(100%/11-6px)] max-w-[30px] shrink-0 tablet:size-[50px] tablet:max-w-none desktop:size-[64px]"
              title={t.name}
              variants={{
                // tucked: about a third of each sticker sits behind the drawer front; on the way in they rise from lower
                hidden: { y: "52%", rotate: t.tilt, scale: 1 },
                shown: {
                  y: "36%",
                  rotate: t.tilt,
                  scale: 1,
                  transition: { type: "spring", stiffness: 200, damping: 22, delay: settled ? 0 : i * 0.05 },
                },
                // drawer tapped: each jumps clean out of the drawer in turn, overshoots and bounces before it
                // settles upright. 1.15x upright stays narrower than a sticker plus its gutter, so none overlap.
                popped: {
                  y: "-70%",
                  rotate: [t.tilt, -t.tilt * 0.6, t.tilt * 0.3, 0],
                  scale: 1.15,
                  transition: {
                    y: { type: "spring", stiffness: 520, damping: 10, mass: 0.8, delay: i * 0.045 },
                    scale: { type: "spring", stiffness: 520, damping: 14, delay: i * 0.045 },
                    rotate: { duration: 0.55, ease: "easeOut", delay: i * 0.045 },
                  },
                },
              }}
              initial={reduce ? { y: "36%", rotate: t.tilt } : "hidden"}
              animate={out ? "popped" : seen || reduce ? "shown" : "hidden"}
              onAnimationComplete={() => {
                if (seen && !settled) setSettled(true);
              }}
              whileHover={
                reduce || tapMode
                  ? undefined
                  : { y: "-10%", rotate: 0, scale: 1.08, transition: { type: "spring", stiffness: 420, damping: 16 } }
              }
            >
              <span className="sr-only">{t.name}</span>
              <Sticker tool={t} />
            </motion.li>
          );
        })}
      </motion.ul>

      {/* the drawer front: stickers stand behind it, the pointer passes through it to them */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[var(--drawer)] rounded-[10px] tablet:rounded-[12px] desktop:rounded-[14px]"
        style={{
          background: "var(--v2-board)",
          boxShadow: "0 -1px 0 var(--v2-line), 0 10px 24px -14px rgba(0,0,0,0.35)",
        }}
      >
        {/* drawer handle */}
        <span
          aria-hidden
          className="absolute left-1/2 top-1/2 h-[4px] w-[44px] tablet:h-[5px] tablet:w-[54px] desktop:h-[6px] desktop:w-[64px] -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{ background: "var(--v2-line)" }}
        />
      </div>
    </div>
  );
}
