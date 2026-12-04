"use client";

import { useState } from "react";
import { Compass, MapPin } from "lucide-react";

export function DualLocationJourney() {
  const [activeHover, setActiveHover] = useState<"tn" | "edi" | null>(null);

  return (
    <div className="col-span-2 card-flat hover-lift p-6 flex flex-col justify-between gap-4 min-h-[140px] relative overflow-hidden group">
      {/* Background flight arc SVG */}
      <svg
        className="pointer-events-none absolute right-2 top-2 h-24 w-48 opacity-25 dark:opacity-20 transition-opacity group-hover:opacity-40"
        viewBox="0 0 160 80"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M 20 65 Q 80 10 140 65"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeDasharray="4 3"
          className="text-foreground"
        />
        {/* Animated pulse dot travelling along the arc */}
        <circle r="3" fill="#ccff00">
          <animateMotion
            path="M 20 65 Q 80 10 140 65"
            dur="4s"
            repeatCount="indefinite"
          />
        </circle>
        {/* Origin (TN) */}
        <circle cx="20" cy="65" r="3.5" className="fill-foreground" />
        <circle cx="20" cy="65" r="7" className="stroke-foreground/40 fill-none" />
        {/* Destination (EDI) */}
        <circle cx="140" cy="65" r="3.5" fill="#ccff00" />
        <circle cx="140" cy="65" r="7" stroke="#ccff00" strokeWidth="1" className="fill-none animate-ping opacity-60" />
      </svg>

      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="relative inline-flex h-11 w-11 items-center justify-center rounded-full border border-foreground/15 bg-secondary/50">
            <Compass className="h-5 w-5 text-foreground" />
          </div>
          <div>
            <p className="section-label">Geographic Footprint</p>
            <p className="font-display italic text-2xl leading-tight mt-0.5 text-foreground">
              Tamil Nadu &amp; Edinburgh
            </p>
          </div>
        </div>

        <span className="font-mono text-[10px] text-muted-foreground uppercase tracking-[0.14em] border border-foreground/10 px-2 py-0.5 rounded bg-background/60 backdrop-blur-sm self-start">
          ~8,300 km arc
        </span>
      </div>

      <div className="grid grid-cols-2 gap-3 pt-2 border-t border-foreground/10 text-xs font-mono">
        <div
          onMouseEnter={() => setActiveHover("tn")}
          onMouseLeave={() => setActiveHover(null)}
          className={`flex items-start gap-2 p-2 rounded transition-colors ${
            activeHover === "tn" ? "bg-secondary" : "hover:bg-secondary/40"
          }`}
        >
          <MapPin className="h-3.5 w-3.5 text-foreground shrink-0 mt-0.5" />
          <div className="leading-tight">
            <span className="text-foreground font-semibold">Tiruvannamalai, IN</span>
            <p className="text-[10px] text-muted-foreground mt-0.5 tabular-nums">
              12.22°N, 79.07°E · IST (UTC+5:30)
            </p>
          </div>
        </div>

        <div
          onMouseEnter={() => setActiveHover("edi")}
          onMouseLeave={() => setActiveHover(null)}
          className={`flex items-start gap-2 p-2 rounded transition-colors ${
            activeHover === "edi" ? "bg-secondary" : "hover:bg-secondary/40"
          }`}
        >
          <MapPin className="h-3.5 w-3.5 text-[var(--accent-lime)] shrink-0 mt-0.5" />
          <div className="leading-tight">
            <span className="text-foreground font-semibold">Edinburgh, UK</span>
            <p className="text-[10px] text-muted-foreground mt-0.5 tabular-nums">
              55.95°N, 3.19°W · GMT/BST (UTC+0 / UTC+1)
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DualLocationJourney;
