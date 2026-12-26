"use client";

import Image from "next/image";
import { useState } from "react";
import {
  GraduationCap,
  MapPin,
  Sparkle,
} from "@phosphor-icons/react";

import { education } from "@/data/resume";
import { SectionHeading } from "@/components/SectionHeading";

type LogoCandidate = { src: string; alt: string };

function getInstitutionLogoCandidates(name: string): LogoCandidate[] {
  const k = name.toLowerCase();
  if (k.includes("heriot-watt") || k.includes("heriot watt")) {
    return [{ src: "/logos/heriot-watt.svg", alt: "Heriot-Watt University" }];
  }
  if (k.includes("srm")) {
    return [{ src: "/logos/SRM.png", alt: "SRMIST" }];
  }
  return [];
}

function InstitutionLogo({ name, size = 56 }: { name: string; size?: number }) {
  const candidates = getInstitutionLogoCandidates(name);
  const [index, setIndex] = useState(0);
  const [exhausted, setExhausted] = useState(candidates.length === 0);

  if (exhausted) {
    return (
      <div
        className="logo-plate flex items-center justify-center rounded-lg"
        style={{ width: size, height: size }}
      >
        <span className="font-mono text-[11px] uppercase tracking-[0.14em]">
          {name.slice(0, 2)}
        </span>
      </div>
    );
  }

  const { src, alt } = candidates[index];
  return (
    <div
      className="logo-plate relative overflow-hidden rounded-lg p-2"
      style={{ width: size, height: size }}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes={`${size}px`}
        className="object-contain"
        unoptimized
        onError={() => {
          if (index + 1 < candidates.length) setIndex(index + 1);
          else setExhausted(true);
        }}
      />
    </div>
  );
}

function getGradeInfo(meta?: string) {
  if (!meta) return null;
  const cgpaMatch = meta.match(/CGPA\s*(\d+(\.\d+)?)\/(\d+(\.\d+)?)/i);
  if (cgpaMatch) {
    return { value: cgpaMatch[1], max: cgpaMatch[3], label: "CGPA" };
  }
  const pctMatch = meta.match(/(\d+(\.\d+)?)%/);
  if (pctMatch) {
    return { value: pctMatch[1], max: "100", label: "Score" };
  }
  return null;
}

function splitMeta(meta?: string) {
  if (!meta) return [];
  return meta
    .split(/[|•]/)
    .map((part) => part.trim())
    .filter(Boolean);
}

function getSealRing(institution: string, year: string) {
  const k = institution.toLowerCase();
  if (k.includes("heriot")) {
    return `HERIOT-WATT · EDINBURGH · CLASS OF ${year} · `;
  }
  if (k.includes("srm")) {
    return `SRMIST · CHENNAI · CLASS OF ${year} · `;
  }
  return `${institution.toUpperCase()} · CLASS OF ${year} · `;
}

function DiplomaSeal({
  year,
  label,
  ring,
  inProgress = false,
}: {
  year: string;
  label: string;
  ring: string;
  inProgress?: boolean;
}) {
  const radius = 41;
  const circumference = 2 * Math.PI * radius;
  const pathId = `diploma-seal-${year}`;

  return (
    <svg
      viewBox="0 0 112 112"
      aria-hidden="true"
      className="ml-auto h-20 w-20 shrink-0 -rotate-6 text-foreground sm:h-28 sm:w-28"
    >
      <defs>
        <path
          id={pathId}
          d={`M 56,56 m -${radius},0 a ${radius},${radius} 0 1,1 ${
            radius * 2
          },0 a ${radius},${radius} 0 1,1 -${radius * 2},0`}
        />
      </defs>
      <circle
        cx="56"
        cy="56"
        r="54"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
      />
      <circle
        cx="56"
        cy="56"
        r="48"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.75"
        strokeDasharray={inProgress ? "2 3" : undefined}
        opacity={inProgress ? 0.6 : 0.35}
      />
      <text
        className="fill-current font-mono text-[7px] uppercase"
        style={{ letterSpacing: "0.14em" }}
      >
        <textPath
          href={`#${pathId}`}
          startOffset="0"
          textLength={circumference}
          lengthAdjust="spacing"
        >
          {ring}
        </textPath>
      </text>
      <text
        x="56"
        y="60"
        textAnchor="middle"
        className="fill-current font-display text-[26px] italic"
      >
        {year}
      </text>
      <text
        x="56"
        y="74"
        textAnchor="middle"
        className="fill-current font-mono text-[6px] uppercase"
        style={{ letterSpacing: "0.18em" }}
      >
        {label}
      </text>
    </svg>
  );
}

