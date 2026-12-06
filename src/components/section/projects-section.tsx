import BlurFade from "@/components/magicui/blur-fade";
import { ProjectCard } from "@/components/project-card";
import { DATA } from "@/data/resume";
import { SectionHeading } from "./section-heading";

const BLUR_FADE_DELAY = 0.04;

export default function ProjectsSection() {
  return (
    <section id="projects">
      <div className="flex min-h-0 flex-col gap-y-8">
        <SectionHeading
          pill="My Work"
          title="Products I've shipped"
          subtitle="Client platforms and my own products, live in production. Open a case study for the problem, what I built and the result."
        />
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 max-w-[800px] mx-auto auto-rows-fr">
          {DATA.projects.map((project, id) => (
            <BlurFade
              key={project.title}
              delay={BLUR_FADE_DELAY * 12 + id * 0.05}
              className="h-full"
            >
              <ProjectCard
                href={project.href}
                key={project.title}
                title={project.title}
                description={project.description}
                dates={project.dates}
                tags={project.technologies}
                image={"image" in project ? project.image : undefined}
                video={"video" in project ? project.video : undefined}
                links={project.links}
                outcome={"outcome" in project ? project.outcome : undefined}
                caseStudy={"caseStudy" in project ? project.caseStudy : undefined}
              />
            </BlurFade>
          ))}
        </div>
      </div>
    </section>
  );
}
