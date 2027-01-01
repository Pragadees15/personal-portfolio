import Image from "next/image";
import {
  ArrowUpRight,
  DownloadSimple,
  GithubLogo,
  LinkedinLogo,
  MapPin,
} from "@phosphor-icons/react/ssr";

import {
  FEATURED_PROJECT_COUNT,
  profile,
  education,
  researchInterests,
} from "@/data/resume";
import { SectionHeading } from "@/components/SectionHeading";
import { TrackedSocialLink } from "@/components/TrackedLinks";

type AboutProps = {
  avatarUrl: string;
};

const FOCUS_TRAIL = researchInterests.slice(0, 6);

const DISPATCH_PLANE_PATH =
  "M215.52,197.26a8,8,0,0,1-1.86,8.39l-24,24A8,8,0,0,1,184,232a7.09,7.09,0,0,1-.79,0,8,8,0,0,1-5.87-3.52l-44.07-66.12L112,183.59V208a8,8,0,0,1-2.34,5.65s-14,14.06-15.88,15.88A7.91,7.91,0,0,1,91,231.41a8,8,0,0,1-10.41-4.35l-.06-.15-14.7-36.76L29,175.42a8,8,0,0,1-2.69-13.08l16-16A8,8,0,0,1,48,144H72.4l21.27-21.27L27.56,78.65a8,8,0,0,1-1.22-12.32l24-24a8,8,0,0,1,8.39-1.86l85.94,31.25L176.2,40.19a28,28,0,0,1,39.6,39.6l-31.53,31.53Z";

