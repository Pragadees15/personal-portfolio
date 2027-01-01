import {
  certifications,
  education,
  experiences,
  honors,
  profile,
  projects,
  skillsGrouped,
} from "@/data/resume";
import { getSiteUrl } from "@/lib/site";
import { portfolioCertifications } from "@/data/portfolio";
import {
  TrackedResumeDownloadLink,
  TrackedSocialLink,
} from "@/components/TrackedLinks";
import ResumePageClient from "./resume-page-client";

export const dynamic = "force-static";

const siteUrl = getSiteUrl();

export const metadata = {
  title: {
    absolute: "Pragadeeswaran K — Résumé | AI/ML Engineer",
  },
  description:
    "View or download the résumé of Pragadeeswaran K — AI/ML engineer building human-centered AI. Experience, projects, skills and CGPA 9.39/10.",
  alternates: {
    canonical: "/resume",
    types: { "text/markdown": "/resume.md" },
  },
  openGraph: {
    title: "Pragadeeswaran K — Résumé | AI/ML Engineer",
    description:
      "View or download the résumé of Pragadeeswaran K — AI/ML engineer building human-centered AI.",
    url: "/resume",
    images: [
      {
        url: "/resume/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Résumé preview — Pragadeeswaran K, AI/ML Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pragadeeswaran K — Résumé | AI/ML Engineer",
    description:
      "View or download the résumé of Pragadeeswaran K — AI/ML engineer building human-centered AI.",
    images: [
      {
        url: "/resume/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Résumé preview — Pragadeeswaran K, AI/ML Engineer",
      },
    ],
  },
} as const;

const resumeSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": `${siteUrl}/resume#page`,
  url: `${siteUrl}/resume`,
  name: `Résumé — ${profile.name}`,
  headline: `Résumé of ${profile.name} — ${profile.role}`,
  description:
    "Detailed résumé of Pragadeeswaran K — AI/ML engineer building human-centered AI.",
  inLanguage: "en-US",
  isPartOf: { "@id": `${siteUrl}#website` },
  breadcrumb: { "@id": `${siteUrl}/resume#breadcrumb` },
  about: {
    "@type": "Person",
    "@id": `${siteUrl}#person`,
    name: profile.name,
  },
  primaryImageOfPage: {
    "@type": "ImageObject",
    url: `${siteUrl}/resume/opengraph-image`,
    width: 1200,
    height: 630,
  },
  mainEntity: {
    "@type": "DigitalDocument",
    name: `Résumé — ${profile.name}`,
    encodingFormat: "application/pdf",
    url: `${siteUrl}/resume.pdf`,
    author: { "@id": `${siteUrl}#person` },
    inLanguage: "en-US",
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "@id": `${siteUrl}/resume#breadcrumb`,
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
    {
      "@type": "ListItem",
      position: 2,
      name: "Résumé",
      item: `${siteUrl}/resume`,
    },
  ],
};

export default function ResumePage() {
  const hackathonCount = certifications.length - portfolioCertifications.length;
  return (
    <main id="main-content" tabIndex={-1} className="min-h-[100dvh] bg-background text-foreground focus:outline-none">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(resumeSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <ResumePageClient />

      {/* Crawlable static HTML résumé summary for search engines, screen readers, and <noscript> */}
      <section
        id="resume-summary"
        aria-label="Static résumé summary"
        className="site-container border-t border-border pt-10 pb-36 sm:py-16 space-y-10"
      >
        <noscript>
          <div className="rounded-lg border border-border bg-secondary/40 p-4 text-sm">
            <p>
              Interactive PDF rendering requires JavaScript. You can{" "}
              <a
                href="/resume.pdf"
                download="Pragadeeswaran_K_Resume.pdf"
                className="underline font-medium"
              >
                download the résumé PDF directly
              </a>{" "}
              or read the complete HTML summary below.
            </p>
          </div>
        </noscript>

        <header className="space-y-3 border-b border-border pb-6">
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
            Curriculum Vitae · Plain-Text Summary
          </p>
          <h1 className="font-display text-3xl sm:text-4xl">
            {profile.name} — {profile.role}
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground max-w-3xl leading-relaxed">
            {profile.summary}
          </p>
          <p className="font-mono text-xs text-muted-foreground">
            {profile.location} ·{" "}
            <TrackedSocialLink
              href={profile.github}
              network="github"
              location="resume_summary"
              className="tap-link underline"
            >
              GitHub
            </TrackedSocialLink>{" "}
            ·{" "}
            <TrackedSocialLink
              href={profile.linkedin}
              network="linkedin"
              location="resume_summary"
              className="tap-link underline"
            >
              LinkedIn
            </TrackedSocialLink>{" "}
            ·{" "}
            <TrackedResumeDownloadLink
              href="/resume.pdf"
              download="Pragadeeswaran_K_Resume.pdf"
              location="resume_summary"
              className="tap-link underline"
            >
              Download PDF
            </TrackedResumeDownloadLink>
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div className="space-y-4">
            <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
              Experience
            </h2>
            <ul className="space-y-5">
              {experiences.map((exp) => (
                <li key={exp.title} className="space-y-1.5">
                  <p className="font-medium text-foreground">
                    {exp.title} — {exp.org}
                  </p>
                  {(exp.start || exp.end || exp.location) && (
                    <p className="font-mono text-xs text-muted-foreground">
                      {[
                        [exp.start, exp.end].filter(Boolean).join(" — "),
                        exp.location,
                      ]
                        .filter(Boolean)
                        .join(" · ")}
                    </p>
                  )}
                  <ul className="list-disc pl-5 text-sm text-muted-foreground space-y-1">
                    {exp.bullets.map((bullet, idx) => (
                      <li key={idx}>{bullet}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
                Education
              </h2>
              <ul className="space-y-4">
                {education.map((edu) => (
                  <li key={edu.degree} className="space-y-1">
                    <p className="font-medium text-foreground">
                      {edu.degree} — {edu.institution}
                    </p>
                    <p className="font-mono text-xs text-muted-foreground">
                      {[edu.location, edu.period, edu.meta]
                        .filter(Boolean)
                        .join(" · ")}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4">
              <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
                Selected Projects
              </h2>
              <ul className="space-y-3">
                {projects
                  .filter((p) => p.featured)
                  .map((proj) => (
                    <li key={proj.title} className="space-y-1">
                      <p className="font-medium text-foreground">
                        {proj.title}{" "}
                        <span className="font-mono text-xs text-muted-foreground">
                          ({proj.stack.join(", ")})
                        </span>
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {proj.bullets[0]}
                      </p>
                    </li>
                  ))}
              </ul>
            </div>

            <div className="space-y-3">
              <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
                Technical Skills
              </h2>
              <dl className="space-y-1 text-sm text-muted-foreground">
                <div>
                  <dt className="inline font-medium text-foreground">Languages: </dt>
                  <dd className="inline">{skillsGrouped.languages.join(", ")}</dd>
                </div>
                <div>
                  <dt className="inline font-medium text-foreground">AI / ML: </dt>
                  <dd className="inline">{skillsGrouped.aiMl.join(", ")}</dd>
                </div>
                <div>
                  <dt className="inline font-medium text-foreground">Data Science: </dt>
                  <dd className="inline">{skillsGrouped.dataScience.join(", ")}</dd>
                </div>
                <div>
                  <dt className="inline font-medium text-foreground">Web &amp; Backend: </dt>
                  <dd className="inline">{skillsGrouped.web.join(", ")}</dd>
                </div>
                <div>
                  <dt className="inline font-medium text-foreground">Cloud &amp; DevOps: </dt>
                  <dd className="inline">{skillsGrouped.cloudDevops.join(", ")}</dd>
                </div>
                <div>
                  <dt className="inline font-medium text-foreground">Tools &amp; Systems: </dt>
                  <dd className="inline">{skillsGrouped.tools.join(", ")}</dd>
                </div>
              </dl>
            </div>

            <div className="space-y-3">
              <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
                Credentials &amp; Honors ({portfolioCertifications.length} certifications
                {hackathonCount > 0 ? ` · ${hackathonCount} hackathons` : ""} ·{" "}
                {honors.length} honors)
              </h2>
              <ul className="list-disc pl-5 text-sm text-muted-foreground space-y-1">
                {honors.map((h) => (
                  <li key={h.title}>
                    <span className="text-foreground font-medium">{h.title}</span> —{" "}
                    {h.description}
                  </li>
                ))}
                {certifications.map((c) => {
                  const expiryLabel = c.expires
                    ? c.expires.toLowerCase() === "no expiry"
                      ? "No expiry"
                      : c.expired
                        ? `Expired ${c.expires}`
                        : `Valid until ${c.expires}`
                    : "";
                  const dateMeta = [
                    c.issued ? `Issued ${c.issued}` : "",
                    expiryLabel,
                  ]
                    .filter(Boolean)
                    .join(" · ");
                  return (
                    <li key={c.title}>
                      {c.title}
                      {dateMeta ? ` (${dateMeta})` : ""}
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}


