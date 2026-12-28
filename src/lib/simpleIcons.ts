/**
 * Brand marks are self-hosted from Simple Icons (CC0) in `public/icons/`.
 *
 * Always build the mask URL with `simpleIcon(slug)`; never hardcode a path.
 * The SVGs were copied from the pinned releases below: most from 16.41.0, and
 * the legacy slugs from the last releases that still shipped them (newer
 * releases dropped several brand icons the site still uses).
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

/** Returns the local SVG mask URL for a Simple Icons slug. */
export function simpleIcon(slug: string): string {
  return `/icons/${slug}.svg`;
}

/** Source release a slug was copied from (for future updates). */
export function simpleIconSourceVersion(slug: string): string {
  return LEGACY_ICON_VERSIONS[slug] ?? SIMPLE_ICONS_VERSION;
}
