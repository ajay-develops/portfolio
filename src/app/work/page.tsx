import BlurFade from "@/components/magicui/blur-fade";
import { CtaButtons } from "@/components/cta-buttons";
import { Badge } from "@/components/ui/badge";
import { getCaseStudies } from "@/lib/content";
import { ogDefaults } from "@/lib/og-metadata";
import { ChevronRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

const description =
  "Case studies of web and mobile products I've built: the problem, what I built and the result.";

export const metadata: Metadata = {
  title: "Web & mobile app case studies",
  description,
  alternates: { canonical: "/work" },
  openGraph: {
    ...ogDefaults,
    title: "Case studies",
    description,
    type: "website",
    url: "/work",
  },
  twitter: { card: "summary_large_image", title: "Case studies", description },
};

const BLUR_FADE_DELAY = 0.04;

export default function WorkPage() {
  const caseStudies = getCaseStudies();

  return (
    <main id="work" className="flex flex-col gap-10">
      <BlurFade delay={BLUR_FADE_DELAY}>
        <h1 className="text-2xl font-semibold tracking-tight mb-2">
          Case studies
        </h1>
        <p className="text-sm text-muted-foreground">{description}</p>
      </BlurFade>

      <div className="flex flex-col gap-4">
        {caseStudies.map((study, id) => (
          <BlurFade key={study.slug} delay={BLUR_FADE_DELAY * 2 + id * 0.05}>
            <Link
              href={`/work/${study.slug}`}
              className="group flex flex-col gap-3 rounded-xl border border-border p-5 hover:bg-accent/40 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex flex-col gap-1">
                  <span className="text-xs text-muted-foreground">
                    {study.client}
                  </span>
                  <h2 className="font-semibold tracking-tight text-lg">
                    {study.title}
                  </h2>
                </div>
                <ChevronRight
                  className="mt-1 size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5"
                  aria-hidden
                />
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {study.summary}
              </p>
              <div className="flex flex-wrap gap-1">
                {study.stack.slice(0, 6).map((tech) => (
                  <Badge
                    key={tech}
                    variant="outline"
                    className="text-[11px] font-medium border border-border h-6 w-fit px-2"
                  >
                    {tech}
                  </Badge>
                ))}
              </div>
            </Link>
          </BlurFade>
        ))}
      </div>

      <BlurFade delay={BLUR_FADE_DELAY * 4}>
        <div className="flex flex-col gap-4 rounded-xl border border-border p-6">
          <h2 className="font-semibold text-lg">Want something like this built?</h2>
          <CtaButtons location="work-index" />
        </div>
      </BlurFade>
    </main>
  );
}
