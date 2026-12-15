import Link from "next/link";
import { AboutSection } from "@/components/about-section";
import { CredentialsSection } from "@/components/credentials-section";
import { ContactSection } from "@/components/contact-section";
import { ExperienceSection } from "@/components/experience-section";
import { GithubActivity } from "@/components/github-activity";
import { Hero } from "@/components/hero";
import { MotionProvider } from "@/components/motion-provider";
import { ProjectShowcase } from "@/components/project-showcase";
import { SectionHeading } from "@/components/section-heading";
import { SiteHeader } from "@/components/site-header";
import { SkillKeyboard } from "@/components/skill-keyboard";
import { portfolio, projectCategories } from "@/data/portfolio";

export default function Home() {
  return (
    <MotionProvider>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      <SiteHeader
        initials={portfolio.identity.initials}
        name={portfolio.identity.shortName}
        navigation={portfolio.navigation}
        github={portfolio.socials.github}
      />

      <main id="main-content">
        <Hero
          identity={portfolio.identity}
          projectCount={portfolio.projects.length + portfolio.archiveProjects.length}
        />

        <section className="page-section" id="work">
          <SectionHeading
            index="01"
            eyebrow="Selected work"
            title="Try my projects."
            description="Turn a sample lecture into a quiz or predict a Philippine harvest. Both demos work without an account."
          />
          <ProjectShowcase
            projects={portfolio.projects}
            archiveProjects={portfolio.archiveProjects}
            categories={projectCategories}
          />
        </section>

        <ExperienceSection experience={portfolio.experience} />

        <section className="page-section skills-section" id="skills">
          <SectionHeading
            index="03"
            eyebrow="Toolkit"
            title="Software and data."
            description="Select a tool to see how I use it, from Android apps to crop analysis."
          />
          <div className="skill-evidence">
            <Link prefetch={false} href="/projects/lecturemind#technical-layers"><strong>Software engineering</strong>Android study tools with Kotlin and Compose ↗</Link>
            <Link prefetch={false} href="/projects/saka#technical-layers"><strong>Data analytics</strong>Matching records with Python, pandas and SQL ↗</Link>
          </div>
          <SkillKeyboard skills={portfolio.skills} />
        </section>

        <CredentialsSection />

        <GithubActivity github={portfolio.socials.github} />
        <AboutSection {...portfolio.about} />
      </main>

      <ContactSection
        identity={portfolio.identity}
        contact={portfolio.contact}
        github={portfolio.socials.github}
      />
    </MotionProvider>
  );
}
