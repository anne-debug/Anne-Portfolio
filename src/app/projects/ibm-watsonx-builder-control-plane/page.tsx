import type { Metadata } from "next";

import { hasAccess, isUnconfigured } from "@/lib/ibm-access";

import { CaseStudy } from "./CaseStudy";
import { LockedSection } from "./LockedSection";

/**
 * A case study whose opening is public and whose rest is protected.
 *
 * The decision is made here, on the server, before anything is rendered. A
 * visitor without access gets `CaseStudy` with `locked` set: the original
 * hero, then a short public story and the password form. The original
 * sections are never rendered for them, so none of their markup, text or image URLs appear
 * in the HTML or the Flight payload. There is no hidden content to find in the
 * page source.
 *
 * Reading the cookie opts this route out of static prerendering, which is what
 * we want: a password screen that could be cached and served to everyone would
 * be no screen at all.
 */

export const metadata: Metadata = {
  title: "IBM watsonx Builder Control Plane — Anne Lin",
  /* Still `noindex` until Anne decides the overview should be searchable. */
  description:
    "Builder Control Plane @ IBM watsonx Orchestrate: a six-week internship project. Overview public, full case study password-protected.",
  robots: { index: false, follow: false },
};

/** Where Request Password goes. The address the About card already uses. */
const CONTACT_EMAIL = "annelin.yuen@gmail.com";

export default async function IbmWatsonxBuilderControlPlanePage() {
  if (await hasAccess()) return <CaseStudy />;

  return (
    <CaseStudy
      locked={
        <LockedSection
          contactEmail={CONTACT_EMAIL}
          unconfigured={isUnconfigured()}
        />
      }
    />
  );
}