function EducationDiploma({
  item,
  index,
}: {
  item: (typeof education)[number];
  index: number;
}) {
  const grade = getGradeInfo(item.meta);
  const isPursuing = /(expected|pursuing|present|started)/i.test(
    item.meta ?? "",
  );
  const metaParts = splitMeta(item.meta).filter(
    (part) => !(grade && /cgpa/i.test(part)),
  );
  const endYear = item.period?.match(/(\d{4})\s*$/)?.[1] ?? "";
  const sealYear = endYear || (isPursuing ? "2027" : "2026");
  const bigValue = grade ? grade.value : sealYear;
  const bigSuffix = grade ? `/ ${grade.max}` : "Expected";
  const bigLabel = grade ? grade.label : "Graduation";

  return (
    <article
      data-reveal
      style={{ "--index": index % 3 } as React.CSSProperties}
      className="relative border border-border p-7 sm:p-9"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-2 border border-border opacity-60"
      />

      <div className="relative flex h-full flex-col gap-8">
        <header className="flex items-baseline justify-between gap-4">
          <div className="flex items-baseline gap-3">
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground tabular-nums">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="section-label">Diploma</span>
          </div>
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground tabular-nums">
            {item.period}
          </span>
        </header>

        <div className="flex items-start gap-5">
          <InstitutionLogo name={item.institution} size={56} />
          <div className="min-w-0">
            <h3 className="font-display text-[clamp(1.75rem,2.4vw,2.25rem)] leading-[1.05]">
              <span className="italic">{item.degree}</span>
            </h3>
            <p className="mt-2 inline-flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <GraduationCap className="h-3.5 w-3.5" />
                {item.institution}
              </span>
              {item.location && (
                <>
                  <span aria-hidden>·</span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5" />
                    {item.location}
                  </span>
                </>
              )}
            </p>
          </div>
        </div>

        {metaParts.length > 0 && (
          <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
            {metaParts.join(" · ")}
          </p>
        )}

        <footer className="mt-auto flex flex-wrap items-end justify-between gap-x-6 gap-y-4 border-t border-border pt-6">
          <div>
            <div className="flex items-baseline gap-2">
              <span className="font-display text-5xl leading-none tabular-nums sm:text-6xl">
                {bigValue}
              </span>
              <div className="flex flex-col">
                <span className="font-mono text-xs tabular-nums text-muted-foreground">
                  {bigSuffix}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                  {bigLabel}
                </span>
              </div>
            </div>
            <div className="mt-3 flex flex-wrap gap-1.5">
              <span className="chip-accent">
                <Sparkle className="h-3 w-3" />
                {isPursuing ? "Currently pursuing" : "Top decile"}
              </span>
            </div>
          </div>

          <DiplomaSeal
            year={sealYear}
            label={isPursuing ? "Expected" : "Graduated"}
            ring={getSealRing(item.institution, sealYear)}
            inProgress={isPursuing}
          />
        </footer>
      </div>
    </article>
  );
}

export function Education() {
  return (
    <section id="education" className="site-container scroll-mt-24">
      <SectionHeading number="04" subtitle="Education — Academic foundation">
        Where I learned to <em className="italic">think</em>.
      </SectionHeading>

      <div
        data-reveal
        className="mb-8 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2"
      >
        <p className="font-display text-xl italic leading-snug text-muted-foreground sm:text-2xl">
          Two degrees, two cities — Chennai to Edinburgh.
        </p>
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground tabular-nums">
          {String(education.length).padStart(2, "0")} degrees · 2022 — 2027
        </span>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {education.map((item, index) => (
          <EducationDiploma key={item.degree} item={item} index={index} />
        ))}
      </div>
    </section>
  );
}
