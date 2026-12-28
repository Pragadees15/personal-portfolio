import { ArrowUpRight } from "@phosphor-icons/react/ssr";

import { PlateImage } from "@/components/PlateImage";
import { SimpleIcon } from "@/components/SimpleIcon";
import { TrackedSocialLink } from "@/components/TrackedLinks";
import { profile } from "@/data/resume";
import { simpleIcon } from "@/lib/simpleIcons";
import { cn } from "@/lib/utils";

type Entry = {
  alt: string;
  kind: "mask" | "plate";
  src: string | string[];
  name: string;
  role: string;
  tag: string;
  href: string;
  external?: boolean;
  ariaLabel: string;
};

const entries: Entry[] = [
  {
    alt: "Heriot-Watt University",
    kind: "plate",
    src: "/logos/heriot-watt.svg",
    name: "Heriot-Watt University",
    role: "M.Sc. Applied Data Science · Edinburgh",
    tag: "2026—27",
    href: "#education",
    ariaLabel:
      "Heriot-Watt University — M.Sc. Applied Data Science, Edinburgh, 2026 to 2027 (see education)",
  },
  {
    alt: "SRMIST",
    kind: "plate",
    src: "/logos/SRM.png",
    name: "SRM Institute of Science and Technology",
    role: "B.Tech Artificial Intelligence · Chennai",
    tag: "2022—26",
    href: "#education",
    ariaLabel:
      "SRM Institute of Science and Technology — B.Tech Artificial Intelligence, Chennai, 2022 to 2026 (see education)",
  },
  {
    alt: "AWS",
    kind: "mask",
    src: simpleIcon("amazonaws"),
    name: "Amazon Web Services",
    role: "Cloud & ML certifications",
    tag: "2023",
    href: "#certifications",
    ariaLabel:
      "Amazon Web Services — Cloud and machine learning certifications, 2023 (see certifications)",
  },
  {
    alt: "Oracle",
    kind: "mask",
    src: simpleIcon("oracle"),
    name: "Oracle",
    role: "OCI AI certifications",
    tag: "2024—25",
    href: "#certifications",
    ariaLabel:
      "Oracle — OCI AI certifications, 2024 to 2025 (see certifications)",
  },
  {
    alt: "NPTEL",
    kind: "plate",
    src: "/logos/nptel.jpeg",
    name: "NPTEL",
    role: "Computer science coursework",
    tag: "2023—24",
    href: "#certifications",
    ariaLabel:
      "NPTEL — computer science coursework, 2023 to 2024 (see certifications)",
  },
  {
    alt: "Google",
    kind: "mask",
    src: simpleIcon("google"),
    name: "Google",
    role: "Android Developer program",
    tag: "Program",
    href: "#experience",
    ariaLabel: "Google — Android Developer program (see experience)",
  },
  {
    alt: "GitHub",
    kind: "mask",
    src: simpleIcon("github"),
    name: "GitHub",
    role: "Open-source work & profile",
    tag: "Open source",
    href: profile.github,
    external: true,
    ariaLabel: "GitHub — open-source work (opens profile in a new tab)",
  },
  {
    alt: "Vercel",
    kind: "mask",
    src: simpleIcon("vercel"),
    name: "Vercel",
    role: "Deployment for this portfolio",
    tag: "Deployment",
    href: "#projects",
    ariaLabel: "Vercel — deployment for selected work (see projects)",
  },
];

export default function SocialProof() {
  return (
    <section className="relative !py-0">
      <div className="site-container">
        <div className="rule-h" />

        <div className="py-12 lg:py-14">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
            <div className="flex flex-col gap-1.5">
              <h2 className="sr-only">Affiliations &amp; trust</h2>
              <span className="section-label">Affiliations &amp; trust</span>
              <p className="font-display text-2xl italic leading-tight">
                Programs &amp; institutions
              </p>
            </div>
            <div className="flex flex-col items-start gap-1 sm:items-end">
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground tabular-nums">
                08 affiliations · 2022 — 2027
              </span>
              <span className="text-xs text-muted-foreground">
                The programs, platforms and institutions behind the work.
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-x-0 border-b border-border sm:grid-cols-2">
            {entries.map((entry, i) => {
              const className = cn(
                "group flex items-center gap-4 border-t border-border py-4 transition-colors sm:px-5",
                i % 2 === 0 ? "sm:pl-0" : "sm:pr-0",
              );
              const content = (
                <>
                  <span className="flex h-10 w-12 shrink-0 items-center justify-center">
                    {entry.kind === "mask" ? (
                      <SimpleIcon
                        src={entry.src as string}
                        fallback="globe"
                        className="h-6 w-6 text-foreground/80 transition-colors group-hover:text-foreground"
                      />
                    ) : (
                      <PlateImage src={entry.src} alt={entry.alt} />
                    )}
                  </span>

                  <span className="min-w-0 flex-1">
                    <span className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                      <span className="font-display text-lg leading-tight text-foreground">
                        {entry.name}
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground tabular-nums">
                        {entry.tag}
                      </span>
                    </span>
                    <span className="mt-0.5 block text-xs text-muted-foreground">
                      {entry.role}
                    </span>
                  </span>

                  <ArrowUpRight
                    weight="bold"
                    aria-hidden="true"
                    className="h-3.5 w-3.5 shrink-0 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100"
                  />
                </>
              );

              return entry.external ? (
                <TrackedSocialLink
                  key={entry.alt}
                  href={entry.href}
                  network="github"
                  location="social_proof"
                  target="_blank"
                  rel="noopener noreferrer me"
                  aria-label={entry.ariaLabel}
                  className={className}
                >
                  {content}
                </TrackedSocialLink>
              ) : (
                <a
                  key={entry.alt}
                  href={entry.href}
                  aria-label={entry.ariaLabel}
                  className={className}
                >
                  {content}
                </a>
              );
            })}
          </div>
        </div>

        <div className="rule-h" />
      </div>
    </section>
  );
}
