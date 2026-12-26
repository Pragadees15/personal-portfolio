"use client";

import Image from "next/image";
import {
  ArrowSquareOut,
  ArrowUpRight,
  Cpu,
  GithubLogo,
  MagnifyingGlass,
  Stack,
  X,
} from "@phosphor-icons/react";
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type MouseEvent as ReactMouseEvent,
} from "react";

import { cn } from "@/lib/utils";
import { trackProjectLinkClick } from "@/lib/analytics";

type AnyProject = {
  title?: string;
  repoName?: string;
  image?: string;
  repo?: string;
  demo?: string;
  homepage?: string;
  stack?: string[];
  bullets?: string[];
};

type ProjectsClientProps = {
  projects: AnyProject[];
  columns?: 3 | 4;
  eagerAboveFold?: boolean;
};

function ProjectImage({
  src,
  alt,
  loading = "lazy",
}: {
  src?: string;
  alt: string;
  loading?: "lazy" | "eager";
}) {
  const [errored, setErrored] = useState(false);
  const [loaded, setLoaded] = useState(false);

  if (!src || errored) {
    return (
      <div className="grid h-full w-full place-items-center bg-secondary">
        <Stack className="h-9 w-9 text-muted-foreground/35" />
      </div>
    );
  }

  const isGithubOg =
    src.includes("opengraph.githubassets.com") ||
    src.startsWith("/api/github-og");

  return (
    <div className="relative h-full w-full bg-secondary">
      {!loaded && (
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute inset-0 animate-image-shimmer bg-gradient-to-r from-transparent via-foreground/5 to-transparent" />
        </div>
      )}
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
        className={cn(
          "object-contain transition-opacity duration-300",
          loaded ? "opacity-100" : "opacity-0",
          isGithubOg && "dark:brightness-[0.94] dark:contrast-[1.03]",
        )}
        onLoad={() => setLoaded(true)}
        onError={() => setErrored(true)}
        unoptimized={isGithubOg}
        loading={loading}
      />
    </div>
  );
}

function getRemoteProjectImage(project: AnyProject): string | undefined {
  if (
    project.image &&
    typeof project.image === "string" &&
    project.image.trim()
  ) {
    return project.image;
  }
  const candidateUrl = (project.repo || project.homepage || project.demo) as
    | string
    | undefined;
  if (candidateUrl && candidateUrl.includes("github.com")) {
    try {
      const url = new URL(candidateUrl);
      const parts = url.pathname.split("/").filter(Boolean);
      if (parts.length >= 2)
        return `/api/github-og?owner=${parts[0]}&repo=${parts[1]}`;
    } catch {}
  }
  if (project.repoName) {
    return `/api/github-og?owner=Pragadees15&repo=${project.repoName}`;
  }
  return undefined;
}

const ARCH_PIPELINES: Record<string, string[]> = {
  "Acadion Mobile": [
    "SRM Portal API",
    "Token Security Vault",
    "Offline State Engine",
    "React Native UX",
  ],
  EduSmartBot: [
    "PDF / Web Stream",
    "PyTesseract OCR",
    "Ollama LLM",
    "Adaptive Quiz Engine",
  ],
  "Seat Finder": [
    "SRMIST Exam Portal",
    "Parallel Fan-Out",
    "Venue Parser",
    "PNG / PDF Export",
  ],
  "Self-Driving Car": [
    "9 Ray-Cast Sensors",
    "State Vector",
    "PyTorch DQN",
    "60+ FPS Control",
  ],
  "GPU-Accelerated Fake News Detection System": [
    "Raw Text Stream",
    "NVIDIA cuDF Tokenizer",
    "cuML Classifier",
    "GPU Inference",
  ],
};

