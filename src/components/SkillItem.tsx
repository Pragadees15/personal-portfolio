"use client";

import { SimpleIcon } from "@/components/SimpleIcon";
import { getSkillIconUrl } from "@/lib/skillIcons";

export function SkillItem({
  skill,
  clickable = true,
}: {
  skill: string;
  clickable?: boolean;
}) {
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

  if (!clickable) {
    return (
      <span className="inline-flex items-center gap-2 py-1 text-left font-mono text-xs uppercase tracking-[0.08em] text-foreground/65">
        <SimpleIcon
          src={getSkillIconUrl(skill)}
          fallback="code"
          className="text-muted-foreground/80"
          style={{ width: 14, height: 14 }}
        />
        <span>{skill}</span>
      </span>
    );
  }

  return (
    <button
      type="button"
      onClick={filterProjects}
      title={`Show projects using ${skill}`}
      className="group inline-flex items-center gap-2 py-1 text-left font-mono text-xs uppercase tracking-[0.08em] text-foreground/80 transition-colors duration-150 hover:text-foreground focus-visible:outline-offset-4"
    >
      <SimpleIcon
        src={getSkillIconUrl(skill)}
        fallback="code"
        className="text-muted-foreground transition-colors duration-150 group-hover:text-foreground"
        style={{ width: 14, height: 14 }}
      />
      <span className="border-b border-transparent pb-0.5 transition-colors duration-150 group-hover:border-foreground">
        {skill}
      </span>
    </button>
  );
}
