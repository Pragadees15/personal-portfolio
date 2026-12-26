import {
  certifications,
  honors,
  leadership,
  type CertificationItem,
  type HonorItem,
  type LeadershipItem,
} from "@/data/resume";

/**
 * Portfolio-only views of the résumé data.
 * The résumé page and résumé markdown keep the full record; the portfolio
 * omits hackathon entries and the award that references them.
 */
const HACKATHON_PATTERN =
  /hackathon|hackstreet|webathon|digithon|pentathon|cintel/i;

function mentionsHackathon(...parts: Array<string | undefined>) {
  return HACKATHON_PATTERN.test(parts.filter(Boolean).join(" "));
}

export const portfolioCertifications: CertificationItem[] =
  certifications.filter((cert) => !mentionsHackathon(cert.title));

export const portfolioHonors: HonorItem[] = honors
  .filter((honor) =>
    !mentionsHackathon(honor.title, honor.issuer, honor.tags?.join(" ")),
  )
  .map((honor) => {
    if (!/certification/i.test(honor.title)) return honor;
    return {
      ...honor,
      issuer: "Oracle • AWS Academy • NPTEL",
      description:
        "Earned 8 certifications across Oracle Cloud, AWS cloud/data/ML, and NPTEL core CS courses — 7 currently valid. The Oracle GenAI Professional certification expired in Jul 2026.",
      highlights: [
        { label: "Credentials", value: "8 total" },
        { label: "Breakdown", value: "3 NPTEL · 3 AWS · 2 Oracle" },
      ],
    };
  });

export const portfolioLeadership: LeadershipItem[] = leadership.filter(
  (item) =>
    !mentionsHackathon(
      item.title,
      item.role,
      item.org,
      item.tags?.join(" "),
    ),
);
