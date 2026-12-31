export type SearchableProject = {
  title?: string;
  repoName?: string;
  repo?: string;
  demo?: string;
  homepage?: string;
  stack?: string[];
  bullets?: string[];
};

export function normalizeProjectSearch(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

export function projectMatchesQuery(
  project: SearchableProject,
  query: string,
): boolean {
  const normalized = normalizeProjectSearch(query);
  if (!normalized) return true;

  const tokens = normalized
    .split(" ")
    .filter((token) => token && !/^\d+$/.test(token));
  const searchable = normalizeProjectSearch(
    [
      project.repoName,
      project.title,
      project.repo,
      project.demo,
      project.homepage,
      ...(project.stack ?? []),
      ...(project.bullets ?? []),
    ]
      .filter(Boolean)
      .join(" "),
  );

  return (
    searchable.includes(normalized) ||
    (tokens.length > 0 && tokens.every((token) => searchable.includes(token)))
  );
}
