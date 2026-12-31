"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { ArrowLeft, ArrowSquareOut, DownloadSimple } from "@phosphor-icons/react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { trackResumeDownload } from "@/lib/analytics";

const ResumeClient = dynamic(() => import("./resume-client"), {
  ssr: false,
  // The placeholder mirrors the loaded layout (toolbar + PDF surface) so the
  // static summary below does not shift when the client viewer mounts.
  loading: () => (
    <div className="bg-background pb-4 text-foreground md:pb-0">
      <div className="site-container sticky top-0 z-10 py-3 sm:py-4">
        <div className="rounded-xl border border-border bg-background/85 backdrop-blur-md">
          <div className="flex items-center justify-between gap-3 px-3 py-2.5 sm:px-5 sm:py-3">
            <div className="h-[30px] w-24 rounded-lg border border-border bg-card" />
            <div className="h-[30px] w-44 rounded-lg border border-border bg-card" />
          </div>
        </div>
      </div>
      <div className="site-container pb-6">
        <div className="relative flex h-[64svh] max-h-[540px] min-h-[420px] w-full flex-col items-center justify-center gap-6 overflow-hidden rounded-xl border border-border bg-secondary/60 px-6 text-center md:h-[calc(100dvh-5.5rem)] md:max-h-none">
          <div className="relative h-12 w-12">
            <div className="absolute inset-0 rounded-full border border-border" />
            <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-foreground animate-spin" />
          </div>
          <div className="space-y-1">
            <p className="font-display italic text-2xl leading-tight">
              Loading resume…
            </p>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
              Preparing the PDF surface
            </p>
          </div>
        </div>
      </div>
    </div>
  ),
});

export default function ResumePageClient() {
  const [showViewer, setShowViewer] = useState(false);

  if (showViewer) {
    return <ResumeClient onBack={() => setShowViewer(false)} />;
  }

  return (
    <div className="bg-background text-foreground">
      <div className="site-container py-6 sm:py-8">
        <nav
          aria-label="Résumé navigation"
          className="mb-6 flex items-center justify-between gap-4"
        >
          <Link
            href="/"
            className="inline-flex h-10 items-center gap-2 rounded-lg border border-border bg-card px-3.5 font-mono text-xs uppercase tracking-[0.08em] text-muted-foreground transition-colors duration-150 hover:border-foreground/40 hover:text-foreground active:scale-[0.98]"
          >
            <ArrowLeft className="h-3.5 w-3.5 shrink-0" />
            <span>Back to portfolio</span>
          </Link>
          <ThemeToggle />
        </nav>
        <div className="relative flex min-h-[420px] flex-col items-center justify-center gap-5 overflow-hidden rounded-xl border border-border bg-secondary/60 px-6 py-14 text-center md:min-h-[520px]">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
            Curriculum Vitae · PDF
          </span>
          <p className="font-display text-4xl italic leading-none sm:text-5xl">
            Résumé
          </p>
          <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
            Load the interactive PDF viewer on demand, or read the full
            plain-text summary below. The PDF opens in a new tab if you prefer.
          </p>
          <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => setShowViewer(true)}
              className="btn-primary"
            >
              Open PDF viewer
            </button>
            <a
              href="/resume.pdf"
              download="Pragadeeswaran_K_Resume.pdf"
              onClick={() => trackResumeDownload("resume_page_preview")}
              className="btn-secondary"
            >
              <DownloadSimple className="h-3.5 w-3.5" />
              Download PDF
            </a>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              <ArrowSquareOut className="h-3.5 w-3.5" />
              Open in new tab
            </a>
          </div>
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
            Interactive viewer loads only when requested
          </p>
        </div>
      </div>
    </div>
  );
}
