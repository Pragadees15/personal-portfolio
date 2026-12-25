"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { FEATURED_PROJECT_COUNT, profile } from "@/data/resume";
import { useFocusTrap } from "@/hooks/useFocusTrap";
import { trackSocialLinkClick } from "@/lib/analytics";
import {
  Briefcase,
  ExternalLink,
  FileDown,
  GraduationCap,
  Mail,
  Phone,
  X,
  Zap,
} from "lucide-react";

export function RecruiterModal() {
  const [open, setOpen] = useState(false);
  const [animateIn, setAnimateIn] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  useFocusTrap(dialogRef, open);

  useEffect(() => {
    function onOpen() {
      setOpen(true);
    }
    window.addEventListener("open-recruiter-mode", onOpen);
    return () => window.removeEventListener("open-recruiter-mode", onOpen);
  }, []);

  useEffect(() => {
    const id = requestAnimationFrame(() => setAnimateIn(open));
    return () => cancelAnimationFrame(id);
  }, [open]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  if (!open) return null;

  const close = () => {
    setAnimateIn(false);
    setTimeout(() => setOpen(false), 150);
  };

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center p-3 sm:p-4">
      {/* Backdrop */}
      <div
        className={`absolute inset-0 bg-black/65 backdrop-blur-md transition-opacity duration-200 ${
          animateIn ? "opacity-100" : "opacity-0"
        }`}
        onClick={close}
      />

      {/* Modal Dialog */}
      <div
        ref={dialogRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-label="Recruiter 60-second summary"
        className={`relative z-[81] flex w-full max-w-2xl flex-col rounded-xl border border-foreground/20 bg-background p-5 sm:p-8 shadow-2xl transition-all duration-200 max-h-[88dvh] outline-none ${
          animateIn
            ? "scale-100 opacity-100 translate-y-0"
            : "scale-95 opacity-0 translate-y-3"
        }`}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-foreground/10 pb-5">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-[var(--accent-lime)]/20 px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--accent-lime-ink)] dark:text-[var(--accent-lime)]">
                <Zap className="h-3 w-3 fill-current shrink-0" />
                60-Second Executive Pitch
              </span>
              <span className="whitespace-nowrap font-mono text-[10px] text-muted-foreground uppercase tracking-[0.16em]">
                For Hiring Teams
              </span>
            </div>
            <h2 className="mt-2 font-display text-3xl italic leading-tight text-foreground">
              {profile.name}
            </h2>
            <p className="font-mono text-xs text-muted-foreground tracking-[0.14em] uppercase">
              AI/ML Engineer · {profile.location}
            </p>
          </div>

          <button
            onClick={close}
            aria-label="Close modal"
            className="rounded-full border border-foreground/15 p-1.5 text-muted-foreground transition hover:border-foreground/40 hover:text-foreground"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Core Pillars */}
        <div className="mt-5 space-y-4 overflow-y-auto pr-1 flex-1 min-h-0">
          {/* Academic Foundation */}
          <div className="rounded-lg border border-foreground/10 bg-secondary/30 p-4">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.16em] text-foreground font-semibold">
              <GraduationCap className="h-4 w-4 text-[var(--accent-lime)]" />
              <span>Academic Foundation</span>
            </div>
            <div className="mt-2.5 space-y-2 text-sm text-muted-foreground leading-relaxed">
              <p>
                🎓 <strong className="text-foreground">MSc in Applied Data Science</strong> at{" "}
                <span className="text-foreground">Heriot-Watt University, Edinburgh, UK</span>.
              </p>
              <p>
                B.Tech in Artificial Intelligence from{" "}
                <span className="text-foreground">SRMIST</span> —{" "}
                <span className="font-mono text-foreground font-semibold">CGPA 9.39/10</span> (Top Decile).
              </p>
            </div>
          </div>

          {/* Core Technical Highlights */}
          <div className="rounded-lg border border-foreground/10 bg-secondary/30 p-4">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.16em] text-foreground font-semibold">
              <Briefcase className="h-4 w-4 text-[var(--accent-lime)]" />
              <span>Specializations & Focus</span>
            </div>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
              Specialized in <strong className="text-foreground">Computer Vision</strong>,{" "}
              <strong className="text-foreground">Deep Reinforcement Learning</strong>,{" "}
              <strong className="text-foreground">Agentic Systems</strong>, and{" "}
              <strong className="text-foreground">Efficient ML Deployment</strong> (PyTorch, TensorFlow, OpenCV, RAPIDS, Next.js).
            </p>
          </div>

          {/* Direct Contact */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 rounded-lg border border-foreground/10 bg-secondary/20 px-4 py-3 text-xs font-mono">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-1.5 text-foreground/90 hover:text-foreground transition-colors break-all"
            >
              <Mail className="h-3.5 w-3.5 text-[var(--accent-lime)] shrink-0" />
              <span>{profile.email}</span>
            </a>
            {profile.phones.map((phone) => (
              <a
                key={phone.href}
                href={phone.href}
                className="inline-flex items-center gap-1.5 text-foreground/90 hover:text-foreground transition-colors tabular-nums"
              >
                <Phone className="h-3.5 w-3.5 text-[var(--accent-lime)] shrink-0" />
                <span className="text-[10px] text-muted-foreground font-semibold">{phone.label}</span>
                <span>{phone.number}</span>
              </a>
            ))}
          </div>

          {/* Quick Stats Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1">
            <div className="rounded border border-foreground/10 p-2.5 text-center">
              <span className="font-mono text-lg font-bold tabular-nums text-foreground">9.39</span>
              <p className="text-[10px] font-mono uppercase tracking-[0.12em] text-muted-foreground">CGPA / 10</p>
            </div>
            <div className="rounded border border-foreground/10 p-2.5 text-center">
              <span className="font-mono text-lg font-bold tabular-nums text-foreground">{FEATURED_PROJECT_COUNT}</span>
              <p className="text-[10px] font-mono uppercase tracking-[0.12em] text-muted-foreground">Featured Builds</p>
            </div>
            <div className="rounded border border-foreground/10 p-2.5 text-center">
              <span className="font-mono text-lg font-bold tabular-nums text-foreground">Dual</span>
              <p className="text-[10px] font-mono uppercase tracking-[0.12em] text-muted-foreground">IN / UK Timezone</p>
            </div>
            <div className="rounded border border-foreground/10 p-2.5 text-center">
              <span className="font-mono text-lg font-bold tabular-nums text-[var(--accent-lime-ink)] dark:text-[var(--accent-lime)]">Ready</span>
              <p className="text-[10px] font-mono uppercase tracking-[0.12em] text-muted-foreground">Immediate Hire</p>
            </div>
          </div>
        </div>

        {/* Action Row */}
        <div className="mt-5 shrink-0 flex flex-wrap items-center justify-between gap-3 border-t border-foreground/10 pt-4 sm:pt-5">
          <div className="flex flex-wrap items-center gap-2">
            <a
              href="/resume"
              className="inline-flex items-center gap-2 rounded-md bg-foreground px-4 py-2 font-mono text-xs uppercase tracking-[0.14em] text-background font-semibold transition hover:opacity-90"
            >
              <FileDown className="h-3.5 w-3.5" />
              <span>View Full Résumé</span>
            </a>

            <Link
              href="/#contact"
              onClick={close}
              className="inline-flex items-center gap-2 rounded-md border border-foreground/20 px-3.5 py-2 font-mono text-xs uppercase tracking-[0.14em] text-foreground transition hover:border-foreground/50"
            >
              <span>Contact form</span>
            </Link>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackSocialLinkClick({
                  network: "linkedin",
                  url: profile.linkedin,
                  location: "recruiter_modal",
                })
              }
              className="inline-flex items-center gap-1.5 text-xs font-mono text-muted-foreground hover:text-foreground transition-colors"
            >
              <span>LinkedIn</span>
              <ExternalLink className="h-3 w-3" />
            </a>
            <span className="text-muted-foreground/30">·</span>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackSocialLinkClick({
                  network: "github",
                  url: profile.github,
                  location: "recruiter_modal",
                })
              }
              className="inline-flex items-center gap-1.5 text-xs font-mono text-muted-foreground hover:text-foreground transition-colors"
            >
              <span>GitHub</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default RecruiterModal;
