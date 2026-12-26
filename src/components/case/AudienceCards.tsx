"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Builders and Admins, as the research playback set them out (Target User,
 * slides 6 and 7), and the turn the research took between them.
 *
 * Both cards arrive equal. Once they are in view, Admins steps back to a
 * muted card and Builders takes IBM blue: the same move slide 7 makes, and
 * the move the section's text describes — testing pushed the work from a
 * fleet-wide view toward the builder.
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
  const [focused, setFocused] = useState(false);
  const [instant, setInstant] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          setInstant(true);
          setFocused(true);
          return;
        }
        /* A beat with both cards equal first, so the change is seen. */
        timer = setTimeout(() => setFocused(true), 900);
      },
      { threshold: 0.5 },
    );
    io.observe(node);
    return () => {
      io.disconnect();
      if (timer) clearTimeout(timer);
    };
  }, []);

  return (
    <div
      ref={ref}
      className="grid w-full grid-cols-1 gap-5 tablet:grid-cols-2"
    >
      {ROLES.map((role) => {
        const lead = role.key === "builders";
        const active = focused && lead;
        const muted = focused && !lead;
        return (
          <div
            key={role.key}
            className={`flex gap-4 rounded-[8px] border bg-[#ffffff] p-6 ${
              instant ? "" : "transition-[border-color,box-shadow,opacity] duration-700 ease-[cubic-bezier(0.2,0,0.38,0.9)]"
            }`}
            style={{
              borderColor: active ? IBM_BLUE : "#e0e0e0",
              boxShadow: active ? `0 0 0 1px ${IBM_BLUE}` : "none",
              opacity: muted ? 0.4 : 1,
            }}
          >
            <span
              className={`shrink-0 pt-0.5 ${instant ? "" : "transition-colors duration-700"}`}
              style={{ color: active ? IBM_BLUE : "#525252" }}
            >
              <RoleIcon role={role.key} />
            </span>
            <div className="flex flex-col gap-1.5">
              <p className="ts-heading-6 m-0 text-left !text-[#161616]">
                {role.title}
              </p>
              <p className="ts-body m-0 text-left !text-[#525252]">
                {role.body}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
