import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { ArchiveProject, Project } from "@/data/portfolio";
import { projectPreviews } from "@/data/project-previews";
import styles from "./project-gallery.module.css";

export function ProjectGalleryCard({
  project,
  heading: Heading,
  wide = false,
}: {
  project: Project | ArchiveProject;
  heading: "h3" | "h4";
  wide?: boolean;
}) {
  const preview = projectPreviews[project.slug];
  const publicRepo = project.caseStudy.sourceAvailability === "public" ? project.repo : null;
  const url = `/projects/${project.slug}`;

  return (
    <article
      className={`${styles.card}${wide ? ` ${styles.wide}` : ""}`}
      id={`project-${project.slug}`}
      data-virus-reveal={`project-${project.slug}`}
    >
      <Link
        className={styles.art}
        data-tone={preview.tone}
        data-format={preview.format}
        href={url}
        aria-label={`View ${project.title} case study`}
      >
        <span className={styles.screen}>
          <Image
            src={preview.src}
            alt={preview.alt}
            fill
            sizes={preview.format === "phone" ? "220px" : "(max-width: 640px) 88vw, (max-width: 960px) 44vw, 600px"}
          />
        </span>
      </Link>
      <div className={styles.copy}>
        <Heading>{project.title}</Heading>
        <p>{project.summary}</p>
        <div className={styles.links}>
          <Link href={url} aria-label={`Read ${project.title} case study`}>
            Case study <ArrowRight aria-hidden="true" />
          </Link>
          {project.live ? (
            <a href={project.live} target="_blank" rel="noreferrer" aria-label={`Open ${project.title} live demo`}>
              Live demo <ArrowUpRight aria-hidden="true" />
            </a>
          ) : null}
          {!publicRepo ? (
            <span>Private source</span>
          ) : (
            <a href={publicRepo} target="_blank" rel="noreferrer" aria-label={`View ${project.title} source on GitHub`}>
              Source <ArrowUpRight aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
