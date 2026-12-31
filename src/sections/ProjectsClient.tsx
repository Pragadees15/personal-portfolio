"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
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
  type CSSProperties,
  type MouseEvent as ReactMouseEvent,
} from "react";

import { cn } from "@/lib/utils";
import { trackProjectLinkClick } from "@/lib/analytics";
import { projectMatchesQuery } from "@/lib/projectSearch";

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
        sizes="(max-width: 1024px) calc(100vw - 2.5rem), 540px"
        className={cn(
          "object-cover transition-opacity duration-300",
          loaded ? "opacity-100" : "opacity-0",
          isGithubOg && "dark:brightness-[0.94] dark:contrast-[1.03]",
        )}
        onLoad={() => setLoaded(true)}
        onError={() => setErrored(true)}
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
        return `/api/github-og?owner=${encodeURIComponent(parts[0])}&repo=${encodeURIComponent(parts[1])}`;
    } catch {}
  }
  if (project.repoName) {
    return `/api/github-og?owner=Pragadees15&repo=${encodeURIComponent(project.repoName)}`;
  }
  return undefined;
}

function getRepoPath(project: AnyProject): string | null {
  if (project.repo) {
    const match = project.repo.match(/github\.com\/([^/]+\/[^/#?]+)/i);
    if (match) return match[1].replace(/\.git$/, "");
  }
  if (project.repoName) return `Pragadees15/${project.repoName}`;
  return null;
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
  "Sign Language Detection": [
    "Image Input",
    "Augmentation",
    "TensorFlow CNN",
    "Sign Prediction",
  ],
  "Image Captioning": [
    "Image Upload",
    "BLIP Processor",
    "PyTorch Inference",
    "Caption UI",
  ],
  "Raspberry Pi Security Camera": [
    "Pi Camera Feed",
    "OpenCV Motion",
    "Record + Snapshot",
    "Flask + Email Alert",
  ],
  "AdSmart Targeted Ad Display": [
    "Webcam / Image",
    "Face Detection",
    "Age + Gender DNN",
    "Targeted Ad",
  ],
  "Fruit Quality Detection": [
    "FruitNet Images",
    "InceptionResNetV2",
    "Transfer Learning",
    "Quality Class",
  ],
  "Customer Churn Prediction": [
    "Telco Dataset",
    "Preprocessing",
    "LR + CHAID Tree",
    "ROC / Lift Reports",
  ],
  "Diabetes Health Indicators Analysis": [
    "253K Records",
    "t-Test + ANOVA",
    "Tukey HSD",
    "BMI Insights",
  ],
  "Power BI SuperStore Analytics": [
    "SuperStore CSV",
    "Semantic Model",
    "DAX KPIs",
    "Forecast + What-If",
  ],
  EduSimplify: [
    "URL Scraper",
    "Content Cleaning",
    "Gemini API",
    "Plain-Language Summary",
  ],
  "Stock Price Prediction": [
    "NIFTY 50 Data",
    "HMM / LSTM / RNN",
    "Forecast Comparison",
    "Error Metrics",
  ],
};

export default function ProjectsClient({
  projects,
  eagerAboveFold = false,
}: ProjectsClientProps) {
  const router = useRouter();
  const pathname = usePathname();
  const isProjectsPage = pathname === "/projects";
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
    const sorter = (a: AnyProject, b: AnyProject) => {
      const an = (a.repoName ?? a.title ?? "").toLowerCase();
      const bn = (b.repoName ?? b.title ?? "").toLowerCase();
      return sortAsc ? an.localeCompare(bn) : bn.localeCompare(an);
    };
    if (!query.trim() && !selectedTags.length) {
      return [...normalizedProjects].sort(sorter);
    }
    const selectedTagsLower = selectedTags.map((t) => t.toLowerCase());
    return normalizedProjects
      .filter((p) => {
        const tags = (p.stack ?? []).map((t) => t.toLowerCase());
        const qMatch = projectMatchesQuery(p, query);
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
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      document.getElementById("projects")?.scrollIntoView({
        behavior: reduce ? "auto" : "smooth",
        block: "start",
      });
      setTimeout(() => inputRef.current?.focus(), 250);
    };
    const onSetQuery = (e: Event) => {
      const detail = (e as CustomEvent<string>).detail;
      if (typeof detail !== "string") return;
      setQuery(detail);
      if (
        window.location.pathname !== "/projects" &&
        !normalizedProjects.some((project) =>
          projectMatchesQuery(project, detail),
        )
      ) {
        router.push(`/projects?q=${encodeURIComponent(detail)}`);
      }
    };
    window.addEventListener("focus-projects-search", onFocus);
    window.addEventListener("projects:set-query", onSetQuery);
    return () => {
      window.removeEventListener("focus-projects-search", onFocus);
      window.removeEventListener("projects:set-query", onSetQuery);
    };
  }, [normalizedProjects, router]);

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

  const total = normalizedProjects.length;

  return (
    <>
      {/* Archive header */}
      <div
        data-reveal
        className="mb-6 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2"
      >
        <span className="section-label">The gallery</span>
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground tabular-nums">
          {String(total).padStart(2, "0")} plates ·{" "}
          {String(total).padStart(2, "0")} repos
        </span>
      </div>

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
              className="flex-1 bg-transparent py-1 text-base sm:text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-offset-2"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="inline-flex h-6 w-6 shrink-0 items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
          <div className="flex items-center gap-2 text-xs">
            <button
              type="button"
              onClick={() => setSortAsc(!sortAsc)}
              className="inline-flex min-h-6 items-center py-1 font-mono uppercase tracking-[0.1em] text-muted-foreground hover:text-foreground transition-colors"
            >
              Sort {sortAsc ? "A → Z" : "Z → A"}
            </button>
            <span className="text-muted-foreground/40">·</span>
            <span
              aria-live="polite"
              className="font-mono text-muted-foreground tabular-nums"
            >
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

      {/* Gallery wall */}
      <div className="grid grid-cols-1 gap-x-0 gap-y-0 lg:grid-cols-2">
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
          const repoPath = getRepoPath(project);
          const pipeline = project.title
            ? ARCH_PIPELINES[project.title]
            : undefined;
          const description =
            project.bullets && project.bullets.length > 0
              ? project.bullets[0]
              : `Outcome-focused build using ${project.stack?.[0] ?? "modern tooling"} to solve a real problem with a clean user experience.`;

          return (
            <div
              key={(project.title ?? i) + "-plate"}
              className={cn(
                "border-t border-border pb-10 pt-0 lg:pb-14",
                "lg:px-5",
                i % 2 === 0 ? "lg:pl-0" : "lg:pr-0",
              )}
            >
              <CardRoot
                data-reveal="wipe"
                style={{ "--index": i % 2 } as CSSProperties}
                onMouseMove={handleCardMouseMove}
                className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-4 focus-visible:ring-offset-background rounded-[4px]"
                {...cardProps}
              >
                {/* Hanging wire */}
                <div aria-hidden="true" className="relative h-7">
                  <svg
                    viewBox="0 0 100 28"
                    preserveAspectRatio="none"
                    className="absolute inset-0 h-full w-full text-foreground/20"
                  >
                    <line
                      x1="50"
                      y1="0"
                      x2="0"
                      y2="28"
                      stroke="currentColor"
                      strokeWidth="1"
                      vectorEffect="non-scaling-stroke"
                    />
                    <line
                      x1="50"
                      y1="0"
                      x2="100"
                      y2="28"
                      stroke="currentColor"
                      strokeWidth="1"
                      vectorEffect="non-scaling-stroke"
                    />
                  </svg>
                  <span className="absolute left-1/2 top-0 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-foreground/40" />
                </div>

                {/* Framed plate */}
                <div className="relative rounded-[4px] border border-border bg-card p-2.5 shadow-[0_12px_32px_-22px_rgba(0,0,0,0.28)] transition-[border-color,box-shadow] duration-300 group-hover:border-foreground/25 group-hover:shadow-[0_18px_40px_-22px_rgba(0,0,0,0.34)] sm:p-3">
                  <span className="absolute -top-2.5 left-4 z-10 rounded-[3px] border border-border bg-card px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground tabular-nums">
                    Plate {numeral}
                  </span>

                  <div className="relative aspect-[2/1] overflow-hidden rounded-[2px] border border-border bg-secondary">
                    <ProjectImage
                      src={project.image}
                      alt={`GitHub repository preview for ${project.title ?? project.repoName ?? "project"} — built with ${(project.stack ?? []).slice(0, 3).join(", ") || "modern tooling"}`}
                      loading={
                        (eagerAboveFold || eagerImages) && i < 2
                          ? "eager"
                          : "lazy"
                      }
                    />

                    {/* Photo corners */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute left-0 top-0 h-3.5 w-3.5 bg-black/20 [clip-path:polygon(0_0,100%_0,0_100%)]"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute right-0 top-0 h-3.5 w-3.5 rotate-90 bg-black/20 [clip-path:polygon(0_0,100%_0,0_100%)]"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-0 right-0 h-3.5 w-3.5 rotate-180 bg-black/20 [clip-path:polygon(0_0,100%_0,0_100%)]"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-0 left-0 h-3.5 w-3.5 -rotate-90 bg-black/20 [clip-path:polygon(0_0,100%_0,0_100%)]"
                    />
                  </div>
                </div>

                {/* Wall label */}
                <div className="mt-5 flex flex-1 flex-col">
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="truncate font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                      {repoPath ?? "Archive"}
                    </span>
                    <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground tabular-nums">
                      {numeral} / {String(total).padStart(2, "0")}
                    </span>
                  </div>

                  <p className="mt-2 font-display text-balance text-2xl italic leading-tight sm:text-[1.75rem]">
                    {project.title ?? project.repoName}
                  </p>

                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {description}
                  </p>

                  {(project.stack?.length ?? 0) > 0 && (
                    <div className="mt-3 flex flex-wrap gap-1">
                      {(project.stack ?? []).map((t) => (
                        <span key={t} className="chip-mono">
                          {t}
                        </span>
                      ))}
                    </div>
                  )}

                  {pipeline && (
                    <div className="mt-4 flex items-start gap-2 border-t border-border pt-3 font-mono text-[10px] uppercase leading-relaxed tracking-[0.08em] text-muted-foreground">
                      <Cpu className="mt-0.5 h-3 w-3 shrink-0 text-[var(--pastel-green-fg)]" />
                      <span>
                        <span className="text-foreground/60">Pipeline</span> ·{" "}
                        {pipeline.join(" → ")}
                      </span>
                    </div>
                  )}

                  <div className="mt-4 flex items-center gap-3">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.1em] text-foreground">
                      {project.repo ? (
                        <>
                          <GithubLogo className="h-3.5 w-3.5" />
                          View on GitHub
                        </>
                      ) : (
                        "View project"
                      )}
                      <ArrowUpRight
                        className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                      {href && <span className="sr-only"> (opens in new tab)</span>}
                    </span>
                  </div>
                </div>
              </CardRoot>
            </div>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="border-t border-border py-20 text-center">
          <p className="text-muted-foreground">No projects found.</p>
          <div className="mt-3 flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setSelectedTags([]);
              }}
              className="link-underline text-sm font-mono uppercase tracking-[0.12em]"
            >
              Reset Filters
            </button>
            {query.trim() && !isProjectsPage && (
              <Link
                href={`/projects?q=${encodeURIComponent(query.trim())}`}
                className="link-underline text-sm font-mono uppercase tracking-[0.12em]"
              >
                Search all projects
              </Link>
            )}
          </div>
        </div>
      )}
    </>
  );
}
