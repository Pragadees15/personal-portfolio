import { sendGAEvent } from "@next/third-parties/google";

export type AnalyticsParams = Record<string, string | number | boolean | undefined>;
export type ProjectLinkType = "github" | "homepage" | "demo" | "source_code";
export type SocialNetwork = "github" | "linkedin";

export const ANALYTICS_CONSENT_KEY = "analytics-consent";

// NEXT_PUBLIC_* values are inlined at build time. When the ID is unset, the
// GoogleAnalytics component is not rendered, so events must stay off too.
const measurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim();

export function hasAnalyticsConsent(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return window.localStorage.getItem(ANALYTICS_CONSENT_KEY) === "granted";
  } catch {
    return false;
  }
}

export function trackEvent(name: string, params?: AnalyticsParams) {
  if (typeof window === "undefined" || !measurementId) return;
  // GA only loads after the visitor opts in, so never queue events before then.
  if (!hasAnalyticsConsent()) return;
  sendGAEvent("event", name, params ?? {});
}

export function trackResumeDownload(location: string) {
  trackEvent("resume_download", {
    file_name: "resume.pdf",
    link_location: location,
  });
}

export function trackContactFormSubmit() {
  trackEvent("contact_form_submit", {
    form_name: "contact",
    form_location: "contact_section",
  });
}

export function trackProjectLinkClick({
  projectName,
  linkType,
  url,
  location,
}: {
  projectName: string;
  linkType: ProjectLinkType;
  url: string;
  location: string;
}) {
  trackEvent("project_link_click", {
    project_name: projectName,
    link_type: linkType,
    link_url: url,
    link_location: location,
  });
}

export function trackSocialLinkClick({
  network,
  url,
  location,
}: {
  network: SocialNetwork;
  url: string;
  location: string;
}) {
  trackEvent("social_link_click", {
    network,
    link_url: url,
    link_location: location,
  });
}
