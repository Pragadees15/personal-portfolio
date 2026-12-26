"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { Code, Graph, SquaresFour } from "@phosphor-icons/react";
import { skillsGrouped } from "@/data/resume";
import { SectionHeading } from "@/components/SectionHeading";
import { SimpleIcon } from "@/components/SimpleIcon";
import { simpleIcon } from "@/lib/simpleIcons";
import { cn } from "@/lib/utils";

const SkillMap = dynamic(() => import("@/components/SkillMap"), {
  ssr: false,
  loading: () => (
    <div className="h-[460px] w-full rounded-xl border border-border bg-secondary/30 animate-pulse" />
  ),
});

function getSkillIconUrl(skill: string): string {
  const k = skill.toLowerCase();

  if (k === "python") return simpleIcon("python");
  if (k === "typescript") return simpleIcon("typescript");
  if (k === "javascript") return simpleIcon("javascript");
  if (k === "sql") return simpleIcon("postgresql");
  if (k === "java") return simpleIcon("openjdk");
  if (k === "dart") return simpleIcon("dart");
  if (k.includes("html")) return simpleIcon("html5");
  if (k.includes("css")) return simpleIcon("css");
  if (k.includes("tensorflow")) return simpleIcon("tensorflow");
  if (k.includes("pytorch")) return simpleIcon("pytorch");
  if (k.includes("keras")) return simpleIcon("keras");
  if (k.includes("scikit") || k.includes("sklearn")) return simpleIcon("scikitlearn");
  if (k.includes("opencv")) return simpleIcon("opencv");
  if (k.includes("rapids") || k.includes("cudf") || k.includes("cuml")) return simpleIcon("nvidia");
  if (k.includes("hugging face") || k.includes("huggingface")) return simpleIcon("huggingface");
  if (k.includes("pandas")) return simpleIcon("pandas");
  if (k.includes("numpy")) return simpleIcon("numpy");
  if (k.includes("spss")) return simpleIcon("ibm");
  if (k.includes("jupyter")) return simpleIcon("jupyter");
  if (k.includes("react")) return simpleIcon("react");
  if (k.includes("next")) return simpleIcon("nextdotjs");
  if (k.includes("tailwind")) return simpleIcon("tailwindcss");
  if (k.includes("rest")) return simpleIcon("openapiinitiative");
  if (k.includes("flask")) return simpleIcon("flask");
  if (k.includes("node")) return simpleIcon("nodedotjs");
  if (k.includes("aws")) return simpleIcon("amazonaws");
  if (k.includes("oracle")) return simpleIcon("oracle");
  if (k.includes("vercel")) return simpleIcon("vercel");
  if (k.includes("github") || k === "git") return simpleIcon("github");
  if (k.includes("ci/cd")) return simpleIcon("githubactions");
  if (k.includes("serverless")) return simpleIcon("serverless");
  if (k.includes("docker")) return simpleIcon("docker");
  if (k.includes("streamlit")) return simpleIcon("streamlit");
  if (k.includes("vs code") || k.includes("vscode")) return simpleIcon("visualstudiocode");
  if (k.includes("matplotlib")) return simpleIcon("python");
  if (
    k.includes("seaborn") ||
    k.includes("nltk") ||
    k.includes("beautiful") ||
    k.includes("pygame") ||
    k.includes("pytesseract")
  ) {
    return simpleIcon("python");
  }
  if (k.includes("hypothesis") || k.includes("stats")) return simpleIcon("wolfram");
  return simpleIcon("codecrafters");
}

function SkillIcon({ skill, size = 14 }: { skill: string; size?: number }) {
  return (
    <SimpleIcon
      src={getSkillIconUrl(skill)}
      fallback={Code}
      className="text-muted-foreground transition-colors duration-150 group-hover:text-foreground"
      style={{ width: size, height: size }}
    />
  );
}

function SkillPill({ skill }: { skill: string }) {
  return (
    <span className="group inline-flex shrink-0 items-center gap-2 rounded-full border border-border bg-card px-4 py-2 transition-colors duration-150 hover:border-foreground/40">
      <SkillIcon skill={skill} size={14} />
      <span className="font-mono text-xs uppercase tracking-[0.08em] text-foreground/80 transition-colors duration-150 group-hover:text-foreground">
        {skill}
      </span>
    </span>
  );
}

