"use client";

import dynamic from "next/dynamic";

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
  return <ResumeClient />;
}
