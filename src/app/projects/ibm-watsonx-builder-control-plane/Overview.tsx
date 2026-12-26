import type { ReactNode } from "react";

import { CaseHeader, CaseSection, Paragraphs } from "@/components/case/CaseParts";
import { CaseShell } from "@/components/case/CaseShell";
import { PasswordForm } from "@/components/case/PasswordGate";
import { IbmControlPlaneArt } from "@/components/project/IbmControlPlaneArt";
import { LockGlyph } from "@/components/project/ProjectCover";

/**
 * The public overview of the Builder Control Plane case study.
 *
 * Everyone who opens the route sees this. The full case study is still
 * rendered only for a visitor holding the access cookie: `page.tsx` decides on
 * the server, and this file imports nothing from `CaseStudy.tsx`, so none of
 * the full study's markup or image paths reach a visitor who has not passed
 * the password.
 *
 * The copy is Anne's, verbatim. The only picture is the drawn project card
 * art, which is already public on My Projects and carries no IBM UI.
 */

const TITLE = "Builder Control Plane @ IBM watsonx Orchestrate";

const META = [
  { label: "My Role", value: "Product Designer & UX Researcher" },
  { label: "Team", value: "5 product design interns" },
  { label: "Tools", value: "Figma, git, IBM bob, copilot" },
  { label: "Duration", value: "6 weeks" },
];

const OUTCOMES: [string, string][] = [
  [
    "Finding recent work:",
    "Home puts pinned shortcuts and recent artifacts at the top, so builders can pick up where they left off without going through the chatbot. In testing, 5 of 7 participants responded positively to recent-work access, and 6 of 7 asked for shortcuts or personalization, which is why we added pinning.",
  ],
  [
    "Spotting failures:",
    "Home shows the number of critical issues up front, and Issues connects each problem to its execution details and the affected artifact. All 7 participants expected to drill into an issue and act on it, so we built a path from the alert to the artifact behind it.",
  ],
  [
    "Checking performance:",
    "Metrics lets builders pick one artifact from a tree or search and see its performance and dependencies in one view. I proposed the tree and search after testing showed builders wanted artifact-specific data more than fleet-wide summaries.",
  ],
];

const TAKEAWAYS: [string, string][] = [
  [
    "A \u201cyes\u201d doesn\u2019t always mean they need it.",
    "Builders often agreed a feature was useful when it was really a nice-to-have. Follow-up questions about their actual workflow helped us tell the two apart.",
  ],
  [
    "Go back to the core task.",
    "Metrics took the most time, partly because many builders are also admins. What held up across roles was helping people find the artifacts they care about.",
  ],
];

/** Bullets that lead with a bold label, then the plain sentence. */
function LabelledList({ items }: { items: [string, string][] }) {
  return (
    <ul className="m-0 flex w-full list-disc flex-col gap-3 pl-6">
      {items.map(([label, body]) => (
        <li key={label} className="ts-body text-left marker:text-orange">
          <strong className="font-semibold">{label}</strong> {body}
        </li>
      ))}
    </ul>
  );
}

export function Overview({
  contactEmail,
  unconfigured,
}: {
  contactEmail: string;
  unconfigured: boolean;
}) {
  return (
    <CaseShell
      current="ibm-watsonx-builder-control-plane"
      moreVariant="compact"
      canvasWidth={1200}
      bodyWidth={1000}
      bodyGap={50}
      pageTop={60}
      bodyPad={120}
      bodyPadX={40}
      moreBottom={120}
    >
      <CaseHeader
        category="Internship · Summer 2026"
        title={TITLE}
        meta={META}
      />

      {/* The drawn card art from My Projects, in the card's own 1120x800
          shape so nothing is cropped. */}
      <div
        className="relative w-full overflow-hidden rounded-[20px] border border-grey-100"
        style={{ aspectRatio: "1120 / 800" }}
      >
        <IbmControlPlaneArt title={TITLE} />
      </div>

      <span className="h-px w-full bg-grey-100" aria-hidden />

      <div className="flex w-full flex-col gap-[72px]">
        <CaseSection id="overview" title="Overview">
          <Paragraphs
            items={[
              "Over six weeks on IBM watsonx Orchestrate, I worked with four other design interns to explore a Builder Control Plane: a dedicated starting point for builders who create and maintain agents, workflows, and tools. I took part in research and testing across the project and had primary design responsibility for Issues and Metrics.",
            ]}
          />
        </CaseSection>

        <CaseSection id="gap" title="The Gap">
          <Paragraphs
            items={[
              "Builders didn\u2019t have a home base. They reached their work mostly through the chatbot, then moved between different parts of the platform to find recent work, spot failures, or check how an agent was performing.",
            ]}
          />
        </CaseSection>

        <CaseSection id="research" title="Research & Core Insight">
          <Paragraphs
            items={[
              "We ran 10 interviews (8 builders, 2 admins), collected 13 survey responses, and tested our concepts with 7 participants. Our first concept centered on fleet-wide health dashboards. Testing pushed us the other way: builders wanted their recent work, issues they could act on, and drilldowns into the specific artifacts they own.",
            ]}
          />
        </CaseSection>

        <CaseSection id="outcome" title="Outcome">
          <Paragraphs
            items={[
              "The final prototype gives builders one place to start, and each part maps back to a problem from The Gap.",
            ]}
          />
          <LabelledList items={OUTCOMES} />
          <p className="ts-body-small-light m-0 w-full text-left italic">
            This is a six-week concept prototype with fictional data, not a
            shipped product. The final Metrics design came after our last round
            of testing, so it still needs validation.
          </p>
        </CaseSection>

        <CaseSection id="takeaways" title="Key Takeaways">
          <LabelledList items={TAKEAWAYS} />
        </CaseSection>

        <LockedCard>
          <PasswordForm
            contactEmail={contactEmail}
            unconfigured={unconfigured}
            submitLabel={
              <>
                View case study <span aria-hidden>&rarr;</span>
              </>
            }
          />
        </LockedCard>
      </div>
    </CaseShell>
  );
}

/**
 * The door to the full case study. A tinted, bordered card so it reads as a
 * different kind of block from the sections above it, with the form kept to
 * the same 480px the full-page gate uses.
 */
function LockedCard({ children }: { children: ReactNode }) {
  return (
    <section
      id="full-case-study"
      aria-labelledby="locked-heading"
      className="flex w-full flex-col gap-8 rounded-[24px] border border-grey-100 bg-light-grey-super/60 px-6 py-10 tablet:px-12 tablet:py-12"
    >
      <div className="flex w-full flex-col gap-3">
        <span className="flex size-10 items-center justify-center rounded-full bg-dark-charcoal text-off-white">
          <LockGlyph size={18} />
        </span>
        <h2 id="locked-heading" className="ts-heading-4 w-full text-left">
          The full story is locked for now
        </h2>
        <p className="ts-body w-full max-w-[600px] text-left">
          This project is under NDA. To see the full case study, please enter
          the password.
        </p>
      </div>

      <div className="flex w-full max-w-[480px] flex-col gap-8">{children}</div>
    </section>
  );
}
