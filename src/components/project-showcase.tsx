"use client";

import { Search, X } from "lucide-react";
import { useState } from "react";
import { ProjectGalleryCard } from "@/components/project-gallery-card";
import type { ArchiveProject, Project, ProjectCategory } from "@/data/portfolio";
import styles from "./project-gallery.module.css";

type ProjectShowcaseProps = {
  projects: readonly Project[];
  archiveProjects: readonly ArchiveProject[];
  categories: readonly ProjectCategory[];
};

export function ProjectShowcase({ projects, archiveProjects, categories }: ProjectShowcaseProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const [query, setQuery] = useState("");
  const allProjects = [...projects, ...archiveProjects];
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const matchesSearch = (project: Project | ArchiveProject) => {
    const text = [project.title, project.category, project.summary, ...(project.searchTerms ?? []), ...project.stack].join(" ").toLowerCase();
    return terms.every((term) => text.includes(term));
  };
  const matchesFilter = (project: Project | ArchiveProject) =>
    (activeCategory === "All" || project.category === activeCategory) && matchesSearch(project);
  const visibleProjects = projects.filter(matchesFilter);
  const visibleArchive = archiveProjects.filter(matchesFilter);
  const resultCount = visibleProjects.length + visibleArchive.length;
  const isFiltered = activeCategory !== "All" || terms.length > 0;

  function resetFilters() {
    setQuery("");
    setActiveCategory("All");
  }

  return (
    <div className={styles.gallery}>
      <div className={styles.toolbar}>
        <div className={styles.filters} role="group" aria-label="Filter projects by category" data-virus-reveal="project-filters">
          {categories.map((category) => (
            <button
              type="button"
              aria-pressed={category === activeCategory}
              aria-controls="project-results"
              key={category}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
        <label className={styles.search} data-virus-reveal="project-search">
          <Search aria-hidden="true" />
          <span className="sr-only">Search projects by name, technology, or topic</span>
          <input
            type="search"
            placeholder="Search projects"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            aria-controls="project-results"
          />
        </label>
      </div>

      <div className={styles.meta}>
        <p role="status" aria-atomic="true">
          {isFiltered ? resultCount + " of " + allProjects.length : allProjects.length} projects
        </p>
        {isFiltered && (
          <button type="button" onClick={resetFilters}>Reset filters <X aria-hidden="true" /></button>
        )}
      </div>

      <div id="project-results">
        {resultCount === 0 && (
          <div className={styles.empty}>
            <h3>No matching projects</h3>
            <p>Try a project name, a tool like React, or a broader topic.</p>
          </div>
        )}

        {visibleProjects.length > 0 && (
          <div className={styles.selected}>
            {visibleProjects.map((project) => (
              <ProjectGalleryCard
                key={project.slug}
                project={project}
                heading="h3"
                wide={!isFiltered && project.spotlight}
              />
            ))}
          </div>
        )}

        {visibleArchive.length > 0 && (
          <section className={styles.archive} aria-labelledby="github-archive-title">
            <h3 id="github-archive-title" data-virus-reveal="archive-heading">More projects</h3>
            <div className={styles.collection}>
              {visibleArchive.map((project) => (
                <ProjectGalleryCard key={project.slug} project={project} heading="h4" />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
