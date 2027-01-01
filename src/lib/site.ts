// Update this when portfolio content changes. Used for structured data and
// sitemap freshness instead of render/build timestamps.
export const SITE_LAST_MODIFIED = "2027-01-01T00:00:00.000Z";
export const PORTRAIT_PATH = "/portrait.jpg";

export function getSiteUrl(): string {
  const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : undefined;
  const previewHost = process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : undefined;

  const raw =
    process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.SITE_URL ||
    productionHost ||
    previewHost ||
    (process.env.NODE_ENV === "production"
      ? "https://pragadeeswaran.com"
      : "http://localhost:3000");

  if (!raw) {
    return "http://localhost:3000";
  }

  try {
    return new URL(raw).toString().replace(/\/$/, "");
  } catch {
    return "http://localhost:3000";
  }
}

