"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Builders and Admins, as the research playback set them out (Target User,
 * slides 6 and 7), and the turn the research took between them.
 *
 * Scroll-driven: as the cards come up the screen Builders takes IBM blue,
 * and a little further on Admins lights up too, the way the playback slides
 * bring the roles in one after the other.
 *
 * The definitions are the playback's own wording. With reduced motion the
 * final state is shown straight away.
 */

const IBM_BLUE = "#0F62FE";

const ROLES = [
  {
    key: "builders",
    title: "Builders",
    body: "Creates, configures, tests, and updates artifacts in watsonx Orchestrate, such as agents, agentic workflows, tools, knowledge bases, and MCP servers.",
  },
  {
    key: "admins",
    title: "Admins",
    body: "Responsible for overseeing the broader Orchestrate environment or tenant: monitoring what is running, understanding overall health, managing visibility, and identifying issues across artifacts.",
  },
] as const;

function RoleIcon({ role }: { role: (typeof ROLES)[number]["key"] }) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  return (
    <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden>
      {role === "builders" ? (
        <>
          <rect {...common} x="3" y="4" width="18" height="13" rx="2" />
          <path {...common} d="M9 9l-2 2 2 2M15 9l2 2-2 2M8 21h8" />
        </>
      ) : (
        <>
          <rect {...common} x="3" y="4" width="18" height="16" rx="2" />
          <path {...common} d="M3 9h18M7 16v-3M11 16v-5M15 16v-2" />
        </>
      )}
    </svg>
  );
}

export function AudienceCards() {
  const ref = useRef<HTMLDivElement>(null);
  /** How many cards are lit: 0, then Builders, then Builders and Admins. */
  const [lit, setLit] = useState(0);
  const [instant, setInstant] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    const measure = () => {
      frame = 0;
      if (reduce.matches) {
        setInstant(true);
        setLit(2);
        return;
      }
      /* Builders lights as the cards come up the screen; Admins joins it a
         little further on. Scrolling back up turns them off again. */
      const top = node.getBoundingClientRect().top / window.innerHeight;
      setLit(top < 0.45 ? 2 : top < 0.75 ? 1 : 0);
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
    <div ref={ref} className="grid w-full grid-cols-1 gap-5 tablet:grid-cols-2">
      {ROLES.map((role, i) => {
        const active = lit > i;
        return (
          <div
            key={role.key}
            className={`flex gap-4 rounded-[8px] border bg-white p-6 ${
              instant
                ? ""
                : "transition-[border-color,box-shadow] duration-500 ease-[cubic-bezier(0.2,0,0.38,0.9)]"
            }`}
            style={{
              borderColor: active ? IBM_BLUE : "var(--color-grey-100)",
              boxShadow: active ? `0 0 0 1px ${IBM_BLUE}` : "none",
            }}
          >
            <span
              className={`shrink-0 pt-0.5 ${instant ? "" : "transition-colors duration-500"}`}
              style={{ color: active ? IBM_BLUE : "var(--color-light-grey)" }}
            >
              <RoleIcon role={role.key} />
            </span>
            <div className="flex flex-col gap-1.5">
              <p className="ts-heading-6 m-0 text-left">{role.title}</p>
              <p className="ts-body m-0 text-left">{role.body}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
