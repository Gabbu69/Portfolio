import type { ArchiveProject, Project } from "../data/portfolio";

function normalize(text: string) {
  return text.toLowerCase().replace(/['’]/g, "").replace(/[-_]+/g, " ").trim();
}

// Keep the gallery and keyboard index in sync, including M'lang / M’lang / Mlang.
export function projectSearch(query: string) {
  const terms = normalize(query).split(/\s+/).filter(Boolean);
  return (project: Project | ArchiveProject) => {
    const text = normalize([
      project.title, project.slug, project.category, project.summary,
      ...(project.searchTerms ?? []), ...project.stack,
    ].join(" "));
    return terms.every(term => text.includes(term));
  };
}
