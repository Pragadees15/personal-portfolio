/**
 * Brand marks are loaded from Simple Icons through jsDelivr.
 *
 * Always build the mask URL with `simpleIcon(slug)`; never hardcode a CDN URL.
 * The version is pinned on purpose: `@latest` resolves to different releases
 * per file (for example amazonaws -> 11.15.0 while huggingface -> 16.38.0),
 * and newer releases dropped several brand icons the site still uses.
 * Bump SIMPLE_ICONS_VERSION only after checking every slug returns HTTP 200 at
 * https://cdn.jsdelivr.net/npm/simple-icons@<version>/icons/<slug>.svg
 */
export const SIMPLE_ICONS_VERSION = "16.41.0";

/**
 * Last releases that still ship brand icons removed from Simple Icons v12+.
 * These stay frozen at the pinned release; they are not part of a version bump.
 */
const LEGACY_ICON_VERSIONS: Record<string, string> = {
  amazonaws: "11.15.0",
  ibm: "12.4.0",
  oracle: "13.21.0",
  visualstudiocode: "12.4.0",
};

/** Returns the SVG mask URL for a Simple Icons slug at its pinned release. */
export function simpleIcon(slug: string): string {
  const version = LEGACY_ICON_VERSIONS[slug] ?? SIMPLE_ICONS_VERSION;
  return `https://cdn.jsdelivr.net/npm/simple-icons@${version}/icons/${slug}.svg`;
}