function Marquee({
  items,
  direction = "left",
  durationSec = 36,
}: {
  items: string[];
  direction?: "left" | "right";
  durationSec?: number;
}) {
  return (
    <div className="pause-on-hover relative max-w-full overflow-hidden mask-fade-x">
      <div
        className={cn(
          "flex w-max min-w-full shrink-0 flex-nowrap will-change-transform",
          direction === "left" ? "animate-scroll-left" : "animate-scroll-right",
        )}
        style={{ animationDuration: `${durationSec}s` }}
      >
        <div className="flex gap-2.5 pr-2.5">
          {items.map((skill, idx) => (
            <SkillPill key={`${skill}-${idx}-1`} skill={skill} />
          ))}
        </div>
        <div className="flex gap-2.5 pr-2.5" aria-hidden="true">
          {items.map((skill, idx) => (
            <SkillPill key={`${skill}-${idx}-2`} skill={skill} />
          ))}
        </div>
      </div>
    </div>
  );
}

export function Skills() {
  const groups: { title: string; index: string }[] = [
    { title: "Languages", index: "L" },
    { title: "AI / ML", index: "A" },
    { title: "Data Science", index: "D" },
    { title: "Web", index: "W" },
    { title: "Cloud / DevOps", index: "C" },
    { title: "Tools", index: "T" },
  ];

  const row1 = [
    ...skillsGrouped.languages,
    ...skillsGrouped.aiMl,
    ...skillsGrouped.dataScience,
  ];
  const row2 = [
    ...skillsGrouped.web,
    ...skillsGrouped.cloudDevops,
    ...skillsGrouped.tools,
  ];

  const [viewMode, setViewMode] = useState<"marquee" | "graph">("marquee");

  return (
    <section id="skills" className="site-container scroll-mt-24 overflow-hidden">
      <SectionHeading number="03" subtitle="Stack — Tools of the trade">
        The <em className="italic">technical</em>
        {" arsenal."}
      </SectionHeading>

      <div
        data-reveal
        className="mb-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-x-6 gap-y-4 text-sm"
      >
        {groups.map((g) => (
          <div key={g.title} className="flex items-center gap-3">
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground tabular-nums">
              {g.index}
            </span>
            <span className="font-display italic">{g.title}</span>
          </div>
        ))}
      </div>

      {/* View mode toggle */}
      <div
        data-reveal
        className="flex flex-wrap items-center justify-between gap-3 mb-8"
      >
        <span className="section-label">Presentation</span>
        <div className="inline-flex max-w-full rounded-lg border border-border p-1 bg-secondary/50">
          <button
            type="button"
            onClick={() => setViewMode("marquee")}
            aria-pressed={viewMode === "marquee"}
            className={cn(
              "flex items-center gap-1.5 whitespace-nowrap px-3 py-1.5 text-[11px] font-mono uppercase tracking-[0.08em] rounded-md transition-colors duration-150",
              viewMode === "marquee"
                ? "bg-foreground text-background font-semibold"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            <SquaresFour className="h-3.5 w-3.5 shrink-0" />
            <span>Tape Grid</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode("graph")}
            aria-pressed={viewMode === "graph"}
            className={cn(
              "flex items-center gap-1.5 whitespace-nowrap px-3 py-1.5 text-[11px] font-mono uppercase tracking-[0.08em] rounded-md transition-colors duration-150",
              viewMode === "graph"
                ? "bg-foreground text-background font-semibold"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            <Graph className="h-3.5 w-3.5 shrink-0" />
            <span>Interactive Graph</span>
          </button>
        </div>
      </div>

      <div className="rule-h" />

      {viewMode === "marquee" ? (
        <div className="my-10 flex flex-col gap-4">
          <Marquee items={row1} direction="left" durationSec={46} />
          <Marquee items={row2} direction="right" durationSec={54} />
        </div>
      ) : (
        <div className="my-8">
          <SkillMap />
        </div>
      )}

      <div className="rule-h" />
    </section>
  );
}
