"use client";

import { useState } from "react";
import BlurFade from "@/components/magicui/blur-fade";
import { ProjectCard } from "@/components/project-card";
import { DATA } from "@/data/resume";
import { cn } from "@/lib/utils";

const BLUR_FADE_DELAY = 0.04;

type Category = (typeof DATA.projectCategories)[number]["id"];
type Filter = Category | "all";

function inCategory(
  project: (typeof DATA.projects)[number],
  filter: Filter,
): boolean {
  const categories: readonly Category[] = project.categories;
  return filter === "all" || categories.includes(filter);
}

const FILTERS = [{ id: "all" as const, label: "All" }, ...DATA.projectCategories].map(
  (filter) => ({
    ...filter,
    count: DATA.projects.filter((project) => inCategory(project, filter.id)).length,
  }),
);

/**
 * Project cards with category filter buttons. Cards outside the chosen category
 * are hidden, not removed, so images don't reload and every project stays in the HTML.
 */
export function ProjectList() {
  const [active, setActive] = useState<Filter>("all");

  return (
    <div className="flex flex-col gap-y-6">
      <div
        role="group"
        aria-label="Filter projects by type"
        className="flex flex-wrap justify-center gap-2"
      >
        {FILTERS.map(({ id, label, count }) => (
          <button
            key={id}
            type="button"
            aria-pressed={active === id}
            onClick={() => setActive(id)}
            className={cn(
              "inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full border px-4 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
              active === id
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-background hover:bg-accent",
            )}
          >
            {label}
            <span
              className={cn(
                "tabular-nums",
                active === id ? "text-primary-foreground/70" : "text-muted-foreground",
              )}
            >
              {count}
            </span>
          </button>
        ))}
      </div>
      <div className="grid w-full grid-cols-1 gap-3 sm:grid-cols-2 max-w-[800px] mx-auto auto-rows-fr">
        {DATA.projects.map((project, id) => (
          <BlurFade
            key={project.title}
            delay={BLUR_FADE_DELAY * 12 + id * 0.05}
            className={cn("h-full", !inCategory(project, active) && "hidden")}
          >
            <ProjectCard
              href={"href" in project ? project.href : undefined}
              title={project.title}
              description={project.description}
              dates={project.dates}
              tags={project.technologies}
              image={"image" in project ? project.image : undefined}
              links={project.links}
              outcome={"outcome" in project ? project.outcome : undefined}
              caseStudy={"caseStudy" in project ? project.caseStudy : undefined}
            />
          </BlurFade>
        ))}
      </div>
    </div>
  );
}
