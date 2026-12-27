"use client";

import Image from "next/image";
import { useState } from "react";
import {
  Briefcase,
  CalendarBlank,
  MapPin,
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

const MONTHS = [
  "jan",
  "feb",
  "mar",
  "apr",
  "may",
  "jun",
  "jul",
  "aug",
  "sep",
  "oct",
  "nov",
  "dec",
] as const;

const MONTH_LABELS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
] as const;

const COUNT_WORDS = [
  "zero",
  "one",
  "two",
  "three",
  "four",
  "five",
] as const;

function monthIndex(label?: string): number | null {
  if (!label) return null;
  const match = label
    .trim()
    .toLowerCase()
    .match(/^([a-z]{3})[a-z]*\s+(\d{4})$/);
  if (!match) return null;
  const month = MONTHS.indexOf(match[1] as (typeof MONTHS)[number]);
  if (month < 0) return null;
  return Number(match[2]) * 12 + month;
}

function formatMonth(index: number) {
  return `${MONTH_LABELS[index % 12]} ${Math.floor(index / 12)}`;
}

type Track = {
  id: string;
  title: string;
  dates: string;
  active: boolean;
  start: number | null;
  end: number | null;
  left: number;
  width: number;
  programs: number;
};

function buildTimeline(items: typeof experiences) {
  const now = new Date();
  const nowIndex = now.getFullYear() * 12 + now.getMonth();

  const parsed = items.map((item) => {
    const start = monthIndex(item.start);
    const isPresent = !!item.end && /present/i.test(item.end);
    const end = isPresent ? nowIndex : monthIndex(item.end);
    return { item, start, end, isPresent };
  });

  const starts = parsed
    .map((p) => p.start)
    .filter((value): value is number => value !== null);
  const ends = parsed
    .map((p) => p.end)
    .filter((value): value is number => value !== null);
  const minStart = Math.min(...starts);
  const maxEnd = Math.max(...ends, nowIndex);

  const axisStart = Math.floor(minStart / 12) * 12;
  const axisEnd = (Math.floor(maxEnd / 12) + 1) * 12;
  const span = axisEnd - axisStart;

  const ticks: { year: number; pct: number }[] = [];
  for (
    let year = Math.floor(axisStart / 12);
    year < Math.floor(axisEnd / 12);
    year++
  ) {
    ticks.push({ year, pct: ((year * 12 - axisStart) / span) * 100 });
  }

  const tracks: Track[] = parsed.map(({ item, start, end, isPresent }, i) => {
    const dated = start !== null && end !== null;
    return {
      id: `experience-${String(i + 1).padStart(2, "0")}`,
      title: item.title,
      dates: [item.start, item.end].filter(Boolean).join(" — "),
      active: isPresent,
      start,
      end,
      left: dated ? ((start - axisStart) / span) * 100 : 0,
      width: dated ? ((end + 1 - start) / span) * 100 : 0,
      programs: item.bullets.length,
    };
  });

  let peak = { count: 0, start: 0, end: 0 };
  for (let month = axisStart; month < axisEnd; month++) {
    const count = tracks.filter(
      (track) =>
        track.start !== null &&
        track.end !== null &&
        month >= track.start &&
        month <= track.end,
    ).length;
    if (count > peak.count) {
      peak = { count, start: month, end: month };
    } else if (count === peak.count && count > 0 && month === peak.end + 1) {
      peak.end = month;
    }
  }

  return {
    tracks,
    ticks,
    firstYear: Math.floor(axisStart / 12),
    lastYear: Math.floor(axisEnd / 12) - 1,
    peak,
  };
}