export function About({ avatarUrl }: AboutProps) {
  const projectCount = FEATURED_PROJECT_COUNT;
  const eduCgpaMatch = education
    ?.find((e) => /CGPA/i.test(e.meta ?? ""))
    ?.meta?.match(/CGPA\s*([0-9.]+)/i);
  const summaryCgpaMatch = profile.summary.match(/CGPA\s*([0-9.]+)/i);
  const cgpaValue = eduCgpaMatch?.[1] || summaryCgpaMatch?.[1] || "9.39";

  const facts = [
    { label: "Role", value: profile.role },
    { label: "Based", value: profile.location },
    {
      label: "Currently",
      value: "MSc Applied Data Science, Heriot-Watt University (2026–2027)",
    },
    {
      label: "Education",
      value: `B.Tech Artificial Intelligence, SRMIST — CGPA ${cgpaValue}/10`,
    },
    {
      label: "Featured",
      value: `${String(projectCount).padStart(2, "0")} projects`,
    },
    { label: "Timezone", value: profile.timezone },
  ];

  return (
    <section id="about" className="site-container scroll-mt-24">
      <SectionHeading number="01" subtitle="About — A short profile">
        Notebook to <em className="italic">production</em>,<br />
        with a designer&apos;s eye.
      </SectionHeading>

      {/* Identity bar */}
      <div
        data-reveal
        className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4 border-y border-border py-5"
      >
        <div className="flex items-center gap-4">
          <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg border border-border">
            <Image
              src={avatarUrl}
              alt={`${profile.name} — ${profile.role} profile picture`}
              fill
              loading="lazy"
              sizes="56px"
              className="object-cover"
            />
          </div>
          <div className="min-w-0">
            <p className="font-display text-2xl leading-tight">
              {profile.name}
            </p>
            <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
              {profile.role}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="chip-accent">
            <span className="status-dot" />
            Open to work
          </span>
          <span className="chip-mono">
            <MapPin weight="bold" className="h-3 w-3" />
            Tamil Nadu ↔ Edinburgh
          </span>
        </div>
      </div>

      {/* Feature spread */}
      <div className="grid grid-cols-1 gap-x-12 gap-y-12 pt-10 lg:grid-cols-12 lg:pt-12">
        <div data-reveal className="lg:col-span-7">
          <p className="text-lg leading-[1.7] text-foreground/90 sm:text-xl">
            <span className="float-left mr-3 mt-1.5 font-display text-[5.25rem] italic leading-[0.72] text-foreground">
              H
            </span>
            ello, I&apos;m Pragadeeswaran K — an AI/ML engineer building
            human-centered AI products. I ship reliable machine learning
            systems with clean, production-ready UX, turning quick research
            experiments into stable products that{" "}
            <span className="accent-underline">people actually use</span>. My
            focus is computer vision, agentic systems, and efficient ML on the
            edge and in the cloud.
          </p>
          <p className="mt-6 text-base leading-relaxed text-muted-foreground sm:text-[17px]">
            Currently pursuing an MSc in Applied Data Science at Heriot-Watt
            University, Edinburgh, and a B.Tech AI graduate from SRMIST (CGPA
            9.39/10). I love taking research-grade ideas — diffusion models,
            deep reinforcement learning agents, vision transformers — and
            pairing them with thoughtful design so they feel obvious to use.
          </p>

          <blockquote className="mt-10 border-l-2 border-foreground pl-6">
            <p className="font-display text-2xl italic leading-snug sm:text-[2rem]">
              Turning quick research experiments into stable products that{" "}
              <span className="accent-mark">people actually use</span>.
            </p>
          </blockquote>

          <div className="mt-10">
            <span className="section-label">Focus</span>
            <ul className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
              {FOCUS_TRAIL.map((tag, i) => (
                <li key={tag} className="inline-flex items-center gap-2">
                  {tag}
                  {i < FOCUS_TRAIL.length - 1 && (
                    <span aria-hidden className="text-foreground/25">
                      ·
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="border-t border-border pt-4">
            <div
              data-reveal
              style={{ "--index": 1 } as React.CSSProperties}
              className="flex items-baseline justify-between gap-4"
            >
              <span className="section-label">Fact file</span>
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground tabular-nums">
                {String(facts.length).padStart(2, "0")} entries
              </span>
            </div>
            <dl data-reveal="stagger" className="mt-4">
              {facts.map((fact) => (
                <div
                  key={fact.label}
                  className="grid grid-cols-[84px_1fr] gap-4 border-b border-border py-3.5"
                >
                  <dt className="pt-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                    {fact.label}
                  </dt>
                  <dd className="text-sm leading-relaxed text-foreground/90">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      {/* Between two cities + reply card */}
      <div
        data-reveal
        className="dispatch-card relative mt-14 overflow-hidden rounded-xl border border-border bg-card"
      >
        {/* Dispatch header */}
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-border px-5 py-3 sm:px-7">
          <span className="section-label">Between two cities</span>
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground tabular-nums">
            Intercontinental dispatch · ~8,300 km
          </span>
        </div>

        {/* Route spread */}
        <div className="relative px-5 py-7 sm:px-7 sm:py-8">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-40"
            style={{
              backgroundImage:
                "linear-gradient(to right, var(--border) 1px, transparent 1px), linear-gradient(to bottom, var(--border) 1px, transparent 1px)",
              backgroundSize: "28px 28px",
              maskImage:
                "radial-gradient(ellipse at center, black 20%, transparent 78%)",
              WebkitMaskImage:
                "radial-gradient(ellipse at center, black 20%, transparent 78%)",
            }}
          />

          <div className="relative grid grid-cols-1 gap-6 sm:grid-cols-[minmax(0,1fr)_minmax(170px,280px)_minmax(0,1fr)] sm:items-center sm:gap-5">
            {/* Origin */}
            <div className="min-w-0">
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                01 / Origin
              </span>
              <p className="mt-2 font-display text-3xl italic leading-[0.95] sm:text-[2.25rem]">
                Tiruvannamalai
              </p>
              <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                Tamil Nadu, India · IST
              </p>
              <p className="mt-1 font-mono text-[10px] tabular-nums text-muted-foreground">
                12.22°N, 79.07°E
              </p>
              <p className="mt-3 flex items-start gap-2 font-mono text-[10px] uppercase leading-relaxed tracking-[0.1em] text-foreground/75">
                <span
                  aria-hidden="true"
                  className="mt-1 h-1 w-1 shrink-0 rounded-full bg-foreground/50"
                />
                <span>B.Tech AI · SRMIST · 2022—26</span>
              </p>
            </div>

            {/* Route */}
            <div className="relative flex items-center justify-center py-1">
              <svg
                viewBox="0 0 320 110"
                fill="none"
                aria-hidden="true"
                className="h-auto w-full max-w-[320px] text-foreground/45"
              >
                <line
                  x1="14"
                  y1="94"
                  x2="306"
                  y2="94"
                  stroke="currentColor"
                  strokeWidth="1"
                  opacity="0.5"
                />
                {[14, 50, 86, 122, 158, 194, 230, 266, 302].map((x) => (
                  <line
                    key={x}
                    x1={x}
                    y1="90"
                    x2={x}
                    y2="98"
                    stroke="currentColor"
                    strokeWidth="1"
                    opacity="0.5"
                  />
                ))}
                <path
                  d="M 14 78 Q 160 4 306 78"
                  className="dispatch-route-line"
                  stroke="currentColor"
                  strokeWidth="1.25"
                  strokeDasharray="2 5"
                  strokeLinecap="round"
                />
                <circle cx="14" cy="78" r="3" className="fill-foreground" />
                <circle
                  cx="14"
                  cy="78"
                  r="7"
                  className="fill-none stroke-foreground/25"
                  strokeWidth="1"
                />
                <circle
                  cx="14"
                  cy="78"
                  r="7"
                  className="dispatch-ping fill-none stroke-foreground/30"
                  strokeWidth="1"
                />
                <circle
                  cx="306"
                  cy="78"
                  r="3"
                  className="fill-[var(--pastel-green-fg)]"
                />
                <circle
                  cx="306"
                  cy="78"
                  r="7"
                  className="fill-none stroke-[var(--pastel-green-fg)] opacity-50"
                  strokeWidth="1"
                />
                <circle
                  cx="306"
                  cy="78"
                  r="7"
                  className="dispatch-ping dispatch-ping-arrival fill-none stroke-[var(--pastel-green-fg)]"
                  strokeWidth="1"
                />
                <circle cx="110" cy="45" r="1.75" className="fill-foreground/60" />
                <line
                  x1="110"
                  y1="45"
                  x2="110"
                  y2="90"
                  stroke="currentColor"
                  strokeWidth="1"
                  strokeDasharray="1 4"
                  opacity="0.4"
                />
                <circle cx="207" cy="45" r="1.75" className="fill-foreground/60" />
                <line
                  x1="207"
                  y1="45"
                  x2="207"
                  y2="90"
                  stroke="currentColor"
                  strokeWidth="1"
                  strokeDasharray="1 4"
                  opacity="0.4"
                />
                <g transform="translate(160 41)">
                  <g className="dispatch-plane">
                    <circle
                      r="14"
                      className="fill-background"
                      stroke="var(--border)"
                      strokeWidth="1"
                    />
                    <g transform="translate(-8 -8) scale(0.0625)">
                      <path
                        d={DISPATCH_PLANE_PATH}
                        transform="rotate(45 128 128)"
                        className="fill-foreground"
                      />
                    </g>
                  </g>
                </g>
              </svg>
            </div>

            {/* Arrival */}
            <div className="min-w-0 sm:text-right">
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                02 / Arrival
              </span>
              <p className="mt-2 font-display text-3xl italic leading-[0.95] sm:text-[2.25rem]">
                Edinburgh
              </p>
              <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                United Kingdom · GMT/BST
              </p>
              <p className="mt-1 font-mono text-[10px] tabular-nums text-muted-foreground">
                55.95°N, 3.19°W
              </p>
              <p className="mt-3 flex items-start gap-2 font-mono text-[10px] uppercase leading-relaxed tracking-[0.1em] text-foreground/75 sm:justify-end">
                <span
                  aria-hidden="true"
                  className="mt-1 h-1 w-1 shrink-0 rounded-full bg-[var(--pastel-green-fg)]"
                />
                <span>MSc Applied Data Science · Heriot-Watt · 2026—27</span>
              </p>
            </div>
          </div>
        </div>

        {/* Perforation */}
        <div aria-hidden="true" className="relative">
          <div className="border-t border-dashed border-border" />
          <span className="absolute -left-2.5 -top-2.5 h-5 w-5 rounded-full border border-border bg-background" />
          <span className="absolute -right-2.5 -top-2.5 h-5 w-5 rounded-full border border-border bg-background" />
        </div>

        {/* Connect / reply card */}
        <div className="grid grid-cols-1 items-center gap-x-10 gap-y-8 px-5 py-7 sm:px-7 sm:py-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="section-label">Connect</span>
            <p className="mt-3 font-display text-3xl leading-tight sm:text-4xl">
              Want to <em className="italic">build</em> something?
            </p>
            <p className="mt-3 max-w-md text-muted-foreground">
              I&apos;m open to AI/ML projects, research collaborations and
              full-stack engineering. Send a dispatch across the arc — or just
              say hi.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
              <TrackedSocialLink
                href={profile.github}
                network="github"
                location="about_connect"
                target="_blank"
                rel="noopener noreferrer me"
                aria-label={`Visit ${profile.name}'s GitHub profile`}
                className="link-underline inline-flex min-h-6 items-center gap-2 py-1 text-sm"
              >
                <GithubLogo weight="bold" className="h-4 w-4" />
                GitHub — open source
              </TrackedSocialLink>
              <TrackedSocialLink
                href={profile.linkedin}
                network="linkedin"
                location="about_connect"
                target="_blank"
                rel="noopener noreferrer me"
                aria-label={`Visit ${profile.name}'s LinkedIn profile`}
                className="link-underline inline-flex min-h-6 items-center gap-2 py-1 text-sm"
              >
                <LinkedinLogo weight="bold" className="h-4 w-4" />
                LinkedIn — work history
              </TrackedSocialLink>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-lg border border-dashed border-border-strong bg-background/70 p-4 sm:p-5">
              <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 border-b border-border pb-3">
                <span className="section-label">Reply card</span>
                <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground">
                  No postage needed
                </span>
              </div>
              <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1.5 font-mono text-[10px] uppercase tracking-[0.1em]">
                <dt className="text-muted-foreground">To</dt>
                <dd className="text-foreground/85">Pragadeeswaran K</dd>
                <dt className="text-muted-foreground">Subject</dt>
                <dd className="text-foreground/85">Let&apos;s build something</dd>
              </dl>
              <div className="mt-4 flex flex-col gap-2.5">
                <a
                  href="/pragadeeswaran.vcf"
                  download="pragadeeswaran.vcf"
                  className="btn-primary w-full"
                >
                  <DownloadSimple weight="bold" className="h-3.5 w-3.5" />
                  Save Contact
                </a>
                <a href="#contact" className="btn-secondary w-full">
                  Send a message
                  <ArrowUpRight weight="bold" className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
