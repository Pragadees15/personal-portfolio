import type { NextRequest } from "next/server";
import { getClientIp } from "@/lib/apiSecurity";

const MAX_TURNSTILE_TOKEN = 2048;

/**
 * Verifies a Cloudflare Turnstile token when TURNSTILE_SECRET_KEY is set.
 * Returns true when Turnstile is not configured, so local/preview setups
 * without keys keep working.
 */
export async function verifyTurnstile(
  req: NextRequest,
  token: string,
): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY?.trim();
  if (!secret) return true;
  if (!token || token.length > MAX_TURNSTILE_TOKEN) return false;

  try {
    const res = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
          secret,
          response: token,
          remoteip: getClientIp(req),
        }),
        signal:
          typeof AbortSignal !== "undefined" && "timeout" in AbortSignal
            ? (AbortSignal as unknown as { timeout: (ms: number) => AbortSignal }).timeout(8_000)
            : undefined,
      },
    );
    const data = (await res.json().catch(() => null)) as { success?: boolean } | null;
    return res.ok && data?.success === true;
  } catch (err) {
    console.error(
      "[turnstile] verification failed",
      err instanceof Error ? err.message : err,
    );
    return false;
  }
}