function RoleEntry({
  exp,
  index,
}: {
  exp: (typeof experiences)[number];
  index: number;
}) {
  const isPresent = !!exp.end && /present/i.test(exp.end);
  const id = `experience-${String(index + 1).padStart(2, "0")}`;

  return (
    <article
      id={id}
      data-reveal
      style={{ "--index": index % 3 } as React.CSSProperties}
      className="scroll-mt-24 border-b border-border py-10 last:border-b-0 sm:py-12"
    >
      <div className="grid grid-cols-1 gap-x-8 gap-y-5 lg:grid-cols-12">
        <div className="flex items-start gap-4 lg:col-span-3 lg:flex-col lg:gap-3">
          <span
            aria-hidden
            className="font-display text-5xl italic leading-none tabular-nums text-foreground/15 sm:text-6xl"
          >
            {String(index + 1).padStart(2, "0")}
          </span>
          <div className="flex flex-col gap-2 lg:pt-1">
            {(exp.start || exp.end) && (
              <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground tabular-nums">
                <CalendarBlank className="h-3 w-3 shrink-0" />
                {[exp.start, exp.end].filter(Boolean).join(" — ")}
              </span>
            )}
            {exp.location && (
              <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                <MapPin className="h-3 w-3 shrink-0" />
                {exp.location}
              </span>
            )}
            {isPresent && (
              <span className="chip-accent mt-1 w-fit">
                <span className="status-dot" />
                Active
              </span>
            )}
          </div>
        </div>

        <div className="lg:col-span-9">
          <div className="flex items-start gap-5">
            <OrgLogo title={exp.title} org={exp.org} size={56} />
            <div className="min-w-0">
              <p className="font-display text-balance text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.05]">
                <span className="italic">{exp.title}</span>
              </p>
              <p className="mt-2 inline-flex items-start gap-2 text-sm text-muted-foreground">
                <Briefcase className="mt-1 h-3.5 w-3.5 shrink-0" />
                <span>{exp.org}</span>
              </p>
            </div>
          </div>

          {exp.bullets.length > 0 && (
            <ul className="mt-6 grid grid-cols-1 gap-x-10 gap-y-4 lg:grid-cols-2">
              {exp.bullets.map((bullet, i) => (
                <li
                  key={i}
                  className="grid grid-cols-[auto_1fr] gap-3 text-sm leading-relaxed text-foreground/85 sm:text-[15px]"
                >
                  <span className="pt-[3px] font-mono text-[11px] tabular-nums text-muted-foreground">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </article>
  );
}

export function Experience() {
  const { tracks, ticks, firstYear, lastYear, peak } =
    buildTimeline(experiences);
  const peakWord = COUNT_WORDS[peak.count] ?? String(peak.count);

  return (
    <section id="experience" className="site-container scroll-mt-24">
      <SectionHeading number="05" subtitle="Experience — Where I've shipped">
        A <em className="italic">working</em> history.
      </SectionHeading>

      {/* The record at a glance */}
      <div data-reveal className="border-y border-border">
        <div className="flex items-center justify-between gap-4 py-4">
          <span className="section-label">The record at a glance</span>
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground tabular-nums">
            {firstYear} — {lastYear}
          </span>
        </div>

        <div className="border-t border-border">
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,300px)_1fr] lg:gap-x-10">
            <div className="hidden lg:block" />
            <div className="relative h-9">
              {ticks.map((tick, i) => (
                <span
                  key={tick.year}
                  aria-hidden
                  className={cn(
                    "absolute top-1/2 -translate-y-1/2 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground tabular-nums",
                    i > 0 && "-translate-x-1/2",
                  )}
                  style={{ left: `${tick.pct}%` }}
                >
                  {tick.year}
                </span>
              ))}
            </div>
          </div>

          {tracks.map((track, i) => (
            <a
              key={track.id}
              href={`#${track.id}`}
              className="group grid grid-cols-1 border-t border-border py-4 lg:grid-cols-[minmax(0,300px)_1fr] lg:gap-x-10 lg:py-0"
            >
              <div className="flex items-baseline gap-3 lg:py-5">
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="min-w-0">
                  <span className="block font-display text-lg italic leading-tight decoration-1 underline-offset-4 group-hover:underline sm:text-xl">
                    {track.title}
                  </span>
                  <span className="mt-1 block font-mono text-[10px] uppercase tracking-[0.1em] text-muted-foreground">
                    {track.dates || `${track.programs} programs`}
                  </span>
                </span>
              </div>

              <div className="relative mt-3 h-8 lg:mt-0 lg:h-auto lg:min-h-[68px]">
                {ticks.map((tick) => (
                  <span
                    key={tick.year}
                    aria-hidden
                    className="absolute inset-y-0 w-px bg-border"
                    style={{ left: `${tick.pct}%` }}
                  />
                ))}
                {track.width > 0 ? (
                  <span
                    aria-hidden
                    className={cn(
                      "absolute top-1/2 h-1.5 -translate-y-1/2 rounded-full transition-colors duration-200",
                      track.active
                        ? "bg-foreground"
                        : "bg-foreground/20 group-hover:bg-foreground/45",
                    )}
                    style={{
                      left: `${track.left}%`,
                      width: `${track.width}%`,
                    }}
                  >
                    {track.active && (
                      <span className="absolute right-0 top-1/2 h-2.5 w-2.5 -translate-y-1/2 translate-x-1/2 rounded-full bg-[var(--pastel-green-fg)] ring-4 ring-[var(--pastel-green-bg)]" />
                    )}
                  </span>
                ) : (
                  <span
                    aria-hidden
                    className="absolute inset-x-0 top-1/2 flex -translate-y-1/2 items-center gap-3"
                  >
                    <span className="h-px flex-1 border-t border-dashed border-border-strong" />
                    <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                      undated
                    </span>
                  </span>
                )}
              </div>
            </a>
          ))}
        </div>

        {peak.count > 1 && (
          <div className="flex items-start gap-3 border-t border-border py-4">
            <span className="status-dot mt-2 shrink-0" />
            <p className="font-display text-lg italic leading-snug text-foreground/80 sm:text-xl">
              At peak, {peakWord} tracks ran in parallel —{" "}
              {formatMonth(peak.start)} to {formatMonth(peak.end)}.
            </p>
          </div>
        )}
      </div>

      {/* The long version */}
      <div
        data-reveal
        className="mb-2 mt-14 flex items-center justify-between gap-4"
      >
        <span className="section-label">The long version</span>
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground tabular-nums">
          {String(experiences.length).padStart(2, "0")} roles
        </span>
      </div>

      <div className="border-t border-border">
        {experiences.map((exp, i) => (
          <RoleEntry key={`${exp.title}-${i}`} exp={exp} index={i} />
        ))}
      </div>
    </section>
  );
}
