"use client";

import { Code } from "@phosphor-icons/react";
import { projects, skillsGrouped } from "@/data/resume";
import { SectionHeading } from "@/components/SectionHeading";
import { SimpleIcon } from "@/components/SimpleIcon";
import { simpleIcon } from "@/lib/simpleIcons";
import { cn } from "@/lib/utils";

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

function SkillItem({ skill }: { skill: string }) {
  const filterProjects = () => {
    window.dispatchEvent(
      new CustomEvent<string>("projects:set-query", { detail: skill }),
    );
    const el = document.getElementById("projects");
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({
      behavior: reduce ? "auto" : "smooth",
      block: "start",
    });
  };

  return (
    <button
      type="button"
      onClick={filterProjects}
      title={`Show projects using ${skill}`}
      className="group inline-flex items-center gap-2 py-1 text-left font-mono text-xs uppercase tracking-[0.08em] text-foreground/80 transition-colors duration-150 hover:text-foreground focus-visible:outline-offset-4"
    >
      <SkillIcon skill={skill} size={14} />
      <span className="border-b border-transparent pb-0.5 transition-colors duration-150 group-hover:border-foreground">
        {skill}
      </span>
    </button>
  );
}

const LAYERS = [
  {
    key: "languages",
    index: "01",
    title: "Languages",
    description: "The syntax I think in.",
  },
  {
    key: "aiMl",
    index: "02",
    title: "AI / ML",
    description: "Models, training, and inference.",
  },
  {
    key: "dataScience",
    index: "03",
    title: "Data Science",
    description: "Analysis, statistics, and the numbers behind the models.",
  },
  {
    key: "web",
    index: "04",
    title: "Web",
    description: "Interfaces, APIs, and the product layer.",
  },
  {
    key: "cloudDevops",
    index: "05",
    title: "Cloud / DevOps",
    description: "Shipping, running, and keeping it online.",
  },
  {
    key: "tools",
    index: "06",
    title: "Tools",
    description: "The daily workflow — notebooks, editors, and utilities.",
  },
] as const;

export function Skills() {
  const layers = LAYERS.map((layer) => ({
    ...layer,
    skills: skillsGrouped[layer.key],
  }));
  const totalSkills = layers.reduce((sum, layer) => sum + layer.skills.length, 0);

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

  return (
    <section id="skills" className="site-container scroll-mt-24 overflow-hidden">
      <SectionHeading number="03" subtitle="Stack — Tools of the trade">
        The <em className="italic">technical</em>
        {" arsenal."}
      </SectionHeading>

      <div
        data-reveal
        className="grid grid-cols-1 lg:grid-cols-12 gap-x-8 gap-y-8 items-end"
      >
        <p className="lg:col-span-7 text-base sm:text-lg text-muted-foreground leading-relaxed max-w-2xl">
          {totalSkills} tools across {layers.length} layers — from data
          wrangling and model training to interfaces and deployment. Click any
          tool to see the work it shipped in.
        </p>

        <dl className="lg:col-span-5 flex flex-wrap items-end gap-x-8 gap-y-4 lg:justify-end">
          {[
            { value: totalSkills, label: "Tools" },
            { value: layers.length, label: "Layers" },
            { value: projects.length, label: "Shipped projects" },
          ].map((stat) => (
            <div key={stat.label} className="flex flex-col gap-1">
              <dt className="sr-only">{stat.label}</dt>
              <dd className="font-display text-4xl leading-none tabular-nums">
                {String(stat.value).padStart(2, "0")}
              </dd>
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                {stat.label}
              </span>
            </div>
          ))}
        </dl>
      </div>

      {/* Kinetic ticker — decorative, the ledger below carries the content */}
      <div
        aria-hidden="true"
        className="my-10 sm:my-12 flex flex-col gap-3"
      >
        <Marquee items={row1} direction="left" durationSec={46} />
        <Marquee items={row2} direction="right" durationSec={54} />
      </div>

      {/* Stack ledger */}
      <div className="border-t border-border">
        {layers.map((layer, i) => (
          <div
            key={layer.key}
            data-reveal
            style={{ "--index": i % 3 } as React.CSSProperties}
            className="group grid grid-cols-1 lg:grid-cols-12 gap-x-8 gap-y-4 border-b border-border py-7 sm:py-8"
          >
            <div className="lg:col-span-3 flex flex-col gap-2">
              <div className="flex items-baseline justify-between gap-3 lg:justify-start">
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground tabular-nums">
                  {layer.index}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground tabular-nums lg:ml-auto">
                  {String(layer.skills.length).padStart(2, "0")} tools
                </span>
              </div>
              <h3 className="font-display text-2xl sm:text-[1.75rem] leading-none">
                <span className="italic">{layer.title}</span>
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
                {layer.description}
              </p>
            </div>

            <div className="lg:col-span-9 lg:border-l lg:border-border lg:pl-8 flex flex-wrap content-start gap-x-6 gap-y-2.5">
              {layer.skills.map((skill) => (
                <SkillItem key={skill} skill={skill} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
