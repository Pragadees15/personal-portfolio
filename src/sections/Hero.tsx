"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  FileText,
  GithubLogo,
  Lightning,
  MapPin,
} from "@phosphor-icons/react";

import { profile } from "@/data/resume";
import Modal from "@/components/Modal";
import { ResumeViewer } from "@/components/ResumeViewer";
import { isMobileDevice } from "@/lib/utils";
import { trackProjectLinkClick } from "@/lib/analytics";

type HeroProps = {
  avatarUrl: string;
};

const ROLES = [
  "Computer Vision",
  "Reinforcement Learning",
  "Agentic Systems",
  "Generative Models",
];

export function Hero({ avatarUrl }: HeroProps) {
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [tnTime, setTnTime] = useState("");
  const [ediTime, setEdiTime] = useState("");

  useEffect(() => {
    const onResize = () => setIsMobile(isMobileDevice());
    const open = () => setIsResumeOpen(true);

    const updateTime = () => {
      const now = new Date();
      setTnTime(
        new Intl.DateTimeFormat("en-US", {
          timeZone: "Asia/Kolkata",
          hour: "numeric",
          minute: "2-digit",
          hour12: true,
        }).format(now),
      );
      setEdiTime(
        new Intl.DateTimeFormat("en-US", {
          timeZone: "Europe/London",
          hour: "numeric",
          minute: "2-digit",
          hour12: true,
        }).format(now),
      );
    };

    const raf = requestAnimationFrame(() => {
      setIsMobile(isMobileDevice());
      updateTime();
    });
    window.addEventListener("resize", onResize, { passive: true });
    window.addEventListener("open-resume-viewer", open);
    const id = window.setInterval(updateTime, 10_000);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("open-resume-viewer", open);
      window.clearInterval(id);
    };
  }, []);

  const [first, ...rest] = profile.name.split(" ");

  return (
    <section
      id="hero"
      className="relative min-h-[100svh] flex flex-col justify-end pb-10 sm:pb-14 lg:pb-16 pt-24 sm:pt-28"
    >
      <div className="site-container relative w-full">
        {/* Masthead */}
        <div
          className="grid grid-cols-2 sm:grid-cols-12 gap-y-4 gap-x-6 mb-8 sm:mb-10 animate-fade-in-up"
          style={{ animationDelay: "40ms" }}
        >
          <div className="col-span-1 sm:col-span-3 flex flex-col gap-1">
            <span className="section-label">Vol. 26 / Edition I</span>
            <span className="font-mono text-xs text-foreground tabular-nums">
              {new Date().getFullYear()}
            </span>
          </div>

          <div className="col-span-1 sm:col-span-6 flex flex-col gap-1 sm:items-center sm:text-center">
            <span className="section-label">A portfolio by</span>
            <span className="font-display italic text-base">
              Pragadeeswaran K
            </span>
          </div>

          <div className="col-span-2 sm:col-span-3 flex flex-col gap-1 sm:items-end sm:text-right">
            <div
              className="flex flex-wrap items-center gap-x-2 gap-y-0.5 sm:flex-col sm:items-end sm:gap-x-0 lg:flex-row lg:flex-wrap lg:items-center lg:gap-x-2 sm:justify-end font-mono text-[11px] uppercase tracking-[0.1em] text-muted-foreground tabular-nums"
              title="Tamil Nadu (IST, Asia/Kolkata) · Edinburgh (GMT/BST, Europe/London)"
            >
              <span className="inline-flex items-center gap-1">
                <span className="text-foreground font-medium">TN</span>{" "}
                {tnTime || "—"}
              </span>
              <span className="opacity-30 sm:hidden lg:inline">/</span>
              <span className="inline-flex items-center gap-1">
                <span className="text-foreground font-medium">EDI</span>{" "}
                {ediTime || "—"}
              </span>
            </div>
            <span className="font-mono text-xs text-foreground inline-flex items-center gap-2 sm:justify-end">
              <span className="status-dot" />
              Available for work
            </span>
          </div>
        </div>

        <div className="rule-h" />

        {/* Main grid */}
        <div className="mt-8 sm:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-x-10 gap-y-10 items-end">
          {/* Headline column */}
          <div className="lg:col-span-8 flex flex-col gap-6">
            <div
              className="flex items-center gap-4 animate-fade-in-up"
              style={{ animationDelay: "100ms" }}
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                Hello
              </span>
              <span className="h-px w-8 bg-border" />
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-foreground">
                I&apos;m an engineer
              </span>
            </div>

            <h1
              className="display-serif text-[clamp(2.75rem,7vw,6rem)] leading-[0.98] tracking-[-0.02em] animate-fade-in-up"
              style={{ animationDelay: "160ms" }}
            >
              <span className="block">
                {first}{" "}
                <span className="italic accent-mark">{rest.join(" ")}</span>
              </span>
              <span className="block text-muted-foreground">
                building{" "}
                <span className="italic text-foreground">human-centered</span>{" "}
                <span className="text-foreground">AI.</span>
              </span>
            </h1>

            <p
              className="max-w-xl text-base sm:text-lg text-muted-foreground leading-relaxed animate-fade-in-up"
              style={{ animationDelay: "220ms" }}
            >
              I&apos;m <span className="text-foreground">Pragadeeswaran K</span>
              {" "}— an AI/ML engineer building human-centered AI products. I
              take machine learning ideas from notebook to production with fast
              experiments, clean engineering, and interfaces people actually
              want to use.
              <span className="text-foreground"> CGPA 9.39 / 10.</span>
            </p>

            {/* CTA cluster */}
            <div
              className="flex flex-wrap items-center gap-3 pt-2 animate-fade-in-up"
              style={{ animationDelay: "280ms" }}
            >
              <button
                type="button"
                onClick={() => setIsResumeOpen(true)}
                className="btn-primary"
              >
                <FileText className="h-3.5 w-3.5" />
                <span>Read the Résumé</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  window.dispatchEvent(new Event("open-recruiter-mode"))
                }
                className="btn-secondary"
                title="60-second summary for hiring managers"
              >
                <Lightning className="h-3.5 w-3.5" />
                <span>60s Pitch</span>
              </button>
              <a
                href={profile.sourceRepo}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackProjectLinkClick({
                    projectName: "Personal Portfolio",
                    linkType: "source_code",
                    url: profile.sourceRepo,
                    location: "hero",
                  })
                }
                className="btn-secondary"
              >
                <GithubLogo className="h-3.5 w-3.5" />
                <span>Source code</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <Link
                href="#projects"
                className="inline-flex items-center gap-2 whitespace-nowrap font-mono text-xs uppercase tracking-[0.1em] text-foreground link-underline px-2 py-2"
              >
                View work
                <ArrowDownRight className="h-3.5 w-3.5 shrink-0" />
              </Link>
            </div>
          </div>

          {/* Portrait column */}
          <div
            className="lg:col-span-4 flex flex-col gap-4 animate-fade-in-up"
            style={{ animationDelay: "200ms" }}
          >
            <figure className="w-full max-w-sm self-end lg:self-auto">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl border border-border bg-secondary">
                <Image
                  src={avatarUrl}
                  alt="Portrait of Pragadeeswaran K, AI/ML Engineer based in Edinburgh, UK"
                  fill
                  priority
                  sizes="(max-width: 1024px) 60vw, 340px"
                  className="object-cover grayscale-[0.2] contrast-[1.02] transition-[filter] duration-500 hover:grayscale-0"
                />
              </div>
              <figcaption className="mt-3 flex items-baseline justify-between text-muted-foreground">
                <span className="font-mono text-[10px] uppercase tracking-[0.14em]">
                  Fig. 01 — Author
                </span>
                <span className="font-display italic text-sm">est. 2004</span>
              </figcaption>
            </figure>

            <div className="self-end lg:self-auto w-full max-w-sm flex items-center justify-between gap-4 text-[11px] font-mono uppercase tracking-[0.1em] text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5" />
                12.22°N · 79.07°E
              </span>
              <span className="text-foreground">IST · UTC+5:30</span>
            </div>
          </div>
        </div>

        {/* Focus marquee */}
        <div
          className="mt-16 sm:mt-24 animate-fade-in-up"
          style={{ animationDelay: "340ms" }}
        >
          <div className="rule-h" />
          <div className="flex items-center gap-3 sm:gap-6 overflow-hidden mask-fade-x py-5">
            <div
              className="flex shrink-0 animate-scroll-left gap-3 sm:gap-6 will-change-transform"
              style={{ animationDuration: "48s" }}
            >
              <div className="flex shrink-0 gap-3 sm:gap-6">
                {ROLES.map((role) => (
                  <span
                    key={role}
                    className="inline-flex items-center gap-3 whitespace-nowrap font-display italic text-2xl sm:text-3xl text-muted-foreground"
                  >
                    {role}
                    <span className="h-1 w-1 rounded-full bg-border-strong" />
                  </span>
                ))}
              </div>
              <div
                className="flex shrink-0 gap-3 sm:gap-6"
                aria-hidden="true"
              >
                {[...ROLES, ...ROLES, ...ROLES].map((role, idx) => (
                  <span
                    key={`${role}-clone-${idx}`}
                    className="inline-flex items-center gap-3 whitespace-nowrap font-display italic text-2xl sm:text-3xl text-muted-foreground"
                  >
                    {role}
                    <span className="h-1 w-1 rounded-full bg-border-strong" />
                  </span>
                ))}
              </div>
            </div>
          </div>
          <div className="rule-h" />
        </div>
      </div>

      {/* Resume Modal */}
      <Modal
        open={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
        title="Résumé"
        className="p-0"
      >
        <ResumeViewer
          pdfUrl="/resume.pdf"
          onClose={() => setIsResumeOpen(false)}
          isMobile={isMobile}
        />
      </Modal>
    </section>
  );
}
