import { ProjectList } from "@/components/project-list";
import { SectionHeading } from "./section-heading";

export default function ProjectsSection() {
  return (
    <section id="projects">
      <div className="flex min-h-0 flex-col gap-y-8">
        <SectionHeading
          pill="My Work"
          title="Products I've shipped"
          subtitle="Client platforms and my own products, live in production. Open a case study for the problem, what I built and the result."
        />
        <ProjectList />
      </div>
    </section>
  );
}
