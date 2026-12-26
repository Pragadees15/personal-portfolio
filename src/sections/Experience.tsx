"use client";

import Image from "next/image";
import { useId, useState } from "react";
import {
  Briefcase,
  CalendarBlank,
  MapPin,
  Minus,
  Plus,
} from "@phosphor-icons/react";

import { experiences } from "@/data/resume";
import { SectionHeading } from "@/components/SectionHeading";
import { SimpleIcon } from "@/components/SimpleIcon";
import { simpleIcon } from "@/lib/simpleIcons";
import { cn } from "@/lib/utils";

type LogoCandidate = {
  src: string;
  alt: string;
  kind: "mask" | "plate";
};

function getOrgLogoCandidates(title: string, org: string): LogoCandidate[] {
  const titleLower = title.toLowerCase();
  const orgLower = org.toLowerCase();

  if (
    titleLower.includes("internship") ||
    titleLower.includes("virtual program") ||
    titleLower.includes("internships") ||
    titleLower.includes("virtual programs")
  ) {
    return [{ src: simpleIcon("amazonaws"), alt: "AWS", kind: "mask" }];
  }
  if (
    titleLower.includes("ai/ml student researcher") ||
    (titleLower.includes("ai/ml") && titleLower.includes("researcher"))
  ) {
    return [{ src: "/logos/SRM.png", alt: "SRMIST", kind: "plate" }];
  }
  if (titleLower.includes("embedded firmware engineer")) {
    return [{ src: "/logos/Protechme.png", alt: "Protechme", kind: "plate" }];
  }
  if (orgLower.includes("srm")) {
    return [{ src: "/logos/SRM.png", alt: "SRMIST", kind: "plate" }];
  }
  if (orgLower.includes("protechme")) {
    return [{ src: "/logos/Protechme.png", alt: "Protechme", kind: "plate" }];
  }
  if (
    orgLower.includes("independent") ||
    orgLower.includes("open source") ||
    orgLower.includes("open-source")
  ) {
    return [{ src: simpleIcon("github"), alt: "GitHub", kind: "mask" }];
  }
  if (orgLower.includes("aicte")) {
    return [
      {
        src: "https://logo.clearbit.com/aicte-india.org",
        alt: "AICTE",
        kind: "plate",
      },
    ];
  }
  if (orgLower.includes("android")) {
    return [
      {
        src: "https://logo.clearbit.com/android.com",
        alt: "Android",
        kind: "plate",
      },
    ];
  }
  if (orgLower.includes("altair")) {
    return [
      {
        src: "https://logo.clearbit.com/altair.com",
        alt: "Altair",
        kind: "plate",
      },
    ];
  }
  return [];
}

function OrgLogo({
  title,
  org,
  size = 56,
}: {
  title: string;
  org: string;
  size?: number;
}) {
  const candidates = getOrgLogoCandidates(title, org);
  const [index, setIndex] = useState(0);
  const [exhausted, setExhausted] = useState(candidates.length === 0);
  const boxStyle = { width: size, height: size };

  if (exhausted) {
    return (
      <div
        className="flex shrink-0 items-center justify-center rounded-lg border border-border bg-card"
        style={boxStyle}
      >
        <Briefcase className="h-5 w-5 text-muted-foreground" />
      </div>
    );
  }

  const candidate = candidates[index];
  if (candidate.kind === "mask") {
    return (
      <div
        className="flex shrink-0 items-center justify-center rounded-lg border border-border bg-card"
        style={boxStyle}
      >
        <SimpleIcon
          src={candidate.src}
          label={candidate.alt}
          fallback={Briefcase}
          className="text-foreground"
          style={{ width: size * 0.5, height: size * 0.5 }}
          onError={() => {
            if (index + 1 < candidates.length) setIndex(index + 1);
            else setExhausted(true);
          }}
        />
      </div>
    );
  }

  return (
    <div
      className="logo-plate relative flex shrink-0 items-center justify-center overflow-hidden rounded-lg p-2"
      style={boxStyle}
    >
      <Image
        src={candidate.src}
        alt={candidate.alt}
        width={size}
        height={size}
        className="h-full w-full object-contain"
        onError={() => {
          if (index + 1 < candidates.length) setIndex(index + 1);
          else setExhausted(true);
        }}
        unoptimized
      />
    </div>
  );
}

