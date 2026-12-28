import { simpleIcon } from "@/lib/simpleIcons";

export function getSkillIconUrl(skill: string): string {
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
