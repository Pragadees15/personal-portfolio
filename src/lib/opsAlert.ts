type AlertDetail = string | number | boolean | undefined;

function formatDetails(details: Record<string, AlertDetail>): string {
  return Object.entries(details)
    .filter(([, value]) => value !== undefined && value !== "")
    .map(([key, value]) => `${key}=${value}`)
    .join(" ");
}

/**
 * Best-effort operational alert for failures on the contact and terminal
 * routes. No request bodies, email addresses or prompts are included.
 */
export async function notifyOps(
  event: string,
  details: Record<string, AlertDetail> = {},
): Promise<void> {
  const webhook = process.env.OPS_ALERT_WEBHOOK_URL?.trim();
  if (!webhook) return;

  const message = `[portfolio] ${event}${formatDetails(details) ? ` ${formatDetails(details)}` : ""}`;
  const body = /discord(app)?\.com/i.test(webhook)
    ? { content: message }
    : { text: message };

  try {
    await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      signal:
        typeof AbortSignal !== "undefined" && "timeout" in AbortSignal
          ? (AbortSignal as unknown as { timeout: (ms: number) => AbortSignal }).timeout(5_000)
          : undefined,
    });
  } catch {
    // Alerting must never break the user-facing request path.
  }
}
