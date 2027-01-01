import { CurrentYear } from "@/components/CurrentYear";
import { ShareLinks } from "@/components/ShareLinks";
import { TrackedSocialLink } from "@/components/TrackedLinks";
import { profile } from "@/data/resume";

const BARCODE_BARS = [
  2, 1, 3, 1, 2, 1, 1, 3, 2, 1, 2, 1, 3, 1, 1, 2, 1, 3, 1, 2, 1, 1, 3, 2,
];
const BARCODE_SPACES = [
  1, 2, 1, 1, 2, 1, 2, 1, 1, 2, 1, 2, 1, 1, 2, 1, 2, 1, 2, 1, 1, 2, 1, 1,
];

const BARCODE_BARS_WITH_X = BARCODE_BARS.map((width, i) => ({
  width,
  x: BARCODE_BARS.slice(0, i).reduce(
    (sum, w, j) => sum + w + BARCODE_SPACES[j],
    0,
  ),
}));
const BARCODE_WIDTH = BARCODE_BARS.reduce(
  (sum, w, i) => sum + w + BARCODE_SPACES[i],
  0,
);

function Barcode() {
  return (
    <svg
      viewBox={`0 0 ${BARCODE_WIDTH} 24`}
      className="h-6 w-auto text-foreground"
      aria-hidden="true"
    >
      {BARCODE_BARS_WITH_X.map((bar, i) => (
        <rect
          key={i}
          x={bar.x}
          y="0"
          width={bar.width}
          height="24"
          fill="currentColor"
        />
      ))}
    </svg>
  );
}

