"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import {
  AirplaneTilt,
  ArrowUpRight,
  DownloadSimple,
  GithubLogo,
  LinkedinLogo,
  MapPin,
} from "@phosphor-icons/react";

import {
  FEATURED_PROJECT_COUNT,
  profile,
  education,
  researchInterests,
} from "@/data/resume";
import { SectionHeading } from "@/components/SectionHeading";
import { trackSocialLinkClick } from "@/lib/analytics";

type AboutProps = {
  avatarUrl: string;
};

const FOCUS_TRAIL = researchInterests.slice(0, 6);

export function About({ avatarUrl }: AboutProps) {
  const projectCount = FEATURED_PROJECT_COUNT;
  const eduCgpaMatch = education
    ?.find((e) => /CGPA/i.test(e.meta ?? ""))
    ?.meta?.match(/CGPA\s*([0-9.]+)/i);
  const summaryCgpaMatch = profile.summary.match(/CGPA\s*([0-9.]+)/i);
  const cgpaValue = eduCgpaMatch?.[1] || summaryCgpaMatch?.[1] || "9.39";

  const [vCardUrl, setVCardUrl] = useState("");

  useEffect(() => {
    const lines = [
      "BEGIN:VCARD",
      "VERSION:3.0",
      `FN:${profile.name}`,
      `TITLE:${profile.role}`,
      `EMAIL:${profile.email}`,
      ...profile.phones.map(
        (p) => `TEL;TYPE=CELL:${p.href.replace("tel:", "")}`,
      ),
      "END:VCARD",
    ].filter(Boolean);
    const blob = new Blob([lines.join("\n")], {
      type: "text/x-vcard;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const id = requestAnimationFrame(() => setVCardUrl(url));
    return () => {
      cancelAnimationFrame(id);
      URL.revokeObjectURL(url);
    };
  }, []);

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
            <MapPin className="h-3 w-3" />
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

      {/* Between two cities */}
      <div data-reveal className="mt-14 border-y border-border py-8">
        <div className="flex items-baseline justify-between gap-4">
          <span className="section-label">Between two cities</span>
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground tabular-nums">
            ~8,300 km arc
          </span>
        </div>
        <div className="mt-6 grid grid-cols-1 items-center gap-6 sm:grid-cols-[1fr_auto_1fr] sm:gap-8">
          <div>
            <p className="font-display text-2xl italic leading-tight sm:text-3xl">
              Tiruvannamalai
            </p>
            <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
              Tamil Nadu, IN
            </p>
            <p className="mt-1 font-mono text-[10px] text-muted-foreground tabular-nums">
              12.22°N, 79.07°E · IST
            </p>
          </div>

          <div className="relative flex items-center justify-center">
            <svg
              className="h-12 w-44 text-foreground/50 sm:w-56"
              viewBox="0 0 224 48"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M 8 38 Q 112 2 216 38"
                stroke="currentColor"
                strokeWidth="1"
                strokeDasharray="3 4"
              />
              <circle cx="8" cy="38" r="3" className="fill-foreground" />
              <circle
                cx="216"
                cy="38"
                r="3"
                className="fill-[var(--pastel-green-fg)]"
              />
              <circle
                cx="216"
                cy="38"
                r="7"
                strokeWidth="1"
                className="stroke-[var(--pastel-green-fg)] fill-none opacity-50"
              />
            </svg>
            <AirplaneTilt
              aria-hidden
              className="absolute left-1/2 top-[38%] h-4 w-4 -translate-x-1/2 -translate-y-1/2 rotate-45 text-foreground/60"
            />
          </div>

          <div className="sm:text-right">
            <p className="font-display text-2xl italic leading-tight sm:text-3xl">
              Edinburgh
            </p>
            <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
              United Kingdom
            </p>
            <p className="mt-1 font-mono text-[10px] text-muted-foreground tabular-nums">
              55.95°N, 3.19°W · GMT/BST
            </p>
          </div>
        </div>
      </div>

      {/* Connect */}
      <div
        data-reveal
        className="mt-14 grid grid-cols-1 items-center gap-x-10 gap-y-8 lg:grid-cols-12"
      >
        <div className="lg:col-span-7">
          <span className="section-label">Connect</span>
          <p className="mt-3 font-display text-3xl leading-tight sm:text-4xl">
            Want to <em className="italic">build</em> something?
          </p>
          <p className="mt-3 max-w-md text-muted-foreground">
            I&apos;m open to AI/ML projects, research collaborations and
            full-stack engineering — say hi.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-5">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer me"
              onClick={() =>
                trackSocialLinkClick({
                  network: "github",
                  url: profile.github,
                  location: "about_connect",
                })
              }
              aria-label={`Visit ${profile.name}'s GitHub profile`}
              className="link-underline inline-flex min-h-6 items-center gap-2 py-1 text-sm"
            >
              <GithubLogo className="h-4 w-4" />
              GitHub — open source
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer me"
              onClick={() =>
                trackSocialLinkClick({
                  network: "linkedin",
                  url: profile.linkedin,
                  location: "about_connect",
                })
              }
              aria-label={`Visit ${profile.name}'s LinkedIn profile`}
              className="link-underline inline-flex min-h-6 items-center gap-2 py-1 text-sm"
            >
              <LinkedinLogo className="h-4 w-4" />
              LinkedIn — work history
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center lg:col-span-5 lg:flex-col lg:items-end">
          <a
            href={vCardUrl || "#"}
            download="pragadeeswaran.vcf"
            className="btn-primary"
          >
            <DownloadSimple className="h-3.5 w-3.5" />
            Save Contact
          </a>
          <a href="#contact" className="btn-secondary">
            Send a message
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
