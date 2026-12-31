import {
  certifications,
  education,
  experiences,
  honors,
  leadership,
  profile,
  projects,
  researchInterests,
  skillsGrouped,
} from "@/data/resume";
import {
  portfolioCertifications,
  portfolioHonors,
  portfolioLeadership,
} from "@/data/portfolio";
import { faqs } from "@/data/faq";
import { getSiteUrl, PORTRAIT_PATH } from "@/lib/site";

const SKILL_GROUP_LABELS: Record<keyof typeof skillsGrouped, string> = {
  languages: "Languages",
  aiMl: "AI / ML",
  dataScience: "Data Science",
  web: "Web",
  cloudDevops: "Cloud / DevOps",
  tools: "Tools",
};

function abs(siteUrl: string, path: string): string {
  if (/^https?:\/\//i.test(path)) return path;
  if (path.startsWith("#")) return `${siteUrl}/${path}`;
  return `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`;
}

function link(title: string, url: string, note?: string): string {
  return note ? `- [${title}](${url}): ${note}` : `- [${title}](${url})`;
}

function when(start?: string, end?: string): string {
  if (start && end) return `${start} — ${end}`;
  if (start) return start;
  if (end) return end;
  return "";
}

export function buildLlmsTxt(siteUrl = getSiteUrl()): string {
  const eduLines = education.map(
    (item) =>
      `- **${item.degree}** — ${item.institution}${item.location ? `, ${item.location}` : ""}${item.period ? ` (${item.period})` : ""}${item.meta ? ` · ${item.meta}` : ""}`,
  );
  const expLines = experiences.map((item) => {
    const period = when(item.start, item.end);
    return `- **${item.title}** — ${item.org}${period ? ` (${period})` : ""}: ${item.bullets[0] ?? ""}`;
  });
  const featuredProjects = projects.filter((project) => project.featured);
  const archiveProjects = projects.filter((project) => !project.featured);
  const projLines = featuredProjects.map(
    (project) =>
      `- **${project.title}** (${project.stack.join(", ")}): ${project.bullets[0] ?? ""}`,
  );
  const archiveNote = archiveProjects.length
    ? [
        "",
        `### Archive (${archiveProjects.length} additional)`,
        ...archiveProjects.map(
          (project) =>
            `- **${project.title}** (${project.stack.join(", ")}): ${project.bullets[0] ?? ""}`,
        ),
      ]
    : [];
  const skillLines = (
    Object.keys(skillsGrouped) as Array<keyof typeof skillsGrouped>
  ).map(
    (key) => `- ${SKILL_GROUP_LABELS[key]}: ${skillsGrouped[key].join(", ")}`,
  );
  const certLines = portfolioCertifications.map((cert) => {
    const issuer = cert.issuer ? ` — ${cert.issuer}` : "";
    const dates = [
      cert.issued ? `Issued ${cert.issued}` : "",
      cert.expires
        ? cert.expires.toLowerCase() === "no expiry"
          ? "No expiry"
          : cert.expired
            ? `Expired ${cert.expires}`
            : `Valid until ${cert.expires}`
        : "",
    ]
      .filter(Boolean)
      .join(" · ");
    return `- **${cert.title}**${issuer}${dates ? ` (${dates})` : ""}`;
  });
  const faqLines = faqs.flatMap((item) => [
    `### ${item.question}`,
    item.answer,
    "",
  ]);

  return [
    `# ${profile.name}`,
    "",
    `> ${profile.role} building human-centered AI. Pursuing M.Sc. Applied Data Science at Heriot-Watt University, Edinburgh; B.Tech in Artificial Intelligence from SRMIST (CGPA 9.39/10). Focused on computer vision, deep learning, reinforcement learning, and efficient ML systems.`,
    "",
    "## Profile",
    `- Role: ${profile.role}`,
    `- Location: ${profile.location} (${profile.timezone})`,
    `- Email: ${profile.email}`,
    `- Phone: ${profile.phones.map((p) => `${p.label} ${p.number}`).join(" | ")}`,
    link("Live site", `${siteUrl}/`, "Interactive HTML portfolio"),
    link("Portrait", `${siteUrl}${PORTRAIT_PATH}`, "Profile photo (460×460 JPEG)"),
    link("GitHub", profile.github, "Open-source projects and experiments"),
    link("LinkedIn", profile.linkedin),
    "",
    "## Highlights",
    "- CGPA 9.39/10 (Top Decile) — B.Tech Artificial Intelligence, SRMIST",
    "- Pursuing M.Sc. Applied Data Science at Heriot-Watt University, Edinburgh (2026–2027)",
    `- ${portfolioCertifications.length} certifications across NPTEL, AWS, and Oracle Cloud`,
    "- Open-source: Acadion Mobile, EduSmartBot, Seat Finder, Self-Driving Car, Fake News Detector",
    "",
    "## Education",
    ...eduLines,
    "",
    "## Experience",
    ...expLines,
    "",
    "## Research Interests",
    ...researchInterests.map((interest) => `- ${interest}`),
    "",
    "## Skills",
    ...skillLines,
    "",
    `## Certifications (${portfolioCertifications.length})`,
    ...certLines,
    "",
    `## Selected Projects (${featuredProjects.length} featured / ${projects.length} total)`,
    ...projLines,
    ...archiveNote,
    "",
    "## FAQ",
    "",
    ...faqLines,
    "## Pages",
    link("About", `${siteUrl}/index.md`, "Profile, research interests, skills, and contact"),
    link("Selected Work", `${siteUrl}/projects.md`, "Selected AI/ML, data science, and full-stack projects"),
    link("Résumé", `${siteUrl}/resume.md`, "Full CV in markdown"),
    link("Full text", `${siteUrl}/llms-full.txt`, "Single-file dump of all portfolio content for pasting into an agent"),
    "",
    "## Optional",
    link("robots.txt", `${siteUrl}/robots.txt`, "Crawl policy — AI crawlers are allowed"),
    link("sitemap.xml", `${siteUrl}/sitemap.xml`),
    link("humans.txt", `${siteUrl}/humans.txt`),
    "",
  ].join("\n");
}

export function buildIndexMd(siteUrl = getSiteUrl()): string {
  const skillLines = (Object.keys(skillsGrouped) as Array<keyof typeof skillsGrouped>).map(
    (key) => `- ${SKILL_GROUP_LABELS[key]}: ${skillsGrouped[key].join(", ")}`,
  );

  return [
    `# ${profile.name}`,
    "",
    `> ${profile.tagline}`,
    "",
    profile.summary,
    "",
    `- Role: ${profile.role}`,
    `- Location: ${profile.location} (${profile.timezone})`,
    `- Email: ${profile.email}`,
    `- Phone: ${profile.phones.map((p) => `${p.label} ${p.number}`).join(" | ")}`,
    `- GitHub: ${profile.github}`,
    `- LinkedIn: ${profile.linkedin}`,
    `- Portrait: ${siteUrl}${PORTRAIT_PATH}`,
    "",
    "## Research interests",
    "",
    researchInterests.map((interest) => `- ${interest}`).join("\n"),
    "",
    "## Skills",
    "",
    skillLines.join("\n"),
    "",
    "## Education",
    "",
    education
      .map((item) => {
        const loc = item.location ? ` — ${item.location}` : "";
        const period = item.period ? ` (${item.period})` : "";
        const meta = item.meta ? `\n- ${item.meta}` : "";
        return `### ${item.degree}${period}\n${item.institution}${loc}${meta}`;
      })
      .join("\n\n"),
    "",
    "## Contact",
    "",
    `- Email: ${profile.email}`,
    `- Phone: ${profile.phones.map((p) => `${p.label} ${p.number}`).join(" | ")}`,
    `- Contact form: ${siteUrl}/#contact`,
    `- GitHub: ${profile.github}`,
    `- LinkedIn: ${profile.linkedin}`,
    "",
    "See also:",
    link("Selected Work (markdown)", `${siteUrl}/projects.md`),
    link("Résumé (markdown)", `${siteUrl}/resume.md`),
    link("llms.txt", `${siteUrl}/llms.txt`),
    "",
  ].join("\n");
}

export function buildProjectsMd(siteUrl = getSiteUrl()): string {
  const formatProject = (project: (typeof projects)[number]) => {
    const tags = project.tags?.length ? `\n- Tags: ${project.tags.join(", ")}` : "";
    const status = project.featured ? " (featured)" : " (archive)";
    const repo = project.repo ? `\n- Repo: ${project.repo}` : "";
    const demo = project.demo ? `\n- Demo: ${project.demo}` : "";
    const bullets = project.bullets.map((bullet) => `- ${bullet}`).join("\n");
    return `### ${project.title}${status}\n\n- Stack: ${project.stack.join(", ")}${tags}${repo}${demo}\n\n${bullets}`;
  };

  const featuredProjects = projects.filter((project) => project.featured);
  const archiveProjects = projects.filter((project) => !project.featured);

  return [
    `# Selected Work — ${profile.name}`,
    "",
    `> Curated AI/ML, data science, and full-stack projects (${featuredProjects.length} featured / ${projects.length} total): computer vision, deep learning, analytics, embedded IoT, mobile, and edge ML.`,
    "",
    `## Featured Projects (${featuredProjects.length})`,
    "",
    featuredProjects.map(formatProject).join("\n\n"),
    ...(archiveProjects.length
      ? [
          "",
          `## Additional / Archive Projects (${archiveProjects.length})`,
          "",
          archiveProjects.map(formatProject).join("\n\n"),
        ]
      : []),
    "",
    "See also:",
    link("HTML page", `${siteUrl}/projects`),
    link("Résumé (markdown)", `${siteUrl}/resume.md`),
    link("llms.txt", `${siteUrl}/llms.txt`),
    "",
  ].join("\n");
}

export function buildResumeMd(
  siteUrl = getSiteUrl(),
  options: { portfolio?: boolean } = {},
): string {
  const certSource = options.portfolio
    ? portfolioCertifications
    : certifications;
  const isHackathon = (title: string) =>
    /hackathon|hackstreet|webathon|digithon|pentathon|cintel/i.test(title);
  const certList = certSource.filter((cert) => !isHackathon(cert.title));
  const hackathonList = certSource.filter((cert) => isHackathon(cert.title));
  const honorSource = options.portfolio ? portfolioHonors : honors;
  const leadershipSource = options.portfolio
    ? portfolioLeadership
    : leadership;

  const experience = experiences
    .map((item) => {
      const period = when(item.start, item.end);
      const loc = item.location ? ` · ${item.location}` : "";
      const meta = [period, loc].join("").trim();
      const header = meta ? `${meta}\n` : "";
      const bullets = item.bullets.map((bullet) => `- ${bullet}`).join("\n");
      return `### ${item.title} — ${item.org}\n${header}${bullets}`;
    })
    .join("\n\n");

  const educationBlock = education
    .map((item) => {
      const loc = item.location ? ` — ${item.location}` : "";
      const period = item.period ? ` (${item.period})` : "";
      const meta = item.meta ? `\n- ${item.meta}` : "";
      return `### ${item.degree}${period}\n${item.institution}${loc}${meta}`;
    })
    .join("\n\n");

  const formatCertification = (cert: (typeof certSource)[number]) => {
    const issuer = cert.issuer ? ` — ${cert.issuer}` : "";
    const expiryLabel = cert.expires
      ? cert.expires.toLowerCase() === "no expiry"
        ? "No expiry"
        : cert.expired
          ? `Expired ${cert.expires}`
          : `Valid until ${cert.expires}`
      : "";
    const dates = [
      cert.issued ? `Issued ${cert.issued}` : "",
      expiryLabel,
    ]
      .filter(Boolean)
      .join(" · ");
    const dateStr = dates ? ` (${dates})` : "";
    const href = cert.link ? ` ([credential](${abs(siteUrl, cert.link)}))` : "";
    return `- ${cert.title}${issuer}${dateStr}${href}`;
  };
  const certs = certList.map(formatCertification).join("\n");
  const hackathons = hackathonList.map(formatCertification).join("\n");

  const honorBlock = honorSource
    .map((honor) => {
      const issuer = honor.issuer ? ` — ${honor.issuer}` : "";
      const date = honor.date ? ` (${honor.date})` : "";
      const highlights = honor.highlights?.length
        ? `\n${honor.highlights.map((h) => `- ${h.label}: ${h.value}`).join("\n")}`
        : "";
      return `### ${honor.title}${issuer}${date}\n\n${honor.description}${highlights}`;
    })
    .join("\n\n");

  const leadershipBlock = leadershipSource
    .map((item) => {
      const role = item.role ? ` — ${item.role}` : "";
      const org = item.org ? `\n${item.org}` : "";
      const meta = [item.timeframe, item.location].filter(Boolean).join(" · ");
      const bullets = item.bullets?.map((bullet) => `- ${bullet}`).join("\n") ?? "";
      const impact = item.impact?.length
        ? `\n${item.impact.map((stat) => `- ${stat.label}: ${stat.value}`).join("\n")}`
        : "";
      return `### ${item.title}${role}${org}\n${meta ? `${meta}\n` : ""}\n${item.description}\n\n${bullets}${impact}`;
    })
    .join("\n\n");

  const featuredProjects = projects.filter((project) => project.featured);
  const archiveProjects = projects.filter((project) => !project.featured);

  return [
    `# Résumé — ${profile.name}`,
    "",
    `> ${profile.role}. ${profile.tagline}`,
    "",
    profile.summary,
    "",
    `- Location: ${profile.location} (${profile.timezone})`,
    `- Email: ${profile.email}`,
    `- Phone: ${profile.phones.map((p) => `${p.label} ${p.number}`).join(" | ")}`,
    `- GitHub: ${profile.github}`,
    `- LinkedIn: ${profile.linkedin}`,
    `- HTML résumé: ${siteUrl}/resume`,
    "",
    "## Experience",
    "",
    experience,
    "",
    "## Education",
    "",
    educationBlock,
    "",
    `## Projects (${featuredProjects.length} featured / ${projects.length} total)`,
    "",
    "### Featured Projects",
    "",
    featuredProjects
      .map((project) => {
        const bullets = project.bullets.map((bullet) => `- ${bullet}`).join("\n");
        return `#### ${project.title}\n- Stack: ${project.stack.join(", ")}\n${bullets}`;
      })
      .join("\n\n"),
    ...(archiveProjects.length
      ? [
          "",
          "### Additional / Archive Projects",
          "",
          archiveProjects
            .map((project) => {
              const bullets = project.bullets.map((bullet) => `- ${bullet}`).join("\n");
              return `#### ${project.title}\n- Stack: ${project.stack.join(", ")}\n${bullets}`;
            })
            .join("\n\n"),
        ]
      : []),
    "",
    `## Certifications (${certList.length})`,
    "",
    certs,
    ...(hackathonList.length
      ? ["", `## Hackathons (${hackathonList.length})`, "", hackathons]
      : []),
    "",
    "## Honors",
    "",
    honorBlock,
    "",
    "## Leadership",
    "",
    leadershipBlock,
    "",
    "See also:",
    link("llms.txt", `${siteUrl}/llms.txt`),
    link("Full text", `${siteUrl}/llms-full.txt`),
    "",
  ].join("\n");
}

export function buildLlmsFull(siteUrl = getSiteUrl()): string {
  const faqBlock = [
    "## Frequently Asked Questions",
    "",
    ...faqs.flatMap((item) => [`### ${item.question}`, item.answer, ""]),
  ].join("\n");

  return [
    buildIndexMd(siteUrl).trimEnd(),
    "",
    "---",
    "",
    buildProjectsMd(siteUrl).trimEnd(),
    "",
    "---",
    "",
    buildResumeMd(siteUrl, { portfolio: true }).trimEnd(),
    "",
    "---",
    "",
    faqBlock,
    "",
  ].join("\n");
}

type LlmsDocument = "llms" | "llms-full" | "index" | "projects" | "resume";

const BUILDERS: Record<LlmsDocument, (siteUrl?: string) => string> = {
  llms: buildLlmsTxt,
  "llms-full": buildLlmsFull,
  index: buildIndexMd,
  projects: buildProjectsMd,
  resume: buildResumeMd,
};

export function llmsResponse(document: LlmsDocument): Response {
  const body = BUILDERS[document]();
  const isMarkdownFile = document === "index" || document === "projects" || document === "resume";

  return new Response(body, {
    headers: {
      "Content-Type": isMarkdownFile
        ? "text/markdown; charset=utf-8"
        : "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