export function Footer() {
  const buildYear = new Date().getFullYear();

  return (
    <footer className="safe-bottom mt-12 border-t border-border sm:mt-20">
      <div className="site-container py-14 sm:py-20">
        {/* Closing statement + imprint */}
        <div className="grid grid-cols-1 gap-x-12 gap-y-10 lg:grid-cols-12">
          <div data-reveal className="lg:col-span-7">
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
              <span className="section-label">Colophon</span>
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                Back cover
              </span>
            </div>

            <p className="mt-6 max-w-2xl font-display text-4xl leading-[1.02] sm:text-5xl lg:text-[3.5rem]">
              Made with curiosity in{" "}
              <em className="italic">Tiruvannamalai</em> &amp;{" "}
              <em className="italic">Edinburgh</em>
              <span className="text-[var(--pastel-green-fg)]">.</span>
            </p>

            <p className="mt-5 max-w-md text-sm leading-relaxed text-muted-foreground">
              {profile.name} is an AI/ML engineer building human-centered AI —
              from computer vision and reinforcement learning research to
              production-ready ML systems and developer tools.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground tabular-nums">
              <span>12.2253° N, 79.0747° E — Tiruvannamalai</span>
              <span aria-hidden="true" className="text-foreground/25">
                →
              </span>
              <span>55.9533° N, 3.1883° W — Edinburgh</span>
            </div>
          </div>

          <div
            data-reveal
            style={{ "--index": 1 } as React.CSSProperties}
            className="lg:col-span-5"
          >
            <div className="rounded-[6px] border border-border bg-card p-6 sm:p-7">
              <div className="flex items-baseline justify-between gap-4">
                <span className="section-label">The imprint</span>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground tabular-nums">
                  No. 01
                </span>
              </div>

              <dl className="mt-4 grid grid-cols-1 gap-x-6 gap-y-3 border-t border-border pt-4 text-sm sm:grid-cols-[5.5rem_1fr]">
                <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground sm:pt-1">
                  Typefaces
                </dt>
                <dd className="leading-relaxed">
                  Instrument Serif · Geist · JetBrains Mono
                </dd>
                <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground sm:pt-1">
                  Built with
                </dt>
                <dd className="leading-relaxed">
                  Next.js 16 · Tailwind CSS 4 · React 19
                </dd>
                <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground sm:pt-1">
                  Rendering
                </dt>
                <dd className="leading-relaxed">
                  Edge-rendered · statically optimized
                </dd>
                <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground sm:pt-1">
                  Edition
                </dt>
                <dd className="leading-relaxed">
                  Vol. <CurrentYear fallback={buildYear} format="short" /> ·
                  Edition I
                </dd>
              </dl>

              <div className="mt-5 flex items-center justify-between gap-4 border-t border-border pt-4">
                <Barcode />
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                  {profile.name} · <CurrentYear fallback={buildYear} />
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation + share */}
        <div
          data-reveal="stagger"
          className="mt-12 grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-12"
        >
          <nav
            aria-label="Elsewhere on the web"
            className="flex flex-col gap-3 text-sm sm:col-span-4"
          >
            <span className="section-label">Elsewhere</span>
            <TrackedSocialLink
              href={profile.github}
              network="github"
              location="site_footer"
              target="_blank"
              rel="noopener noreferrer me"
              aria-label={`${profile.name} on GitHub — open profile in new tab`}
              className="link-underline inline-flex min-h-6 w-fit items-center"
            >
              GitHub — repositories
            </TrackedSocialLink>
            <TrackedSocialLink
              href={profile.linkedin}
              network="linkedin"
              location="site_footer"
              target="_blank"
              rel="noopener noreferrer me"
              aria-label={`${profile.name} on LinkedIn — open profile in new tab`}
              className="link-underline inline-flex min-h-6 w-fit items-center"
            >
              LinkedIn — career
            </TrackedSocialLink>
            <a
              href="/resume"
              aria-label="Read the full resume of Pragadeeswaran K"
              className="link-underline inline-flex min-h-6 w-fit items-center"
            >
              Read résumé page
            </a>
            <a
              href="#contact"
              aria-label="Jump to the contact form section"
              className="link-underline inline-flex min-h-6 w-fit items-center"
            >
              Write a message
            </a>
          </nav>

          <nav
            aria-label="Page index"
            className="flex flex-col gap-3 text-sm sm:col-span-4"
          >
            <span className="section-label">Index</span>
            <a
              href="#about"
              aria-label="Jump to About section"
              className="link-underline inline-flex min-h-6 w-fit items-center"
            >
              About me
            </a>
            <a
              href="#projects"
              aria-label="Jump to selected projects section"
              className="link-underline inline-flex min-h-6 w-fit items-center"
            >
              Selected work
            </a>
            <a
              href="#experience"
              aria-label="Jump to experience section"
              className="link-underline inline-flex min-h-6 w-fit items-center"
            >
              Experience timeline
            </a>
            <a
              href="#faq"
              aria-label="Jump to frequently asked questions"
              className="link-underline inline-flex min-h-6 w-fit items-center"
            >
              FAQ
            </a>
            <a
              href="#hero"
              aria-label="Scroll back to top of the page"
              className="link-underline inline-flex min-h-6 w-fit items-center"
            >
              Back to top
            </a>
          </nav>

          <div className="sm:col-span-4">
            <ShareLinks />
          </div>
        </div>

        {/* Machine-readable */}
        <div
          data-reveal
          className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-border pt-5 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground"
        >
          <span className="section-label">Machine-readable</span>
          <a
            href="/llms-full.txt"
            className="link-underline inline-flex min-h-6 items-center"
            aria-label="Full LLM-readable version of this site"
          >
            llms-full.txt
          </a>
          <a
            href="/index.md"
            className="link-underline inline-flex min-h-6 items-center"
            aria-label="Markdown index of this site"
          >
            index.md
          </a>
          <a
            href="/resume.md"
            className="link-underline inline-flex min-h-6 items-center"
            aria-label="Résumé in Markdown"
          >
            resume.md
          </a>
          <a
            href="/projects.md"
            className="link-underline inline-flex min-h-6 items-center"
            aria-label="Projects in Markdown"
          >
            projects.md
          </a>
        </div>

        {/* Wordmark */}
        <div
          data-reveal="mask"
          aria-hidden="true"
          className="mt-14 select-none overflow-x-clip [container-type:inline-size] sm:mt-20"
        >
          <p className="whitespace-nowrap font-display text-[clamp(2.5rem,16.2cqw,11.3rem)] leading-[0.82] tracking-[-0.02em]">
            Pragadeeswaran <em className="italic">K</em>
          </p>
        </div>

        {/* Legal bar */}
        <div
          data-reveal
          className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-border pr-14 pt-6 text-[11px] font-mono uppercase tracking-[0.12em] text-muted-foreground sm:flex-row sm:items-center sm:pr-16"
        >
          <div>
            © <CurrentYear fallback={buildYear} /> {profile.name} · All rights
            reserved
          </div>
          <div className="flex items-center gap-4">
            <a
              href="/privacy"
              className="link-underline inline-flex min-h-6 items-center"
              aria-label="Privacy note"
            >
              Privacy
            </a>
            <a
              href="/llms.txt"
              className="link-underline inline-flex min-h-6 items-center"
              aria-label="LLM-readable summary of this site"
            >
              llms.txt
            </a>
            <span className="inline-flex items-center gap-2">
              <span className="status-dot" />
              <span>Available for work</span>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
