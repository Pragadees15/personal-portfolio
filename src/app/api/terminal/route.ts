import { NextRequest } from "next/server";
import * as Resume from "@/data/resume";
import {
  asRetryAfterHeaders,
  isAllowedOrigin,
  isSameOriginBrowserFetch,
  noStoreJsonHeaders,
  rateLimit,
  requireJson,
  safeEqual,
} from "@/lib/apiSecurity";
import { notifyOps } from "@/lib/opsAlert";
import { verifyTurnstile } from "@/lib/turnstile";

function isAuthorized(req: NextRequest): boolean {
  const secret = process.env.TERMINAL_API_KEY;

  // In development, allow calls without a secret to make local testing easy.
  if (process.env.NODE_ENV !== "production" && !secret) {
    return true;
  }

  // Scripts and server-to-server callers must present the shared secret.
  if (secret) {
    const provided = req.headers.get("x-terminal-api-key");
    if (provided && safeEqual(provided, secret)) {
      return true;
    }
  }

  // Browser calls from the site use a same-origin Fetch Metadata signal as
  // CSRF protection. It is not authentication: cost protection relies on the
  // per-IP/daily/global rate limits below, which should use Upstash in
  // production so limits are shared across serverless instances.
  return isSameOriginBrowserFetch(req);
}

function jsonError(message: string, status: number, extra?: Record<string, string>) {
  return new Response(JSON.stringify({ error: message }), {
    status,
    headers: noStoreJsonHeaders(extra),
  });
}

export const maxDuration = 15;

export async function POST(req: NextRequest) {
  if (!requireJson(req)) {
    return jsonError("Content-Type must be application/json", 415);
  }

  if (!isAllowedOrigin(req)) {
    return jsonError("Forbidden", 403);
  }

  if (!isAuthorized(req)) {
    return jsonError("Unauthorized", 401);
  }

  const rl = await rateLimit(req, { name: "terminal", limit: 5, windowMs: 60_000 });
  if (!rl.ok) {
    return jsonError("Too many requests", 429, asRetryAfterHeaders(rl.retryAfterSeconds));
  }

  const daily = await rateLimit(req, {
    name: "terminal-daily",
    limit: 60,
    windowMs: 24 * 60 * 60 * 1000,
  });
  if (!daily.ok) {
    return jsonError(
      "Daily limit reached. Please try again tomorrow.",
      429,
      asRetryAfterHeaders(daily.retryAfterSeconds),
    );
  }

  const global = await rateLimit(req, {
    name: "terminal-global",
    limit: 1000,
    windowMs: 24 * 60 * 60 * 1000,
    global: true,
  });
  if (!global.ok) {
    return jsonError(
      "The terminal is taking a break. Please try again later.",
      429,
      asRetryAfterHeaders(global.retryAfterSeconds),
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return jsonError("Invalid request body", 400);
  }

  const prompt =
    body && typeof body === "object" ? (body as { prompt?: unknown }).prompt : undefined;
  const turnstileToken =
    body && typeof body === "object"
      ? (body as { turnstileToken?: unknown }).turnstileToken
      : undefined;
  const normalizedPrompt = typeof prompt === "string" ? prompt.trim() : "";
  if (!normalizedPrompt) {
    return jsonError("Missing 'prompt'", 400);
  }
  if (normalizedPrompt.length > 600) {
    return jsonError("Prompt too long", 413);
  }

  if (
    !(await verifyTurnstile(
      req,
      typeof turnstileToken === "string" ? turnstileToken.trim() : "",
    ))
  ) {
    return jsonError("Verification failed. Please complete the check and try again.", 400);
  }

  if (!process.env.GROQ_API_KEY) {
    const msg = [
      "Groq is not configured.",
      "Set GROQ_API_KEY in your environment.",
      "Optional: GROQ_MODEL (default: llama-3.1-8b-instant)",
    ].join("\n");
    return jsonError(msg, 501);
  }

  let answer = "";

  // Build concise portfolio context for grounded answers
  const contextParts: string[] = [];
  try {
    const name = Resume.profile.name;
    const title = Resume.profile.role;
    const summary = Resume.profile.summary;
    const github = Resume.profile.github;
    const linkedin = Resume.profile.linkedin;
    const skills = Object.values(Resume.skillsGrouped).flat();
    const projects = Resume.projects.map((p) => p.title).slice(0, 6);
    const expTitles = Resume.experiences.map((e) => `${e.title} @ ${e.org}`).slice(0, 5);
    const edu = Resume.education.map((e) => `${e.degree} — ${e.institution}`).slice(0, 3);

    contextParts.push(`Name: ${name}`);
    if (title) contextParts.push(`Title: ${title}`);
    if (summary) contextParts.push(`Summary: ${summary}`);
    contextParts.push(`Contact: use the contact form on this site, GitHub ${github}, LinkedIn ${linkedin}`);
    if (skills.length) contextParts.push(`Skills: ${skills.slice(0, 24).join(", ")}`);
    if (projects.length) contextParts.push(`Projects: ${projects.join("; ")}`);
    if (expTitles.length) contextParts.push(`Experience: ${expTitles.join("; ")}`);
    if (edu.length) contextParts.push(`Education: ${edu.join("; ")}`);
  } catch { }

  const portfolioContext = contextParts.join("\n");

  try {
    const apiKey = process.env.GROQ_API_KEY as string;
    const systemPrompt =
      "You are the terminal assistant for Pragadeeswaran's portfolio site. Answer ONLY questions about this portfolio (skills, projects, experience, education, contact). If the user asks unrelated questions, briefly say you only answer about the portfolio and invite a related question. Keep answers concise (1–4 sentences). Use the provided context faithfully. Reply in plain text only; do not use Markdown symbols such as ** or backticks.";
    type ChatMessage = { role: "system" | "user"; content: string };
    const messages = (
      [
        { role: "system", content: systemPrompt },
        portfolioContext ? { role: "system", content: `Portfolio context:\n${portfolioContext}` } : null,
        { role: "user", content: normalizedPrompt },
      ].filter(Boolean) as ChatMessage[]
    );

    const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: process.env.GROQ_MODEL || "llama-3.1-8b-instant",
        messages,
        temperature: 0.5,
        max_tokens: 256,
        stream: false,
      }),
      signal: typeof AbortSignal !== "undefined" && "timeout" in AbortSignal ? (AbortSignal as unknown as { timeout: (ms: number) => AbortSignal }).timeout(12_000) : undefined,
    });
    if (!res.ok) {
      console.error("[terminal] Groq API error", res.status);
      void notifyOps("terminal_groq_error", { status: res.status });
      return jsonError("Service unavailable", 503);
    }
    type GroqResponse = {
      choices?: Array<{ message?: { content?: string } }>;
    };
    const data = (await res.json()) as GroqResponse;
    const raw = data.choices?.[0]?.message?.content;
    answer = typeof raw === "string" ? raw.trim() : "";

    return new Response(
      JSON.stringify({ reply: answer || "(no response)" }),
      { headers: noStoreJsonHeaders() }
    );
  } catch (err: unknown) {
    const reason = err instanceof Error ? err.message : "unknown";
    console.error("[terminal] request failed", reason);
    void notifyOps("terminal_failed", { reason });
    return jsonError("Service unavailable", 503);
  }
}