function HighlightList({ bullets }: { bullets: readonly string[] }) {
  return (
    <ul className="mt-5 space-y-3 max-w-2xl">
      {bullets.map((b, idx) => (
        <li
          key={idx}
          className="grid grid-cols-[auto_1fr] gap-3 text-sm sm:text-[15px] leading-relaxed text-foreground/85"
        >
          <span className="font-mono text-muted-foreground tabular-nums pt-[3px] text-[11px]">
            {String(idx + 1).padStart(2, "0")}
          </span>
          <span>{b}</span>
        </li>
      ))}
    </ul>
  );
}

/** Older roles keep their highlights behind a minimal + / − toggle. */
function RoleHighlights({ bullets }: { bullets: readonly string[] }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  return (
    <div className="mt-4">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls={panelId}
        className="inline-flex items-center gap-2 border-b border-border pb-1 font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground transition-colors duration-150 hover:border-foreground hover:text-foreground active:scale-[0.98]"
      >
        {open ? (
          <Minus aria-hidden className="h-3.5 w-3.5" />
        ) : (
          <Plus aria-hidden className="h-3.5 w-3.5" />
        )}
        {open ? "Hide highlights" : `Show ${bullets.length} highlights`}
      </button>
      {open && (
        <div id={panelId}>
          <HighlightList bullets={bullets} />
        </div>
      )}
    </div>
  );
}

export function Experience() {
  const orderedExperiences = experiences;

  return (
    <section id="experience" className="site-container scroll-mt-24">
      <SectionHeading number="05" subtitle="Experience — Where I've shipped">
        From <em className="italic">firmware</em> to{" "}
        <em className="italic">applied AI</em>.
      </SectionHeading>

      <div className="border-t border-border">
        {orderedExperiences.map((exp, i) => {
          const isPresent = exp.end?.toLowerCase().includes("present");
          return (
            <article
              key={`${exp.title}-${i}`}
              data-reveal
              style={{ "--index": i % 3 } as React.CSSProperties}
              className={cn(
                "grid grid-cols-1 lg:grid-cols-12 gap-x-8 gap-y-5 py-9 sm:py-12",
                i !== orderedExperiences.length - 1 && "border-b border-border",
              )}
            >
              {/* Index + meta */}
              <div className="lg:col-span-3 flex flex-col gap-2.5">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground tabular-nums">
                    0{i + 1}
                  </span>
                  {isPresent && (
                    <span className="chip-accent">
                      <span className="status-dot" />
                      Active
                    </span>
                  )}
                </div>
                {(exp.start || exp.end) && (
                  <div className="flex items-center gap-2 text-sm font-mono text-muted-foreground tabular-nums">
                    <CalendarBlank className="h-3.5 w-3.5" />
                    {[exp.start, exp.end].filter(Boolean).join(" — ")}
                  </div>
                )}
                {exp.location && (
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <MapPin className="h-3.5 w-3.5" />
                    {exp.location}
                  </div>
                )}
              </div>

              {/* Title + body */}
              <div className="lg:col-span-9 flex gap-5 sm:gap-6">
                <OrgLogo title={exp.title} org={exp.org} size={60} />
                <div className="flex-1 min-w-0">
                  <h3 className="font-display text-2xl sm:text-[2rem] leading-tight">
                    <span className="italic">{exp.title}</span>
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground inline-flex items-center gap-2">
                    <Briefcase className="h-3.5 w-3.5" />
                    {exp.org}
                  </p>

                  {exp.bullets &&
                    exp.bullets.length > 0 &&
                    (i === 0 ? (
                      <HighlightList bullets={exp.bullets} />
                    ) : (
                      <RoleHighlights bullets={exp.bullets} />
                    ))}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
