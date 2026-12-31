import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  CaretDown,
  X,
} from "@phosphor-icons/react/ssr";

import { CurrentYear } from "@/components/CurrentYear";
import { ThemeToggle } from "@/components/ThemeToggle";
import { profile } from "@/data/resume";

export const metadata: Metadata = {
  title: "Page not found · 404",
  description:
    "The page you were looking for doesn't exist on Pragadeeswaran K's portfolio. Browse selected work, the résumé, or jump back to the homepage.",
  robots: null,
  alternates: null,
  openGraph: null,
  twitter: null,
};

const STATIONS = [
  { number: "01", label: "About", href: "/#about", aria: "About — a short profile" },
  { number: "02", label: "Interests", href: "/#interests", aria: "Interests — research areas" },
  { number: "03", label: "Stack", href: "/#skills", aria: "Stack — tools of the trade" },
  { number: "04", label: "Education", href: "/#education", aria: "Education — academic foundation" },
  { number: "05", label: "Experience", href: "/#experience", aria: "Experience — where I've shipped" },
  { number: "06", label: "Work", href: "/#projects", aria: "Selected work — builds and experiments" },
  { number: "07", label: "Credentials", href: "/#certifications", aria: "Credentials — verified skills" },
  { number: "08", label: "Honors", href: "/#honors", aria: "Honors — recognition" },
  { number: "09", label: "Leadership", href: "/#leadership", aria: "Leadership — impact and community" },
  { number: "10", label: "Contact", href: "/#contact", aria: "Contact — say hello" },
  { number: "11", label: "FAQ", href: "/#faq", aria: "FAQ — quick answers" },
];

