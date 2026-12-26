import { PasswordForm } from "@/components/case/PasswordGate";
import { LockGlyph } from "@/components/project/ProjectCover";

/**
 * What a visitor without access sees in place of the case study from My Role
 * down.
 *
 * The sections themselves are not rendered for them, so there is nothing to
 * blur: the fade above the card is placeholder bars, drawn here, standing in
 * for text that never left the server. A correct password sets the signed
 * cookie, `router.refresh()` re-renders the route, and the real sections take
 * this block's place at the same scroll position.
 */
export function LockedSection({
  contactEmail,
  unconfigured,
}: {
  contactEmail: string;
  unconfigured: boolean;
}) {
  return (
    <div id="full-case-study" className="relative flex w-full flex-col gap-10">
      {/* A hint that the page goes on: a heading bar and lines of "text"
          fading into the page colour. Decorative only. */}
      <div
        aria-hidden
        className="pointer-events-none flex w-full flex-col gap-4 select-none [mask-image:linear-gradient(to_bottom,black,transparent)]"
      >
        <div className="h-12 w-[38%] rounded-lg bg-grey-100" />
        {[100, 96, 92, 70].map((w, i) => (
          <div
            key={i}
            className="h-4 rounded-full bg-grey-100"
            style={{ width: `${w}%` }}
          />
        ))}
      </div>

      <section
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

        <div className="flex w-full max-w-[480px] flex-col gap-8">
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
