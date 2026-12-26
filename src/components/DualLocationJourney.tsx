"use client";

import { Compass, MapPin } from "@phosphor-icons/react";

export function DualLocationJourney() {
  return (
    <div className="card-flat p-6 flex flex-col justify-between gap-5 min-h-[150px] relative overflow-hidden">
      {/* Flight arc — monochrome, static */}
      <svg
        className="pointer-events-none absolute right-3 top-3 h-20 w-40 opacity-40"
        viewBox="0 0 160 80"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M 20 65 Q 80 10 140 65"
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray="3 4"
          className="text-foreground"
        />
        <circle cx="20" cy="65" r="3" className="fill-foreground" />
        <circle
          cx="140"
          cy="65"
          r="3"
          className="fill-[var(--pastel-green-fg)]"
        />
        <circle
          cx="140"
          cy="65"
          r="7"
          strokeWidth="1"
          className="stroke-[var(--pastel-green-fg)] fill-none opacity-50"
        />
      </svg>

      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-secondary/60">
            <Compass className="h-5 w-5 text-foreground" />
          </div>
          <div>
            <p className="section-label">Geographic footprint</p>
            <p className="font-display text-2xl leading-tight mt-0.5 text-foreground">
              Tamil Nadu &amp; Edinburgh
            </p>
          </div>
        </div>

        <span className="chip-mono self-start hidden sm:inline-flex">
          ~8,300 km arc
        </span>
      </div>

      <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border text-xs font-mono">
        <div className="flex items-start gap-2">
          <MapPin className="h-3.5 w-3.5 text-foreground shrink-0 mt-0.5" />
          <div className="leading-tight">
            <span className="text-foreground font-semibold">
              Tiruvannamalai, IN
            </span>
            <p className="text-[10px] text-muted-foreground mt-1 tabular-nums">
              12.22°N, 79.07°E · IST
            </p>
          </div>
        </div>

        <div className="flex items-start gap-2">
          <MapPin className="h-3.5 w-3.5 text-[var(--pastel-green-fg)] shrink-0 mt-0.5" />
          <div className="leading-tight">
            <span className="text-foreground font-semibold">
              Edinburgh, UK
            </span>
            <p className="text-[10px] text-muted-foreground mt-1 tabular-nums">
              55.95°N, 3.19°W · GMT/BST
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DualLocationJourney;