export default function NotFound() {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="min-h-[100dvh] bg-background text-foreground focus:outline-none"
    >
      <div className="site-container py-12 sm:py-20">
        <div className="mb-10 flex items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Back to the homepage
          </Link>
          <div className="flex items-center gap-3">
            <span className="hidden font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground tabular-nums sm:inline">
              Line 26 · Service notice
            </span>
            <ThemeToggle />
          </div>
        </div>

        <div className="mb-10 max-w-3xl">
          <span className="section-label">Service notice — 404</span>
          <h1
            data-reveal="mask"
            className="display-serif mt-4 text-balance text-[clamp(2.5rem,7.5vw,5.5rem)] leading-[0.98] tracking-[-0.02em]"
          >
            End of the{" "}
            <em className="italic">
              <span className="accent-mark">line</span>
            </em>
            .
          </h1>
          <p
            data-reveal
            style={{ "--index": 1 } as React.CSSProperties}
            className="mt-5 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base"
          >
            The page you&apos;re looking for isn&apos;t on Line 26. Maybe the
            URL was mistyped, or the link is stale. Hop back on at any station
            below — or head back to the homepage to keep exploring AI/ML
            projects, research and writing.
          </p>
        </div>

        {/* Transit map */}
        <div
          data-reveal="wipe"
          className="rounded-[4px] border border-border bg-card p-6 shadow-[0_24px_48px_-32px_rgba(0,0,0,0.25)] sm:p-8"
        >
          <div className="mb-6 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <span className="section-label">Line 26 — Portfolio line</span>
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground tabular-nums">
              11 stations · 1 closed
            </span>
          </div>

          {/* Horizontal map (desktop) */}
          <div className="relative hidden lg:block">
            <div
              aria-hidden="true"
              className="absolute left-[4.1667%] top-[38px] h-[2px] w-[83.3333%] bg-[var(--pastel-green-fg)]"
            />
            <div
              aria-hidden="true"
              className="absolute left-[87.5%] top-[38px] h-[2px] w-[8.3333%] bg-[repeating-linear-gradient(90deg,var(--pastel-green-fg)_0_6px,transparent_6px_12px)]"
            />
            <div className="relative flex items-start">
              {STATIONS.map((station) => (
                <Link
                  key={station.href}
                  href={station.href}
                  aria-label={station.aria}
                  className="group flex flex-1 flex-col items-center px-1 text-center"
                >
                  <span className="flex h-8 items-end justify-center pb-1.5" aria-hidden="true" />
                  <span className="relative z-10 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-[var(--pastel-green-fg)] bg-background transition-colors group-hover:bg-[var(--pastel-green-fg)]" />
                  <span className="mt-2.5 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground tabular-nums">
                    {station.number}
                  </span>
                  <span className="mt-0.5 font-display text-[13px] leading-tight text-foreground transition-colors group-hover:text-[var(--pastel-green-fg)]">
                    {station.label}
                  </span>
                </Link>
              ))}

              <div className="flex flex-1 flex-col items-center px-1 text-center">
                <span className="flex h-8 items-end justify-center pb-1.5">
                  <span className="inline-flex items-center gap-1 whitespace-nowrap font-mono text-[9px] uppercase tracking-[0.14em] text-foreground">
                    You are here
                    <CaretDown className="h-2.5 w-2.5" aria-hidden="true" />
                  </span>
                </span>
                <span className="relative z-10 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-dashed border-foreground/40 bg-background">
                  <X className="h-2 w-2 text-foreground/50" aria-hidden="true" />
                </span>
                <span className="mt-2.5 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground tabular-nums">
                  404
                </span>
                <span className="mt-0.5 font-display text-[13px] leading-tight text-muted-foreground">
                  Closed
                </span>
              </div>
            </div>
          </div>

          {/* Vertical map (mobile) */}
          <div className="relative lg:hidden">
            <div
              aria-hidden="true"
              className="absolute bottom-4 left-[7px] top-4 w-[2px] bg-[var(--pastel-green-fg)]"
            />
            <ul>
              {STATIONS.map((station) => (
                <li key={station.href}>
                  <Link
                    href={station.href}
                    aria-label={station.aria}
                    className="group flex items-center gap-3 py-2.5"
                  >
                    <span className="relative z-10 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border-2 border-[var(--pastel-green-fg)] bg-background transition-colors group-hover:bg-[var(--pastel-green-fg)]" />
                    <span className="w-6 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground tabular-nums">
                      {station.number}
                    </span>
                    <span className="font-display text-base text-foreground">
                      {station.label}
                    </span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="ml-auto h-3.5 w-3.5 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100"
                    />
                  </Link>
                </li>
              ))}
              <li>
                <div className="flex items-center gap-3 py-2.5">
                  <span className="relative z-10 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border-2 border-dashed border-foreground/40 bg-background">
                    <X className="h-2 w-2 text-foreground/50" aria-hidden="true" />
                  </span>
                  <span className="w-6 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground tabular-nums">
                    404
                  </span>
                  <span className="font-display text-base text-muted-foreground">
                    Closed
                  </span>
                  <span className="ml-auto font-mono text-[9px] uppercase tracking-[0.14em] text-foreground">
                    You are here
                  </span>
                </div>
              </li>
            </ul>
          </div>

          {/* Legend */}
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-border pt-4 font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full border-2 border-[var(--pastel-green-fg)]" />
              Open station
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full border-2 border-dashed border-foreground/40" />
              Closed
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CaretDown className="h-3 w-3" aria-hidden="true" />
              You are here
            </span>
          </div>
        </div>

        <nav
          aria-label="Recovery links"
          className="mt-8 flex flex-wrap items-center gap-3"
        >
          <Link href="/" className="btn-primary">
            Back to homepage
          </Link>
          <Link
            href="/#projects"
            className="btn-secondary"
            aria-label="Jump to selected work"
          >
            Selected work
          </Link>
          <Link
            href="/resume"
            className="btn-secondary"
            aria-label="View résumé page"
          >
            Read résumé
          </Link>
          <Link
            href="/#contact"
            className="btn-secondary"
            aria-label="Open the contact form"
          >
            Get in touch
          </Link>
        </nav>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6 text-[11px] font-mono uppercase tracking-[0.12em] text-muted-foreground">
          <span>
            {profile.name} · Vol.{" "}
            <CurrentYear fallback={new Date().getFullYear()} format="short" />
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="status-dot" />
            <span>Available for work</span>
          </span>
        </div>
      </div>
    </main>
  );
}
