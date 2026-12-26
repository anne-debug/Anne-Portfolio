import Image from "next/image";

import { AudienceCards } from "@/components/case/AudienceCards";
import { CaseSection, Paragraphs } from "@/components/case/CaseParts";
import { GapIllustration } from "@/components/case/GapIllustration";
import { PasswordForm } from "@/components/case/PasswordGate";

/**
 * What a visitor without access sees under the hero: the short public story,
 * then the password form, all on the page's own canvas.
 *
 * None of the original sections are rendered for them, so their text never
 * reaches the HTML. A correct password sets the signed cookie,
 * `router.refresh()` re-renders the route, and the full case study replaces
 * all of this.
 *
 * The copy is Anne's, verbatim. Section titles and body use the same
 * `CaseSection` and `Paragraphs` the full study uses, so it reads as one page.
 * The ending follows the reference Anne named: no card, a centred block with
 * a small illustration, a heading, one line and the form. Bob is the asset the
 * public project card already draws.
 */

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
        <li key={label} className="ts-body text-left">
          <strong className="font-semibold">{label}</strong> {body}
        </li>
      ))}
    </ul>
  );
}

export function LockedSection({
  contactEmail,
  unconfigured,
}: {
  contactEmail: string;
  unconfigured: boolean;
}) {
  return (
    <div className="flex w-full flex-col gap-[90px]">
      <CaseSection id="overview" title="Overview" gap={10}>
        <Paragraphs
          items={[
            "Over six weeks on IBM watsonx Orchestrate, I worked with four other design interns to explore a Builder Control Plane: a dedicated starting point for builders who create and maintain agents, workflows, and tools. I took part in research and testing across the project and had primary design responsibility for Issues and Metrics.",
          ]}
        />
      </CaseSection>

      {/* Words left, picture right from tablet up; stacked on a phone. The
          picture is one composition and scales as a whole. */}
      <div className="grid w-full grid-cols-1 items-center gap-10 tablet:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
        <CaseSection id="gap" title="The Gap" gap={10}>
          <Paragraphs
            items={[
              "Builders didn\u2019t have a home base. They reached their work mostly through the chatbot, then moved between different parts of the platform to find recent work, spot failures, or check how an agent was performing.",
            ]}
          />
        </CaseSection>
        <GapIllustration />
      </div>

      <CaseSection id="insight" title="Research & Core Insight" gap={10}>
        <div className="flex w-full flex-col gap-8">
        <Paragraphs
          items={[
            "We ran 10 interviews (8 builders, 2 admins), collected 13 survey responses, and tested our concepts with 7 participants. Our first concept centered on fleet-wide health dashboards. Testing pushed us the other way: builders wanted their recent work, issues they could act on, and drilldowns into the specific artifacts they own.",
          ]}
        />
        <AudienceCards />
        </div>
      </CaseSection>

      <CaseSection id="outcome" title="Outcome" gap={10}>
        <div className="flex w-full flex-col gap-5">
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
        </div>
      </CaseSection>

      <CaseSection id="takeaways" title="Key Takeaways" gap={10}>
        <LabelledList items={TAKEAWAYS} />
      </CaseSection>

      {/* The lock, written on the page itself rather than boxed. */}
      <section
        id="full-case-study"
        aria-labelledby="locked-heading"
        className="flex w-full flex-col items-center gap-6 pt-10 text-center"
      >
        <Image
          src="/images/ibm/card/bob.5b28425e.png"
          alt=""
          width={312}
          height={482}
          className="h-auto w-[64px]"
        />
        <div className="flex w-full flex-col items-center gap-3">
          <h2 id="locked-heading" className="ts-heading-5 w-full text-center">
            The full story is locked for now
          </h2>
          <p className="ts-body w-full max-w-[560px] text-center">
            This project is under NDA. To see the full case study, please enter
            the password.
          </p>
        </div>

        <div className="flex w-full max-w-[400px] flex-col gap-6 text-left">
          <PasswordForm
            contactEmail={contactEmail}
            unconfigured={unconfigured}
            submitLabel={
              <>
                View case study <span aria-hidden>&rarr;</span>
              </>
            }
          />
        </div>
      </section>
    </div>
  );
}
