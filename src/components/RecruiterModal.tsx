"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { FEATURED_PROJECT_COUNT, profile } from "@/data/resume";
import { useFocusTrap } from "@/hooks/useFocusTrap";
import { trackSocialLinkClick } from "@/lib/analytics";
import {
  ArrowSquareOut,
  Briefcase,
  Envelope,
  FileText,
  GraduationCap,
  Lightning,
  Phone,
  X,
} from "@phosphor-icons/react";

export function RecruiterModal() {
  const [open, setOpen] = useState(false);
  const [animateIn, setAnimateIn] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<number | null>(null);
  useFocusTrap(dialogRef, open);

  useEffect(() => {
    function onOpen() {
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
        closeTimerRef.current = null;
      }
      setOpen(true);
      setAnimateIn(false);
      requestAnimationFrame(() => setAnimateIn(true));
    }
    window.addEventListener("open-recruiter-mode", onOpen);
    return () => window.removeEventListener("open-recruiter-mode", onOpen);
  }, []);

  useEffect(
    () => () => {
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
      }
    },
    [],
  );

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

  useEffect(() => {
    if (!open) return;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = overflow;
    };
  }, [open]);

  if (!open) return null;

  const close = () => {
    setAnimateIn(false);
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
    }
    closeTimerRef.current = window.setTimeout(() => {
      closeTimerRef.current = null;
      setOpen(false);
    }, 150);
  };

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center p-3 sm:p-4">
      {/* Backdrop */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 bg-foreground/40 backdrop-blur-sm transition-opacity duration-200 ${
          animateIn ? "opacity-100" : "opacity-0"
        }`}
        onClick={close}
      />

      {/* Dialog */}
      <div
        ref={dialogRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-label="Recruiter 60-second summary"
        className={`relative z-[81] flex w-full max-w-2xl flex-col rounded-xl border border-border bg-background p-5 sm:p-8 shadow-[0_16px_48px_-12px_rgba(0,0,0,0.18)] transition-[opacity,transform] duration-200 ease-[var(--ease-out)] max-h-[88dvh] outline-none ${
          animateIn
            ? "scale-100 opacity-100 translate-y-0"
            : "scale-[0.97] opacity-0 translate-y-2"
        }`}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-border pb-5">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="chip-accent">
                <Lightning className="h-3 w-3" />
                60-Second Executive Pitch
              </span>
              <span className="whitespace-nowrap font-mono text-[10px] text-muted-foreground uppercase tracking-[0.12em]">
                For Hiring Teams
              </span>
            </div>
            <h2 className="mt-2 font-display text-3xl italic leading-tight text-foreground">
              {profile.name}
            </h2>
            <p className="font-mono text-xs text-muted-foreground tracking-[0.1em] uppercase">
              AI/ML Engineer · {profile.location}
            </p>
          </div>

          <button
            type="button"
            onClick={close}
            aria-label="Close modal"
            className="rounded-lg border border-border p-2 text-muted-foreground transition-colors duration-150 hover:border-foreground/40 hover:text-foreground active:scale-[0.96]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Core pillars */}
        <div className="mt-5 space-y-3.5 overflow-y-auto overscroll-contain pr-1 flex-1 min-h-0">
          <div className="rounded-lg border border-border bg-secondary/40 p-4">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.12em] text-foreground font-semibold">
              <GraduationCap className="h-4 w-4 text-[var(--pastel-green-fg)]" />
              <span>Academic Foundation</span>
            </div>
            <div className="mt-2.5 space-y-2 text-sm text-muted-foreground leading-relaxed">
              <p>
                <strong className="text-foreground">
                  MSc in Applied Data Science
                </strong>{" "}
                at{" "}
                <span className="text-foreground">
                  Heriot-Watt University, Edinburgh, UK
                </span>
                .
              </p>
              <p>
                B.Tech in Artificial Intelligence from{" "}
                <span className="text-foreground">SRMIST</span> —{" "}
                <span className="font-mono text-foreground font-semibold">
                  CGPA 9.39/10
                </span>{" "}
                (Top Decile).
              </p>
            </div>
          </div>

          <div className="rounded-lg border border-border bg-secondary/40 p-4">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.12em] text-foreground font-semibold">
              <Briefcase className="h-4 w-4 text-[var(--pastel-green-fg)]" />
              <span>Specializations &amp; Focus</span>
            </div>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
              Specialized in{" "}
              <strong className="text-foreground">Computer Vision</strong>,{" "}
              <strong className="text-foreground">
                Deep Reinforcement Learning
              </strong>
              , <strong className="text-foreground">Agentic Systems</strong>,
              and{" "}
              <strong className="text-foreground">
                Efficient ML Deployment
              </strong>{" "}
              (PyTorch, TensorFlow, OpenCV, RAPIDS, Next.js).
            </p>
          </div>

          {/* Direct contact */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 rounded-lg border border-border px-4 py-3 text-xs font-mono">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-1.5 text-foreground/90 hover:text-foreground transition-colors break-all"
            >
              <Envelope className="h-3.5 w-3.5 text-[var(--pastel-green-fg)] shrink-0" />
              <span>{profile.email}</span>
            </a>
            {profile.phones.map((phone) => (
              <a
                key={phone.href}
                href={phone.href}
                className="inline-flex items-center gap-1.5 text-foreground/90 hover:text-foreground transition-colors tabular-nums"
              >
                <Phone className="h-3.5 w-3.5 text-[var(--pastel-green-fg)] shrink-0" />
                <span className="text-[10px] text-muted-foreground font-semibold">
                  {phone.label}
                </span>
                <span>{phone.number}</span>
              </a>
            ))}
          </div>

          {/* Quick stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1">
            <div className="rounded-lg border border-border p-3 text-center">
              <span className="font-display text-2xl tabular-nums text-foreground">
                9.39
              </span>
              <p className="text-[10px] font-mono uppercase tracking-[0.1em] text-muted-foreground">
                CGPA / 10
              </p>
            </div>
            <div className="rounded-lg border border-border p-3 text-center">
              <span className="font-display text-2xl tabular-nums text-foreground">
                {FEATURED_PROJECT_COUNT}
              </span>
              <p className="text-[10px] font-mono uppercase tracking-[0.1em] text-muted-foreground">
                Featured Builds
              </p>
            </div>
            <div className="rounded-lg border border-border p-3 text-center">
              <span className="font-display text-2xl tabular-nums text-foreground">
                Dual
              </span>
              <p className="text-[10px] font-mono uppercase tracking-[0.1em] text-muted-foreground">
                IN / UK Timezone
              </p>
            </div>
            <div className="rounded-lg border border-border p-3 text-center">
              <span className="font-display text-2xl tabular-nums text-[var(--pastel-green-fg)]">
                Ready
              </span>
              <p className="text-[10px] font-mono uppercase tracking-[0.1em] text-muted-foreground">
                Immediate Hire
              </p>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="mt-5 shrink-0 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4 sm:pt-5">
          <div className="flex flex-wrap items-center gap-2">
            <a href="/resume" className="btn-primary">
              <FileText className="h-3.5 w-3.5" />
              <span>View Full Résumé</span>
            </a>

            <Link href="/#contact" onClick={close} className="btn-secondary">
              <span>Open contact form</span>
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
              <span>LinkedIn — open profile</span>
              <ArrowSquareOut className="h-3 w-3" />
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
              <span>GitHub — open profile</span>
              <ArrowSquareOut className="h-3 w-3" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default RecruiterModal;
