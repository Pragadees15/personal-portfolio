import { ArrowUpRight } from "@phosphor-icons/react/ssr";

import { portfolioHonors } from "@/data/portfolio";
import { SectionHeading } from "@/components/SectionHeading";
import { cn } from "@/lib/utils";

type HonorObjectKind = "medal" | "certificates";

function getHonorObject(title: string): HonorObjectKind {
  const t = title.toLowerCase();
  if (t.includes("certif") || t.includes("cloud") || t.includes("nptel")) {
    return "certificates";
  }
  return "medal";
}

function MedalObject() {
  return (
    <svg viewBox="0 0 120 140" className="h-full w-auto" aria-hidden="true">
      <path
        d="M34 6 L48 6 L60 40 L72 6 L86 6 L68 60 L52 60 Z"
        fill="var(--pastel-green-bg)"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
      <circle
        cx="60"
        cy="100"
        r="40"
        fill="var(--pastel-green-bg)"
        stroke="currentColor"
        strokeWidth="1.25"
      />
      <circle
        cx="60"
        cy="100"
        r="32"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.75"
        strokeDasharray="2 3"
        opacity="0.5"
      />
      <path
        d="M60 84 L64.1 94.3 L75.2 95.1 L66.7 102.2 L69.4 112.9 L60 107 L50.6 112.9 L53.3 102.2 L44.8 95.1 L55.9 94.3 Z"
        fill="var(--pastel-green-fg)"
      />
    </svg>
  );
}

function CertificatesObject() {
  return (
    <svg viewBox="0 0 120 140" className="h-full w-auto" aria-hidden="true">
      <rect
        x="20"
        y="36"
        width="80"
        height="96"
        rx="4"
        transform="rotate(-7 60 84)"
        fill="var(--pastel-blue-bg)"
        stroke="currentColor"
        strokeWidth="1.25"
      />
      <rect
        x="20"
        y="36"
        width="80"
        height="96"
        rx="4"
        transform="rotate(4 60 84)"
        fill="var(--pastel-blue-bg)"
        stroke="currentColor"
        strokeWidth="1.25"
      />
      <rect
        x="20"
        y="36"
        width="80"
        height="96"
        rx="4"
        fill="var(--card)"
        stroke="currentColor"
        strokeWidth="1.25"
      />
      <path
        d="M32 54 H76 M32 64 H66 M32 74 H76 M32 84 H58"
        stroke="currentColor"
        strokeWidth="0.75"
        strokeLinecap="round"
        opacity="0.45"
      />
      <circle
        cx="78"
        cy="108"
        r="11"
        fill="var(--pastel-blue-bg)"
        stroke="currentColor"
        strokeWidth="1"
      />
      <circle
        cx="78"
        cy="108"
        r="6"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.75"
        strokeDasharray="1.5 2.5"
        opacity="0.6"
      />
    </svg>
  );
}

function HonorObject({ kind }: { kind: HonorObjectKind }) {
  if (kind === "certificates") return <CertificatesObject />;
  return <MedalObject />;
}

function HonorShelf({
  honor,
  index,
}: {
  honor: (typeof portfolioHonors)[number];
  index: number;
}) {
  const kind = getHonorObject(honor.title);

  return (
    <article
      data-reveal="drop"
      style={{ "--index": index % 3 } as React.CSSProperties}
      className="group flex flex-col"
    >
      {/* Object resting on the shelf */}
      <div className="flex h-40 items-end justify-center sm:h-48">
        <div className="h-32 text-foreground transition-transform duration-300 ease-out group-hover:-translate-y-1.5 sm:h-40">
          <HonorObject kind={kind} />
        </div>
      </div>

      {/* Shelf */}
      <div aria-hidden className="relative h-px w-full bg-foreground/15">
        <div className="absolute inset-x-0 top-0 h-4 bg-gradient-to-b from-foreground/[0.06] to-transparent" />
      </div>

      {/* Plaque */}
      <div
        className={cn(
          "flex flex-1 flex-col pt-6 lg:px-6",
          index === 0 && "lg:pl-0",
          index === portfolioHonors.length - 1 && "lg:pr-0",
        )}
      >
        <div className="flex items-baseline gap-3">
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground tabular-nums">
            {String(index + 1).padStart(2, "0")}
          </span>
          {honor.date && (
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground tabular-nums">
              {honor.date}
            </span>
          )}
        </div>

        <p className="mt-3 font-display text-balance text-[clamp(1.5rem,2vw,1.875rem)] leading-[1.08]">
          <span className="italic">{honor.title}</span>
        </p>

        {honor.issuer && (
          <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.1em] text-muted-foreground">
            {honor.issuer}
          </p>
        )}

        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
          {honor.description}
        </p>

        {honor.highlights && honor.highlights.length > 0 && (
          <dl className="mt-6 grid grid-cols-2 gap-x-4 gap-y-4 border-t border-border pt-4">
            {honor.highlights.map((highlight) => (
              <div key={highlight.label} className="flex flex-col gap-1">
                <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                  {highlight.label}
                </dt>
                <dd className="font-display text-lg leading-tight">
                  {highlight.value}
                </dd>
              </div>
            ))}
          </dl>
        )}

        <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-6">
          <ul className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
            {honor.tags?.map((tag, i) => (
              <li key={tag} className="inline-flex items-center gap-2">
                {tag}
                {honor.tags && i < honor.tags.length - 1 && (
                  <span aria-hidden className="text-foreground/25">
                    ·
                  </span>
                )}
              </li>
            ))}
          </ul>
          {honor.link && (
            <a
              href={honor.link}
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline inline-flex min-h-6 shrink-0 items-center gap-1.5 whitespace-nowrap py-1 font-mono text-[11px] uppercase tracking-[0.1em] text-foreground"
            >
              View proof
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export function Honors() {
  return (
    <section id="honors" className="site-container scroll-mt-24">
      <SectionHeading number="08" subtitle="Honors — Recognition">
        Small <em className="italic">badges</em>
        {" & big lessons."}
      </SectionHeading>

      <div
        data-reveal
        className="mb-8 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2"
      >
        <span className="section-label">The cabinet</span>
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground tabular-nums">
          {String(portfolioHonors.length).padStart(2, "0")} honors · 2022 — 2026
        </span>
      </div>

      <div className="grid grid-cols-1 gap-y-12 lg:grid-cols-2 lg:gap-y-0">
        {portfolioHonors.map((honor, index) => (
          <HonorShelf key={honor.title} honor={honor} index={index} />
        ))}
      </div>
    </section>
  );
}
