import {
  profile as resumeProfile,
  researchInterests,
  education,
  certifications,
  skillsGrouped,
  projects,
  experiences,
  honors,
  leadership,
} from "@/data/resume";
import { profile as basicProfile } from "@/data/profile";
import type { ProjectLinkType } from "@/lib/analytics";

export type Passage = {
  id: string;
  title: string;
  text: string;
  href?: string;
  tracking?: {
    projectName: string;
    linkType: ProjectLinkType;
  };
};

function normalize(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function tokenize(text: string): string[] {
  return normalize(text).split(" ").filter(Boolean);
}

export function scoreQueryAgainstPassage(
  query: string,
  passage: Passage,
): number {
  const queryTokens = tokenize(query);
  if (queryTokens.length === 0) return 0;

  const textTokens = tokenize(passage.text);
  if (textTokens.length === 0) return 0;

  const textSet = new Set(textTokens);
  let overlap = 0;
  for (const tok of queryTokens) {
    if (textSet.has(tok)) overlap += 1;
  }

  // Bigram bonus for slightly more semantic feel
  let bigramBonus = 0;
  for (let i = 0; i < queryTokens.length - 1; i++) {
    const a = queryTokens[i];
    const b = queryTokens[i + 1];
    for (let j = 0; j < textTokens.length - 1; j++) {
      if (textTokens[j] === a && textTokens[j + 1] === b) {
        bigramBonus += 1.5;
        break;
      }
    }
  }

  // Length normalization
  const normalization = Math.log(1 + textTokens.length);
  return (overlap + bigramBonus) / normalization;
}

export function buildPassages(): Passage[] {
  const items: Passage[] = [];

  items.push({
    id: "summary",
    title: "Summary",
    text: resumeProfile.summary ?? "",
  });

  for (const topic of researchInterests) {
    items.push({
      id: `interest-${topic}`,
      title: `Research Interest: ${topic}`,
      text: topic,
    });
  }

  for (const edu of education) {
    items.push({
      id: `edu-${edu.institution}`,
      title: `Education: ${edu.degree}`,
      text: `${edu.degree} at ${edu.institution}. ${edu.location ?? ""} ${edu.meta ?? ""}`.trim(),
    });
  }

  for (const cert of certifications) {
    const t = [cert.title, cert.issuer].filter(Boolean).join(" — ");
    items.push({ id: `cert-${cert.title}`, title: `Certification`, text: t });
  }

  const skillGroups = Object.entries(skillsGrouped);
  for (const [group, skills] of skillGroups) {
    items.push({
      id: `skills-${group}`,
      title: `Skills: ${group}`,
      text: skills.join(", "),
    });
  }

  for (const proj of projects) {
    const href = proj.repo ?? proj.demo;
    items.push({
      id: `proj-${proj.title}`,
      title: `Project: ${proj.title}`,
      text: `${proj.title}. Stack: ${proj.stack.join(", ")}. ${proj.bullets.join(" ")}`,
      href,
      tracking: href
        ? { projectName: proj.title, linkType: proj.repo ? "github" : "demo" }
        : undefined,
    });
  }

  for (const exp of experiences) {
    items.push({
      id: `exp-${exp.title}-${exp.org}`,
      title: `Experience: ${exp.title} @ ${exp.org}`,
      text: `${exp.title} at ${exp.org}. ${[exp.location, exp.start, exp.end].filter(Boolean).join(" • ")}. ${exp.bullets.join(" ")}`,
    });
  }

  for (const h of honors) {
    const highlightText = h.highlights
      ?.map((hl) => `${hl.label}: ${hl.value}`)
      .join(", ");
    items.push({
      id: `honor-${h.title}`,
      title: `Honor/Recognition: ${h.title}`,
      text: [h.title, h.issuer, h.description, highlightText, h.tags?.join(", ")]
        .filter(Boolean)
        .join(" • "),
      href: h.link,
    });
  }

  for (const lead of leadership) {
    const impactText = lead.impact
      ?.map((stat) => `${stat.label}: ${stat.value}`)
      .join(", ");
    const bullets = lead.bullets?.join(" ");
    items.push({
      id: `lead-${lead.title}`,
      title: `Leadership: ${lead.title}`,
      text: [
        lead.role,
        lead.org,
        lead.description,
        bullets,
        impactText,
        lead.tags?.join(", "),
      ]
        .filter(Boolean)
        .join(" • "),
      href: lead.link,
    });
  }

  // Contact/profile facts
  items.push({
    id: "contact-form",
    title: "Contact",
    text: `Email: ${resumeProfile.email} • Phone: ${resumeProfile.phones.map((p) => `${p.label} ${p.number}`).join(", ")} • Or use the contact form on this site.`,
  });
  items.push({
    id: "contact-email",
    title: "Email",
    text: `Email: ${resumeProfile.email}`,
    href: `mailto:${resumeProfile.email}`,
  });
  items.push({
    id: "contact-phone",
    title: "Phone",
    text: `Phone: ${resumeProfile.phones.map((p) => `${p.label}: ${p.number}`).join(" · ")}`,
    href: resumeProfile.phones[0]?.href,
  });
  items.push({
    id: "contact-github",
    title: "GitHub",
    text: `GitHub: ${resumeProfile.github}`,
  });
  items.push({
    id: "contact-linkedin",
    title: "LinkedIn",
    text: `LinkedIn: ${resumeProfile.linkedin}`,
  });
  items.push({
    id: "location",
    title: "Location",
    text: basicProfile.location,
  });

  return items;
}
