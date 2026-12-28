import { ArrowUpRight, MapPin } from "@phosphor-icons/react/ssr";

import { portfolioLeadership } from "@/data/portfolio";
import { SectionHeading } from "@/components/SectionHeading";
import { cn } from "@/lib/utils";

type PeopleStat = {
  kind: "builds" | "repos";
  value: string;
  label: string;
  count: number;
};

const PEOPLE_STATS: PeopleStat[] = [
  { kind: "builds", value: "04", label: "featured builds", count: 4 },
  { kind: "repos", value: "28", label: "public repos", count: 28 },
];

function PeopleMarks({ kind, count }: { kind: PeopleStat["kind"]; count: number }) {
  if (kind === "builds") {
    return (
      <div className="grid w-fit grid-cols-2 gap-2">
        {Array.from({ length: count }).map((_, i) => (
          <span
            key={i}
            className="h-4 w-4 rounded-[3px] bg-[var(--pastel-yellow-fg)]"
          />
        ))}
      </div>
    );
  }

  return (
    <div className="grid w-fit grid-cols-7 gap-1">
      {Array.from({ length: count }).map((_, i) => (
        <span
          key={i}
          className="h-2 w-2 rounded-[2px] bg-[var(--pastel-blue-fg)]"
        />
      ))}
    </div>
  );
}

function LeadershipStory({
  activity,
  index,
}: {
  activity: (typeof portfolioLeadership)[number];
  index: number;
}) {
  return (
    <article
      data-reveal
      style={{ "--index": index % 3 } as React.CSSProperties}
      className="border-b border-border py-8 sm:py-10"
    >
      <div className="grid grid-cols-1 gap-x-10 gap-y-5 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="flex items-baseline gap-3">
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground tabular-nums">
              {String(index + 1).padStart(2, "0")}
            </span>
            {activity.timeframe && (
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground tabular-nums">
                {activity.timeframe}
              </span>
            )}
          </div>

          <p className="mt-3 font-display text-balance text-[clamp(1.75rem,2.6vw,2.25rem)] leading-[1.05]">
            <span className="italic">{activity.title}</span>
          </p>

          {activity.role && (
            <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
              {activity.role}
            </p>
          )}
          {activity.org && (
            <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.1em] text-muted-foreground">
              {activity.org}
            </p>
          )}
          {activity.location && (
            <p className="mt-3 inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
              <MapPin className="h-3 w-3" />
              {activity.location}
            </p>
          )}
        </div>

        <div className="lg:col-span-7">
          <p className="text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
            {activity.description}
          </p>

          {activity.bullets && activity.bullets.length > 0 && (
            <ul className="mt-5 grid grid-cols-1 gap-x-10 gap-y-3 lg:grid-cols-2">
              {activity.bullets.map((bullet, i) => (
                <li
                  key={i}
                  className="grid grid-cols-[auto_1fr] gap-3 text-sm leading-relaxed text-foreground/85"
                >
                  <span className="pt-[3px] font-mono text-[11px] tabular-nums text-muted-foreground">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          )}

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <ul className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
              {activity.tags?.map((tag, i) => (
                <li key={tag} className="inline-flex items-center gap-2">
                  {tag}
                  {activity.tags && i < activity.tags.length - 1 && (
                    <span aria-hidden className="text-foreground/25">
                      ·
                    </span>
                  )}
                </li>
              ))}
            </ul>
            {activity.link && (
              <a
                href={activity.link}
                target={activity.link.startsWith("http") ? "_blank" : undefined}
                rel={
                  activity.link.startsWith("http") ? "noopener noreferrer" : undefined
                }
                className="link-underline inline-flex min-h-6 shrink-0 items-center gap-1.5 whitespace-nowrap py-1 font-mono text-[11px] uppercase tracking-[0.1em] text-foreground"
              >
                See proof
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

export function Leadership() {
  return (
    <section id="leadership" className="site-container scroll-mt-24">
      <SectionHeading number="09" subtitle="Leadership — Impact & community">
        Building <em className="italic">with</em>
        {" people, not just for them."}
      </SectionHeading>

      {/* The people */}
      <div data-reveal className="border-y border-border">
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 py-4">
          <span className="section-label">The people</span>
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground tabular-nums">
            Impact at a glance
          </span>
        </div>

        <div className="grid grid-cols-1 gap-px border-t border-border bg-border sm:grid-cols-2">
          {PEOPLE_STATS.map((stat) => (
            <div
              key={stat.kind}
              className={cn(
                "flex flex-col gap-4 bg-background py-6",
                "sm:px-6 sm:first:pl-0 sm:last:pr-0",
              )}
            >
              <div className="flex h-16 items-end">
                <PeopleMarks kind={stat.kind} count={stat.count} />
              </div>
              <div>
                <div className="font-display text-4xl leading-none tabular-nums sm:text-5xl">
                  {stat.value}
                </div>
                <div className="mt-2 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                  {stat.label}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* The stories */}
      <div
        data-reveal
        className="mb-2 mt-14 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2"
      >
        <span className="section-label">The stories</span>
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground tabular-nums">
          {String(portfolioLeadership.length).padStart(2, "0")} roles
        </span>
      </div>

      <div className="border-t border-border">
        {portfolioLeadership.map((activity, index) => (
          <LeadershipStory
            key={activity.title}
            activity={activity}
            index={index}
          />
        ))}
      </div>
    </section>
  );
}
