import { unstable_cache } from "next/cache";
import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/ssr";
import { projects as staticProjects } from "@/data/resume";
import { SectionHeading } from "@/components/SectionHeading";
import { fetchGithubProjects } from "@/lib/github";
import ProjectsClient from "@/sections/ProjectsClient";

const WANTED_PROJECTS = [
  "acadion-mobile",
  "edusmartbot",
  "seat-finder",
  "self-driving-car",
] as const;
const GITHUB_USERNAME = "Pragadees15";
const MAX_PROJECTS = 4;

type GithubProject = Awaited<ReturnType<typeof fetchGithubProjects>>[number];
type ProjectCard = {
  title?: string;
  repoName?: string;
  image?: string;
  repo?: string;
  demo?: string;
  homepage?: string;
  stack?: string[];
  bullets?: string[];
};

const CURATED_OVERRIDES: Record<
  string,
  { title: string; stack: string[]; description: string }
> = {
  "acadion-mobile": {
    title: "Acadion Mobile",
    stack: ["TypeScript", "React Native", "TanStack Query"],
    description:
      "Offline-first React Native campus companion with local state caching, encrypted token storage, and 60fps Reanimated UI across 8+ academic modules.",
  },
  edusmartbot: {
    title: "EduSmartBot",
    stack: ["Python", "Flask", "OCR"],
    description:
      "Flask AI study studio integrating PyTesseract + vision OCR, web scraping, and local Ollama inference across 5 interactive study modules.",
  },
  "seat-finder": {
    title: "Seat Finder",
    stack: ["TypeScript", "Next.js", "Parallel Scraping"],
    description:
      "Next.js exam seat locator using parallel fan-out scraping to resolve SRMIST venue, room, and seat allocations in seconds with PNG/PDF export.",
  },
  "self-driving-car": {
    title: "Self-Driving Car",
    stack: ["Python", "PyTorch", "Reinforcement Learning"],
    description:
      "PyTorch Deep Q-Learning autonomous driving simulation with 9 ray-cast sensors, GPU-accelerated training at 200+ episodes/min, and 60+ FPS Pygame telemetry.",
  },
};

function enrichProjectCard(project: GithubProject): ProjectCard {
  const key = project.repoName?.toLowerCase() ?? "";
  const override = CURATED_OVERRIDES[key];
  if (!override) return project;

  // Keep GitHub's detected primary language first when present, followed by curated tags (max 3)
  const primaryLang = project.stack?.[0];
  const mergedStack = Array.from(
    new Set([
      ...(primaryLang ? [primaryLang] : []),
      ...override.stack,
    ]),
  ).slice(0, 3);

  return {
    ...project,
    title: override.title,
    stack: mergedStack,
    bullets: [override.description],
  };
}

function selectProjects(
  ghProjects: GithubProject[],
  wanted: readonly string[],
): ProjectCard[] {
  if (!ghProjects.length) {
    return staticProjects.filter((p) => p.featured).slice(0, MAX_PROJECTS);
  }

  const byName = new Map<string, GithubProject>();
  const selected: ProjectCard[] = [];
  const selectedSet = new Set<GithubProject>();

  for (const p of ghProjects) {
    if (p.repoName) byName.set(p.repoName.toLowerCase(), p);
  }
  for (const key of wanted) {
    const match = byName.get(key);
    if (match && selected.length < MAX_PROJECTS) {
      selected.push(enrichProjectCard(match));
      selectedSet.add(match);
    }
  }
  for (const p of ghProjects) {
    if (selected.length >= MAX_PROJECTS) break;
    if (!selectedSet.has(p)) {
      selected.push(enrichProjectCard(p));
      selectedSet.add(p);
    }
  }

  return selected;
}

const getCachedProjects = unstable_cache(
  async (): Promise<ProjectCard[]> => {
    let ghProjects: GithubProject[] = [];
    try {
      ghProjects = await fetchGithubProjects(GITHUB_USERNAME);
    } catch {
      // ignore — fall back to static
    }
    return selectProjects(ghProjects, WANTED_PROJECTS);
  },
  ["processed-projects"],
  { revalidate: 14400, tags: ["projects"] },
);

export default async function Projects() {
  const projects = await getCachedProjects();
  return (
    <section id="projects" className="site-container scroll-mt-24">
      <SectionHeading number="06" subtitle="Selected work — Builds & experiments">
        A small <em className="italic">archive</em>
        {" of things I've made."}
      </SectionHeading>
      <ProjectsClient projects={projects} />
      <div data-reveal className="mt-10 flex justify-end">
        <Link
          href="/projects"
          className="link-underline inline-flex min-h-6 items-center gap-2 font-mono text-xs uppercase tracking-[0.1em] text-foreground"
        >
          View all projects
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
