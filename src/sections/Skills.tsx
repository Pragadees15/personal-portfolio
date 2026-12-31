import { projects, skillsGrouped } from "@/data/resume";
import { SectionHeading } from "@/components/SectionHeading";
import { SimpleIcon } from "@/components/SimpleIcon";
import { SkillItem } from "@/components/SkillItem";
import { getSkillIconUrl } from "@/lib/skillIcons";
import { projectMatchesQuery } from "@/lib/projectSearch";
import { cn } from "@/lib/utils";

function SkillIcon({ skill, size = 14 }: { skill: string; size?: number }) {
  return (
    <SimpleIcon
      src={getSkillIconUrl(skill)}
      fallback="code"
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
  const clickableSkills = new Set(
    layers
      .flatMap((layer) => layer.skills)
      .filter((skill) =>
        projects.some((project) => projectMatchesQuery(project, skill)),
      ),
  );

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
          wrangling and model training to interfaces and deployment. Click a
          linked tool to see the work it shipped in.
        </p>

        <dl className="lg:col-span-5 flex flex-wrap items-end gap-x-8 gap-y-4 lg:justify-end">
          {[
            { value: totalSkills, label: "Tools" },
            { value: layers.length, label: "Layers" },
            { value: projects.length, label: "Shipped projects" },
          ].map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse gap-1">
              <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                {stat.label}
              </dt>
              <dd className="font-display text-4xl leading-none tabular-nums">
                {String(stat.value).padStart(2, "0")}
              </dd>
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
              <p className="font-display text-balance text-2xl sm:text-[1.75rem] leading-none">
                <span className="italic">{layer.title}</span>
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
                {layer.description}
              </p>
            </div>

            <div className="lg:col-span-9 lg:border-l lg:border-border lg:pl-8 flex flex-wrap content-start gap-x-6 gap-y-2.5">
              {layer.skills.map((skill) => (
                <SkillItem
                  key={skill}
                  skill={skill}
                  clickable={clickableSkills.has(skill)}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
