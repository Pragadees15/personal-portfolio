"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Briefcase,
  DownloadSimple,
  GithubLogo,
  GraduationCap,
  LinkedinLogo,
} from "@phosphor-icons/react";

import {
  FEATURED_PROJECT_COUNT,
  profile,
  education,
  researchInterests,
} from "@/data/resume";
import { SectionHeading } from "@/components/SectionHeading";
import { DualLocationJourney } from "@/components/DualLocationJourney";
import { trackSocialLinkClick } from "@/lib/analytics";

type AboutProps = {
  avatarUrl: string;
};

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

  return (
    <section id="about" className="site-container scroll-mt-24">
      <SectionHeading number="01" subtitle="About — A short profile">
        Notebook to <em className="italic">production</em>,<br />
        with a designer&apos;s eye.
      </SectionHeading>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Profile */}
        <article
          data-reveal
          className="lg:col-span-7 lg:row-span-2 card-flat p-7 sm:p-9 flex flex-col gap-7"
        >
          <header className="flex flex-wrap items-start justify-between gap-x-6 gap-y-3">
            <div className="flex min-w-0 items-center gap-4">
              <div className="relative h-14 w-14 overflow-hidden rounded-lg border border-border">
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
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground mt-1">
                  {profile.role}
                </p>
              </div>
            </div>
            <span className="chip-accent">
              <span className="status-dot" />
              Open to work
            </span>
          </header>

          <p className="text-base sm:text-lg text-foreground/90 leading-relaxed max-w-xl">
            Hello, I&apos;m Pragadeeswaran K — an AI/ML engineer building
            human-centered AI products. I ship reliable machine learning
            systems with clean, production-ready UX, turning quick research
            experiments into stable products that{" "}
            <span className="accent-underline">people actually use</span>. My
            focus is computer vision, agentic systems, and efficient ML on the
            edge and in the cloud.
          </p>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-xl">
            Currently pursuing an MSc in Applied Data Science at Heriot-Watt
            University, Edinburgh, and a B.Tech AI graduate from SRMIST (CGPA
            9.39/10). I love taking research-grade ideas — diffusion models,
            deep reinforcement learning agents, vision transformers — and
            pairing them with thoughtful design so they feel obvious to use.
          </p>

          <div className="flex flex-wrap gap-1.5 pt-1">
            {researchInterests.slice(0, 6).map((tag) => (
              <span key={tag} className="chip-mono">
                {tag}
              </span>
            ))}
          </div>
        </article>

        {/* Stats + journey */}
        <div className="lg:col-span-5 grid grid-cols-2 gap-5">
          <div
            data-reveal
            style={{ "--index": 1 } as React.CSSProperties}
            className="card-flat p-6 flex flex-col justify-between min-h-[150px]"
          >
            <div className="flex items-center justify-between">
              <span className="section-label">Projects</span>
              <Briefcase className="h-4 w-4 text-muted-foreground" />
            </div>
            <div className="font-display text-5xl tabular-nums leading-none">
              {projectCount}
            </div>
          </div>
          <div
            data-reveal
            style={{ "--index": 2 } as React.CSSProperties}
            className="card-flat p-6 flex flex-col justify-between min-h-[150px]"
          >
            <div className="flex items-center justify-between">
              <span className="section-label">CGPA</span>
              <GraduationCap className="h-4 w-4 text-muted-foreground" />
            </div>
            <div className="font-display text-5xl tabular-nums leading-none">
              {cgpaValue}
            </div>
          </div>

          <div
            data-reveal
            style={{ "--index": 3 } as React.CSSProperties}
            className="col-span-2"
          >
            <DualLocationJourney />
          </div>
        </div>

        {/* Connect */}
        <article
          data-reveal
          className="lg:col-span-12 card-flat p-7 sm:p-9 grid grid-cols-1 sm:grid-cols-12 gap-y-6 gap-x-8 items-center"
        >
          <div className="sm:col-span-7 flex flex-col gap-3">
            <span className="section-label">Connect</span>
            <p className="font-display text-3xl sm:text-4xl leading-tight">
              Want to <em className="italic">build</em> something?
            </p>
            <p className="text-muted-foreground max-w-md">
              I&apos;m open to AI/ML projects, research collaborations and
              full-stack engineering — say hi.
            </p>
            <div className="flex flex-wrap items-center gap-5 pt-2">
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
                className="link-underline inline-flex items-center gap-2 text-sm"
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
                className="link-underline inline-flex items-center gap-2 text-sm"
              >
                <LinkedinLogo className="h-4 w-4" />
                LinkedIn — work history
              </a>
            </div>
          </div>

          <div className="sm:col-span-5 flex flex-col gap-3 sm:items-end">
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
        </article>
      </div>
    </section>
  );
}
