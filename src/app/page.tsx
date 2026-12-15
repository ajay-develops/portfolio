/* eslint-disable @next/next/no-img-element */
import BlurFade from "@/components/magicui/blur-fade";
import { DATA } from "@/data/resume";
import Link from "next/link";
import Markdown from "react-markdown";
import ContactSection from "@/components/section/contact-section";
import ServicesSection from "@/components/section/services-section";
import FaqSection from "@/components/section/faq-section";
import ProcessSection from "@/components/section/process-section";
import TestimonialsSection from "@/components/section/testimonials-section";
import { AvailabilityBadge, CtaButtons } from "@/components/cta-buttons";
import CertificationsSection from "@/components/section/certifications-section";
import OpenSourceSection from "@/components/section/open-source-section";
import ProjectsSection from "@/components/section/projects-section";
import WorkSection from "@/components/section/work-section";
import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const BLUR_FADE_DELAY = 0.04;

const [firstName, ...otherNames] = DATA.name.split(" ");
const lastName = otherNames.join(" ");

export default function Page() {
  return (
    <main className="min-h-dvh flex flex-col gap-14 relative">
      {/* No fade-in here: the hero must be visible before JavaScript loads. */}
      <section id="hero">
        <div className="mx-auto w-full max-w-2xl space-y-8">
          <div className="gap-2 gap-y-6 flex flex-col md:flex-row justify-between">
            <div className="gap-3 flex flex-col order-2 md:order-1">
              <div>
                <AvailabilityBadge />
              </div>
              <h1 className="text-3xl font-semibold tracking-tighter sm:text-4xl lg:text-5xl">
                Hi, I&apos;m {firstName}
                <span className="sr-only"> {lastName}</span>
              </h1>
              <p className="font-medium md:text-lg lg:text-xl">{DATA.role}</p>
              <p className="text-muted-foreground max-w-[600px] md:text-lg lg:text-xl">
                {DATA.description}
              </p>
              <CtaButtons location="hero" className="mt-2" />
            </div>
            <img
              src={DATA.heroAvatarUrl}
              alt={DATA.name}
              width={320}
              height={320}
              fetchPriority="high"
              className="order-1 md:order-2 size-24 md:size-32 shrink-0 object-cover border rounded-full shadow-lg ring-4 ring-muted scale-x-[-1] md:scale-x-100"
            />
          </div>
        </div>
      </section>
      <section id="services">
        <BlurFade delay={BLUR_FADE_DELAY * 3}>
          <ServicesSection />
        </BlurFade>
      </section>
      <section id="projects">
        <BlurFade delay={BLUR_FADE_DELAY * 11}>
          <ProjectsSection />
        </BlurFade>
      </section>
      <section id="open-source">
        <OpenSourceSection />
      </section>
      <TestimonialsSection />
      <section id="process">
        <ProcessSection />
      </section>
      <section id="about">
        <div className="flex min-h-0 flex-col gap-y-4">
          <BlurFade delay={BLUR_FADE_DELAY * 3}>
            <h2 className="text-xl font-bold">About me</h2>
          </BlurFade>
          <BlurFade delay={BLUR_FADE_DELAY * 4}>
            <div className="prose max-w-full text-pretty font-sans leading-relaxed text-muted-foreground dark:prose-invert">
              <Markdown>{DATA.summary}</Markdown>
            </div>
          </BlurFade>
        </div>
      </section>
      <section id="work">
        <div className="flex min-h-0 flex-col gap-y-6">
          <BlurFade delay={BLUR_FADE_DELAY * 5}>
            <h2 className="text-xl font-bold">Work Experience</h2>
          </BlurFade>
          <BlurFade delay={BLUR_FADE_DELAY * 6}>
            <WorkSection />
          </BlurFade>
        </div>
      </section>
      <section id="skills">
        <div className="flex min-h-0 flex-col gap-y-4">
          <BlurFade delay={BLUR_FADE_DELAY * 9}>
            <h2 className="text-xl font-bold">Skills</h2>
          </BlurFade>
          <div className="flex flex-col gap-5">
            {DATA.skillGroups.map((group, groupIndex) => (
              <div key={group} className="flex flex-col gap-2">
                <BlurFade delay={BLUR_FADE_DELAY * 10 + groupIndex * 0.05}>
                  <h3 className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    {group}
                  </h3>
                </BlurFade>
                <div className="flex flex-wrap gap-2">
                  {DATA.skills
                    .filter((skill) => skill.group === group)
                    .map((skill, id) => (
                      <BlurFade
                        key={skill.name}
                        delay={BLUR_FADE_DELAY * 10 + groupIndex * 0.05 + id * 0.03}
                      >
                        <div className="border bg-background border-border ring-2 ring-border/20 rounded-xl h-8 w-fit px-4 flex items-center gap-2">
                          <skill.icon className="size-4 rounded overflow-hidden object-contain" />
                          <span className="text-foreground text-sm font-medium">
                            {skill.name}
                          </span>
                        </div>
                      </BlurFade>
                    ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section id="education">
        <div className="flex min-h-0 flex-col gap-y-6">
          <BlurFade delay={BLUR_FADE_DELAY * 7}>
            <h2 className="text-xl font-bold">Education</h2>
          </BlurFade>
          <div className="flex flex-col gap-8">
            {DATA.education.map((education, index) => (
              <BlurFade
                key={education.school}
                delay={BLUR_FADE_DELAY * 8 + index * 0.05}
              >
                <Link
                  href={education.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-x-3 justify-between group"
                >
                  <div className="flex items-center gap-x-3 flex-1 min-w-0">
                    {education.logoUrl ? (
                      <img
                        src={education.logoUrl}
                        alt={education.school}
                        width={120}
                        height={120}
                        loading="lazy"
                        className="size-8 md:size-10 p-1 border rounded-full shadow ring-2 ring-border overflow-hidden object-contain flex-none"
                      />
                    ) : (
                      <div className="size-8 md:size-10 p-1 border rounded-full shadow ring-2 ring-border bg-muted flex-none" />
                    )}
                    <div className="flex-1 min-w-0 flex flex-col gap-0.5">
                      <div className="font-semibold leading-none flex items-center gap-2">
                        {education.school}
                        <ArrowUpRight
                          className="h-3.5 w-3.5 text-muted-foreground opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200"
                          aria-hidden
                        />
                      </div>
                      <div className="font-sans text-sm text-muted-foreground">
                        {education.degree}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 text-xs tabular-nums text-muted-foreground text-right flex-none">
                    <span>
                      {education.start} - {education.end}
                    </span>
                  </div>
                </Link>
              </BlurFade>
            ))}
          </div>
        </div>
      </section>
      <section id="certifications">
        <CertificationsSection />
      </section>
      <section id="faq">
        <FaqSection />
      </section>
      <section id="contact">
        <BlurFade delay={BLUR_FADE_DELAY * 16}>
          <ContactSection />
        </BlurFade>
      </section>
    </main>
  );
}
