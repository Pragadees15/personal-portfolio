import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "@phosphor-icons/react/ssr";

import { ShareLinks } from "@/components/ShareLinks";
import { ThemeToggle } from "@/components/ThemeToggle";
import { profile, projects } from "@/data/resume";
import { getSiteUrl } from "@/lib/site";
import ProjectsClient from "@/sections/ProjectsClient";

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  title: {
    absolute: "Selected Work — AI/ML & Full-Stack | Pragadeeswaran K",
  },
  description:
    "Selected AI/ML, data science, and full-stack projects by Pragadeeswaran K — computer vision, deep learning, analytics, embedded IoT, mobile, and edge ML.",
  alternates: {
    canonical: "/projects",
    types: { "text/markdown": "/projects.md" },
  },
  openGraph: {
    title: "Selected Work — Pragadeeswaran K",
    description:
      "Curated AI/ML, data science, and full-stack projects by Pragadeeswaran K, with the stack and outcomes for each build.",
    url: "/projects",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Selected Work — Pragadeeswaran K",
    description:
      "Curated AI/ML, data science, and full-stack projects by Pragadeeswaran K.",
  },
};

const itemListSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "@id": `${siteUrl}/projects#collection`,
  url: `${siteUrl}/projects`,
  name: "Selected Work — Pragadeeswaran K",
  headline: "Selected AI/ML, data science, and full-stack projects by Pragadeeswaran K",
  description:
    "Curated AI/ML, data science, and full-stack projects by Pragadeeswaran K — computer vision, deep learning, analytics, embedded IoT, mobile, and edge ML.",
  inLanguage: "en-US",
  isPartOf: { "@id": `${siteUrl}#website` },
  breadcrumb: { "@id": `${siteUrl}/projects#breadcrumb` },
  about: {
    "@type": "Person",
    "@id": `${siteUrl}#person`,
    name: profile.name,
  },
  mainEntity: {
    "@type": "ItemList",
    itemListOrder: "https://schema.org/ItemListOrderAscending",
    numberOfItems: projects.length,
    itemListElement: projects.map((project, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      item: {
        "@type": ["SoftwareSourceCode", "CreativeWork"],
        name: project.title,
        url: project.repo ?? project.demo ?? `${siteUrl}/projects`,
        ...(project.repo ? { codeRepository: project.repo } : {}),
        ...(project.stack?.length ? { programmingLanguage: project.stack } : {}),
        description: project.bullets?.[0] ?? undefined,
        keywords: (project.stack ?? []).join(", "),
        author: {
          "@type": "Person",
          "@id": `${siteUrl}#person`,
          name: profile.name,
        },
      },
    })),
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "@id": `${siteUrl}/projects#breadcrumb`,
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
    {
      "@type": "ListItem",
      position: 2,
      name: "Selected Work",
      item: `${siteUrl}/projects`,
    },
  ],
};

export default function ProjectsPage() {
  return (
    <main id="main-content" tabIndex={-1} className="site-container py-16 sm:py-24 focus:outline-none">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <nav
        aria-label="Projects navigation"
        className="mb-8 flex items-center justify-between gap-4"
      >
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-3.5 h-10 font-mono text-xs uppercase tracking-[0.08em] text-muted-foreground transition-colors duration-150 hover:border-foreground/40 hover:text-foreground active:scale-[0.98]"
        >
          <ArrowLeft className="h-3.5 w-3.5 shrink-0" />
          <span>Back to portfolio</span>
        </Link>
        <ThemeToggle />
      </nav>

      <header className="mb-12 md:mb-16">
        <div data-reveal="rule" className="rule-h" />
        <div className="mt-6 flex flex-col gap-5">
          <div
            data-reveal
            className="flex w-full items-baseline justify-between gap-4"
          >
            <span className="section-label">Case studies &amp; builds</span>
          </div>
          <h1
            data-reveal="mask"
            style={{ "--index": 1 } as React.CSSProperties}
            className="display-serif text-balance text-[clamp(2.25rem,5.2vw,4.75rem)] leading-[1.02]"
          >
            Selected <em className="italic">work</em> by Pragadeeswaran K.
          </h1>
        </div>
      </header>

      <p
        data-reveal
        className="mb-12 max-w-2xl text-sm leading-relaxed text-muted-foreground"
      >
        Use the filter bar below to narrow by language or framework, sort
        alphabetically, or jump straight to the GitHub repository. Looking
        for the high-level story? Read the
        {" "}<Link href="/#about" className="link-underline py-0.5 text-foreground">
          About section
        </Link>{" "}
        on the homepage, or grab the full
        {" "}<Link href="/resume" className="link-underline py-0.5 text-foreground">
          résumé
        </Link>{" "}
        for the structured timeline.
      </p>

      <h2 className="sr-only">All projects</h2>
      <ProjectsClient projects={projects} eagerAboveFold />

      <div
        data-reveal
        className="mt-12 flex flex-wrap items-center justify-between gap-3"
      >
        <p className="text-sm leading-relaxed text-muted-foreground">
          More experiments, coursework, and prototypes live on GitHub.
        </p>
        <a
          href={profile.github}
          target="_blank"
          rel="noopener noreferrer"
          className="link-underline inline-flex min-h-6 items-center gap-2 py-1 font-mono text-xs uppercase tracking-[0.1em] text-foreground"
        >
          Browse all repositories
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="sr-only"> (opens in new tab)</span>
        </a>
      </div>

      <div data-reveal className="mt-20 border-t border-border pt-10">
        <ShareLinks
          title="Selected Work — Pragadeeswaran K"
          description="Curated AI/ML, data science, and full-stack projects by Pragadeeswaran K."
        />
      </div>
    </main>
  );
}
