import type { Metadata } from "next";

import { hasAccess, isUnconfigured } from "@/lib/ibm-access";

import { CaseStudy } from "./CaseStudy";
import { Overview } from "./Overview";

/**
 * A public overview in front of a protected case study.
 *
 * The decision is made here, on the server, before anything is rendered. A
 * visitor without access gets `Overview`: a short public summary that ends in
 * the password form. `CaseStudy` is
 * never called, so none of its markup, text or image URLs appear in the HTML or
 * in the Flight payload. There is no hidden content to find in the page source.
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
    <Overview contactEmail={CONTACT_EMAIL} unconfigured={isUnconfigured()} />
  );
}
