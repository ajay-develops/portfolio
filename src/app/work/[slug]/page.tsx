import { CtaButtons } from "@/components/cta-buttons";
import { Badge } from "@/components/ui/badge";
import { DATA } from "@/data/resume";
import { getCaseStudies } from "@/lib/content";
import { ogDefaults, ogImage } from "@/lib/og-metadata";
import { mdxComponents } from "@/mdx-components";
import { MDXContent } from "@content-collections/mdx/react";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

export const dynamicParams = false;

export function generateStaticParams() {
  return getCaseStudies().map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata | undefined> {
  const { slug } = await params;
  const study = getCaseStudies().find((s) => s.slug === slug);
  if (!study) return undefined;
  const image = ogImage(
    `/work/${slug}`,
    `${study.title}. Case study by ${DATA.brand}`,
  );

  return {
    title: study.seoTitle ?? study.title,
    description: study.summary,
    alternates: { canonical: `/work/${slug}` },
    openGraph: {
      ...ogDefaults,
      title: study.title,
      description: study.summary,
      type: "article",
      url: `${DATA.url}/work/${slug}`,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: study.title,
      description: study.summary,
      images: [image],
    },
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const studies = getCaseStudies();
  const index = studies.findIndex((s) => s.slug === slug);
  const study = studies[index];
  if (!study) notFound();

  const previous = index > 0 ? studies[index - 1] : null;
  const next = index < studies.length - 1 ? studies[index + 1] : null;

  const jsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: study.title,
    description: study.summary,
    url: `${DATA.url}/work/${slug}`,
    datePublished: study.publishedAt,
    image: `${DATA.url}/work/${slug}/opengraph-image`,
    keywords: study.stack.join(", "),
    author: {
      "@type": "Person",
      "@id": `${DATA.url}/#person`,
      name: DATA.name,
      url: DATA.url,
    },
  }).replace(/</g, "\\u003c");

  return (
    <main id="case-study">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd }}
      />
      <Link
        href="/work"
        className="text-sm text-muted-foreground hover:text-foreground transition-colors border border-border rounded-lg px-2 py-1 inline-flex items-center gap-1 mb-6 group"
      >
        <ChevronLeft className="size-3 group-hover:-translate-x-px transition-transform" />
        All case studies
      </Link>

      <header className="flex flex-col gap-4">
        <span className="text-sm text-muted-foreground">{study.client}</span>
        <h1 className="font-semibold text-3xl md:text-4xl tracking-tighter leading-tight">
          {study.title}
        </h1>
        <p className="text-muted-foreground leading-relaxed">{study.summary}</p>
        {study.liveUrl && (
          <a
            href={study.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-1 text-sm font-medium underline underline-offset-4"
          >
            Visit the live product
            <ArrowUpRight className="size-3.5" aria-hidden />
          </a>
        )}
      </header>

      <dl className="my-8 grid grid-cols-1 gap-4 rounded-xl border border-border p-5 sm:grid-cols-2">
        <div className="flex flex-col gap-1">
          <dt className="text-xs text-muted-foreground">My role</dt>
          <dd className="text-sm font-medium">{study.role}</dd>
        </div>
        <div className="flex flex-col gap-1">
          <dt className="text-xs text-muted-foreground">Results</dt>
          <dd>
            <ul className="flex flex-col gap-1 text-sm font-medium">
              {study.results.map((result) => (
                <li key={result}>{result}</li>
              ))}
            </ul>
          </dd>
        </div>
        <div className="flex flex-col gap-2 sm:col-span-2">
          <dt className="text-xs text-muted-foreground">Stack</dt>
          <dd className="flex flex-wrap gap-1">
            {study.stack.map((tech) => (
              <Badge
                key={tech}
                variant="outline"
                className="text-[11px] font-medium border border-border h-6 w-fit px-2"
              >
                {tech}
              </Badge>
            ))}
          </dd>
        </div>
      </dl>

      <article className="prose max-w-full text-pretty font-sans leading-relaxed text-muted-foreground dark:prose-invert">
        <MDXContent code={study.mdx} components={mdxComponents} />
      </article>

      <div className="mt-12 flex flex-col gap-4 rounded-xl border border-border p-6">
        <h2 className="font-semibold text-lg">Need something similar built?</h2>
        <p className="text-sm text-muted-foreground">
          Book a free 30-minute call and tell me about your project.
        </p>
        <CtaButtons location={`case-study:${slug}`} />
      </div>

      <nav className="mt-8 flex flex-col sm:flex-row justify-between gap-4">
        {previous ? (
          <Link
            href={`/work/${previous.slug}`}
            className="group flex-1 flex flex-col gap-1 p-4 rounded-lg border border-border hover:bg-accent/50 transition-colors"
          >
            <span className="flex items-center gap-1 text-xs text-muted-foreground">
              <ChevronLeft className="size-3" />
              Previous
            </span>
            <span className="text-sm font-medium">{previous.title}</span>
          </Link>
        ) : (
          <div className="hidden sm:block flex-1" />
        )}
        {next ? (
          <Link
            href={`/work/${next.slug}`}
            className="group flex-1 flex flex-col gap-1 p-4 rounded-lg border border-border hover:bg-accent/50 transition-colors text-right"
          >
            <span className="flex items-center justify-end gap-1 text-xs text-muted-foreground">
              Next
              <ChevronRight className="size-3" />
            </span>
            <span className="text-sm font-medium">{next.title}</span>
          </Link>
        ) : (
          <div className="hidden sm:block flex-1" />
        )}
      </nav>
    </main>
  );
}
