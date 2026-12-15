import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, BookOpen } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { LectureWorkshop } from "@/components/lecture-workshop";
import { HarvestStory } from "@/components/harvest-story";
import { DemoIntroduction } from "@/components/demo-introduction";
import { portfolio } from "@/data/portfolio";
import styles from "@/components/showcase.module.css";

const demos = portfolio.projects.filter(project => "spotlight" in project && project.spotlight);
const navigation = portfolio.navigation.map(item => ({ ...item, href: "/" + item.href }));
type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return demos.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = demos.find(item => item.slug === slug);
  if (!project) notFound();
  const title = slug === "saka" ? "SAKA · The corn harvest" : "LectureMind · Offline reviewer";
  const url = "/projects/" + slug + "/demo";
  return { title, description: project.summary, alternates: { canonical: url },
    openGraph: { title, description: project.summary, url } };
}

export default async function Demo({ params }: Props) {
  const { slug } = await params;
  const lecture = slug === "lecturemind";
  return <>
    <a href="#main-content" className="skip-link">Skip to main content</a>
    <SiteHeader initials={portfolio.identity.initials} name={portfolio.identity.shortName}
      navigation={navigation} github={portfolio.socials.github} homeHref="/#top" />
    <main id="main-content" className={styles.demo} data-project={slug}>
      <div className={styles.crumbs}>
        <Link href={"/#project-" + slug}><ArrowLeft aria-hidden /> Back to projects</Link>
        <Link href={"/projects/" + slug}><BookOpen aria-hidden /> Case study</Link>
      </div>
      <DemoIntroduction lecture={lecture} />
      {lecture ? <LectureWorkshop /> : <HarvestStory />}
      <footer className={styles.foot}>
        <div>
          <h2>{lecture ? "Inside the Android app" : "Behind the analysis"}</h2>
          <p>{lecture ? "I built the offline reviewer to help students practice from their own notes. The Android app also supports audio bookmarks, transcript corrections and optional online generation." : "I matched crop records by region and year, then checked the totals against national data. The case study covers my methods, tests and sources."}</p>
        </div>
        <Link href={"/projects/" + slug} className={styles.secondary}>Read my case study <BookOpen aria-hidden /></Link>
      </footer>
    </main>
  </>;
}
