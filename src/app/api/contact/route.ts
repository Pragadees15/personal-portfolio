import { NextRequest } from "next/server";
import {
  asRetryAfterHeaders,
  isAllowedBrowserRequest,
  noStoreJsonHeaders,
  rateLimit,
  requireJson,
} from "@/lib/apiSecurity";
import { notifyOps } from "@/lib/opsAlert";
import { verifyTurnstile } from "@/lib/turnstile";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_NAME = 120;
const MAX_EMAIL = 200;
const MAX_MESSAGE = 1500;

function json(
  body: Record<string, unknown>,
  status: number,
  extra?: Record<string, string>,
) {
  return new Response(JSON.stringify(body), {
    status,
    headers: noStoreJsonHeaders(extra),
  });
}

export const maxDuration = 30;

export async function POST(req: NextRequest) {
  if (!requireJson(req)) {
    return json({ success: false, message: "Content-Type must be application/json" }, 415);
  }

  if (!isAllowedBrowserRequest(req)) {
    return json({ success: false, message: "Forbidden" }, 403);
  }

  const rl = await rateLimit(req, { name: "contact", limit: 5, windowMs: 60_000 });
  if (!rl.ok) {
    return json(
      { success: false, message: "Too many requests. Please wait and try again." },
      429,
      asRetryAfterHeaders(rl.retryAfterSeconds),
    );
  }

  const body = (await req.json().catch(() => null)) as
    | {
        name?: unknown;
        email?: unknown;
        message?: unknown;
        _honey?: unknown;
        turnstileToken?: unknown;
      }
    | null;
  if (!body) {
    return json({ success: false, message: "Invalid request body" }, 400);
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";
  const honey = typeof body._honey === "string" ? body._honey.trim() : "";
  const turnstileToken =
    typeof body.turnstileToken === "string" ? body.turnstileToken.trim() : "";

  // Bots that fill the hidden field get a quiet success and no email is sent.
  if (honey) {
    return json({ success: true }, 200);
  }

  if (
    !name ||
    name.length > MAX_NAME ||
    !EMAIL_RE.test(email) ||
    email.length > MAX_EMAIL ||
    !message ||
    message.length > MAX_MESSAGE
  ) {
    return json({ success: false, message: "Please fill all fields correctly." }, 400);
  }

  if (!(await verifyTurnstile(req, turnstileToken))) {
    return json(
      {
        success: false,
        message: "Verification failed. Please complete the check and try again.",
      },
      400,
    );
  }

  const rawFormId = process.env.FORMSPREE_FORM_ID?.trim();
  const formId = rawFormId
    ?.replace(/^https?:\/\/formspree\.io\/f\//i, "")
    .replace(/\/+$/, "");
  if (!formId || !/^[A-Za-z0-9]+$/.test(formId)) {
    console.error("[contact] FORMSPREE_FORM_ID is not configured");
    void notifyOps("contact_not_configured");
    return json(
      {
        success: false,
        message: "The contact form is not set up yet. Please reach out on GitHub or LinkedIn.",
      },
      503,
    );
  }

  try {
    const res = await fetch(`https://formspree.io/f/${encodeURIComponent(formId)}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        name,
        email,
        message,
        _subject: `Portfolio contact from ${name}`,
        _replyto: email,
      }),
      signal:
        typeof AbortSignal !== "undefined" && "timeout" in AbortSignal
          ? (AbortSignal as unknown as { timeout: (ms: number) => AbortSignal }).timeout(20_000)
          : undefined,
    });

    const data = (await res.json().catch(() => null)) as
      | { ok?: boolean; error?: string }
      | null;

    if (!res.ok || data?.ok !== true) {
      console.error("[contact] Formspree error", res.status);
      void notifyOps("contact_formspree_error", { status: res.status });
      return json(
        { success: false, message: "Something went wrong. Please try again." },
        502,
      );
    }

    return json({ success: true }, 200);
  } catch (err) {
    const reason = err instanceof Error ? err.message : "unknown";
    console.error("[contact] Formspree request failed", reason);
    void notifyOps("contact_formspree_failed", { reason });
    return json(
      {
        success: false,
        message: "The message service did not respond. Please try again.",
      },
      504,
    );
  }
}