export default function ProjectsClient({
  projects,
  columns = 4,
  eagerAboveFold = false,
}: ProjectsClientProps) {
  const [query, setQuery] = useState("");
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [sortAsc, setSortAsc] = useState(true);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [eagerImages, setEagerImages] = useState(false);

  useEffect(() => {
    const update = () => setEagerImages(window.location.hash === "#projects");
    update();
    const raf = requestAnimationFrame(() => {
      const qParam = new URLSearchParams(window.location.search).get("q");
      if (qParam) setQuery(qParam);
    });
    window.addEventListener("hashchange", update);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("hashchange", update);
    };
  }, []);

  const normalizedProjects = useMemo(
    () =>
      projects.map((project) => ({
        ...project,
        image: getRemoteProjectImage(project),
      })),
    [projects],
  );

  const allTags = useMemo(() => {
    const s = new Set<string>();
    normalizedProjects.forEach((p) => p.stack?.forEach((t) => s.add(t)));
    return Array.from(s).sort();
  }, [normalizedProjects]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const sorter = (a: AnyProject, b: AnyProject) => {
      const an = (a.repoName ?? a.title ?? "").toLowerCase();
      const bn = (b.repoName ?? b.title ?? "").toLowerCase();
      return sortAsc ? an.localeCompare(bn) : bn.localeCompare(an);
    };
    if (!q && !selectedTags.length) return [...normalizedProjects].sort(sorter);
    const selectedTagsLower = selectedTags.map((t) => t.toLowerCase());
    return normalizedProjects
      .filter((p) => {
        const name = [p.repoName, p.title]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();
        const tags = (p.stack ?? []).map((t) => t.toLowerCase());
        const descriptions = (p.bullets ?? []).map((b) => b.toLowerCase());
        const qMatch =
          !q ||
          name.includes(q) ||
          tags.some((t) => t.includes(q)) ||
          descriptions.some((d) => d.includes(q));
        const tMatch =
          !selectedTagsLower.length ||
          selectedTagsLower.every((t) => tags.includes(t));
        return qMatch && tMatch;
      })
      .sort(sorter);
  }, [normalizedProjects, query, selectedTags, sortAsc]);

  const toggleTag = (tag: string) =>
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag],
    );

  useEffect(() => {
    const onFocus = () => {
      document.getElementById("projects")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
      setTimeout(() => inputRef.current?.focus(), 250);
    };
    const onSetQuery = (e: Event) => {
      const detail = (e as CustomEvent<string>).detail;
      if (typeof detail === "string") setQuery(detail);
    };
    window.addEventListener("focus-projects-search", onFocus);
    window.addEventListener("projects:set-query", onSetQuery);
    return () => {
      window.removeEventListener("focus-projects-search", onFocus);
      window.removeEventListener("projects:set-query", onSetQuery);
    };
  }, []);

  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("q");
    if (!q) return;
    const id = requestAnimationFrame(() => setQuery(q));
    return () => cancelAnimationFrame(id);
  }, []);

  const handleCardMouseMove = (e: ReactMouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <>
      {/* Filter bar */}
      <div data-reveal className="mb-10 flex flex-col gap-5">
        <div className="flex flex-col sm:flex-row sm:items-center gap-3 border-y border-border py-3.5">
          <div className="flex flex-1 items-center gap-3">
            <MagnifyingGlass className="h-4 w-4 text-muted-foreground shrink-0" />
            <input
              ref={inputRef}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter projects..."
              title="Filter by language, framework or keyword (e.g. python, react native, pytorch)"
              aria-label="Filter projects"
              id="projects-search"
              name="projects-search"
              className="flex-1 bg-transparent text-base sm:text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-offset-2"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
          <div className="flex items-center gap-2 text-xs">
            <button
              type="button"
              onClick={() => setSortAsc(!sortAsc)}
              className="font-mono uppercase tracking-[0.1em] text-muted-foreground hover:text-foreground transition-colors"
            >
              Sort {sortAsc ? "A → Z" : "Z → A"}
            </button>
            <span className="text-muted-foreground/40">·</span>
            <span aria-live="polite" className="font-mono text-muted-foreground tabular-nums">
              {String(filtered.length).padStart(2, "0")} results
            </span>
          </div>
        </div>

        {allTags.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {allTags.map((tag) => {
              const active = selectedTags.includes(tag);
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => toggleTag(tag)}
                  aria-pressed={active}
                  className={cn(
                    "chip-mono transition-colors duration-150",
                    active
                      ? "bg-foreground text-background border-foreground"
                      : "hover:border-foreground/40 hover:text-foreground",
                  )}
                >
                  {tag}
                </button>
              );
            })}
            {selectedTags.length > 0 && (
              <button
                type="button"
                onClick={() => setSelectedTags([])}
                className="chip-mono text-foreground border-foreground/30 hover:border-foreground"
              >
                Reset
              </button>
            )}
          </div>
        )}
      </div>

      <div
        className={cn(
          "grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-10",
          columns === 3 ? "lg:grid-cols-3" : "xl:grid-cols-4",
        )}
      >
        {filtered.map((project, i) => {
          const href = project.repo || project.homepage || project.demo;
          const projectName =
            project.title ?? project.repoName ?? href ?? "Untitled project";
          const linkType =
            project.repo && href === project.repo
              ? "github"
              : project.homepage && href === project.homepage
                ? "homepage"
                : "demo";
          const CardRoot = href ? "a" : "article";
          const cardProps = href
            ? {
                href,
                target: "_blank",
                rel: "noopener noreferrer",
                "aria-label":
                  project.title ?? project.repoName
                    ? `Open project ${project.title ?? project.repoName}`
                    : "Open project",
                onClick: () =>
                  trackProjectLinkClick({
                    projectName,
                    linkType,
                    url: href,
                    location:
                      window.location.pathname === "/projects"
                        ? "projects_page"
                        : "projects_home",
                  }),
              }
            : {};
          const numeral = String(i + 1).padStart(2, "0");

          return (
            <CardRoot
              key={(project.title ?? i) + "-card"}
              data-reveal
              style={{ "--index": i % 4 } as React.CSSProperties}
              onMouseMove={handleCardMouseMove}
              className={cn(
                "group block rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-4 focus-visible:ring-offset-background",
              )}
              {...cardProps}
            >
              {/* Image */}
              <div className="relative aspect-[2/1] overflow-hidden rounded-xl border border-border bg-white dark:bg-[#151514] transition-[border-color,box-shadow] duration-200 group-hover:border-foreground/25 group-hover:shadow-[0_2px_8px_rgba(0,0,0,0.04)]">
                <div className="absolute inset-0 outline outline-1 -outline-offset-1 outline-black/10 dark:outline-white/10">
                  <ProjectImage
                    src={project.image}
                    alt={`Preview of the ${project.title ?? project.repoName ?? "project"} repository — built with ${(project.stack ?? []).slice(0, 3).join(", ") || "modern tooling"}`}
                    loading={
                      eagerAboveFold || eagerImages ? "eager" : "lazy"
                    }
                  />
                </div>

                {/* Minimal link affordance */}
                <div className="absolute right-3 top-3 flex items-center gap-1.5 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                  {project.repo && (
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-border bg-background text-foreground">
                      <GithubLogo className="h-3.5 w-3.5" />
                    </span>
                  )}
                  {(project.demo || project.homepage) && (
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-border bg-background text-foreground">
                      <ArrowSquareOut className="h-3.5 w-3.5" />
                    </span>
                  )}
                </div>
              </div>

              {/* Caption */}
              <div className="mt-4 flex items-start gap-3">
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground tabular-nums pt-1.5">
                  {numeral}
                </span>
                <div className="flex-1 min-w-0">
                  <header className="flex items-start justify-between gap-2">
                    <h3 className="font-display text-xl sm:text-[1.375rem] leading-tight truncate">
                      <span className="italic">
                        {project.title ?? project.repoName}
                      </span>
                    </h3>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-muted-foreground transition-[transform,color] duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground"
                      aria-hidden
                    />
                  </header>

                  <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground line-clamp-3">
                    {project.bullets && project.bullets.length > 0
                      ? project.bullets[0]
                      : `Outcome-focused build using ${project.stack?.[0] ?? "modern tooling"} to solve a real problem with a clean user experience.`}
                  </p>

                  {(project.stack?.length ?? 0) > 0 && (
                    <div className="mt-3 flex flex-wrap gap-1">
                      {(project.stack ?? []).slice(0, 3).map((t) => (
                        <span key={t} className="chip-mono">
                          {t}
                        </span>
                      ))}
                      {(project.stack?.length ?? 0) > 3 && (
                        <span className="chip-mono">
                          +{(project.stack?.length ?? 0) - 3}
                        </span>
                      )}
                    </div>
                  )}

                  {project.title && ARCH_PIPELINES[project.title] && (
                    <div
                      className="mt-3.5 pt-2.5 border-t border-border flex items-start gap-1.5 text-[10px] font-mono text-muted-foreground leading-relaxed"
                      title={`ML Pipeline: ${ARCH_PIPELINES[project.title].join(" → ")}`}
                    >
                      <Cpu className="h-3 w-3 text-[var(--pastel-green-fg)] shrink-0 mt-0.5" />
                      <span>
                        {ARCH_PIPELINES[project.title].join(" → ")}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </CardRoot>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="py-20 text-center">
          <p className="text-muted-foreground">No projects found.</p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setSelectedTags([]);
            }}
            className="mt-3 link-underline text-sm font-mono uppercase tracking-[0.12em]"
          >
            Reset Filters
          </button>
        </div>
      )}
    </>
  );
}
