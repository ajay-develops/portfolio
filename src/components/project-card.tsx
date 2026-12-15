/* eslint-disable @next/next/no-img-element */
"use client";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import Markdown from "react-markdown";

function getMediaUrl(url?: string) {
  const trimmed = url?.trim();
  return trimmed || undefined;
}

/** Shown when a project has no image yet. */
function MediaPlaceholder({ title }: { title: string }) {
  return (
    <div className="flex w-full aspect-[16/10] items-center justify-center bg-linear-to-br from-muted via-background to-muted">
      <span className="px-6 text-center text-3xl font-semibold tracking-tighter text-foreground/80">
        {title}
      </span>
    </div>
  );
}

function ProjectImage({ src, alt }: { src: string; alt: string }) {
  const [imageError, setImageError] = useState(false);

  if (!src || imageError) {
    return <div className="w-full aspect-[16/10] bg-muted" />;
  }

  return (
    <img
      src={src}
      alt={alt}
      width={1280}
      height={800}
      loading="lazy"
      className="w-full aspect-[16/10] object-cover"
      onError={() => setImageError(true)}
    />
  );
}

interface Props {
  title: string;
  /** Leave out, with no case study, for a card that links nowhere. */
  href?: string;
  description: string;
  dates: string;
  tags: readonly string[];
  link?: string;
  /** 1280x800 card image in public/projects. */
  image?: string;
  links?: readonly {
    icon: React.ReactNode;
    type: string;
    href: string;
  }[];
  className?: string;
  /** One-line business result shown above the description. */
  outcome?: string;
  /** Slug of a case study under /work; when set, the card opens it. */
  caseStudy?: string;
}

export function ProjectCard({
  title,
  href,
  description,
  dates,
  tags,
  link,
  image,
  links,
  className,
  outcome,
  caseStudy,
}: Props) {
  const caseStudyHref = caseStudy ? `/work/${caseStudy}` : undefined;
  const mainHref = caseStudyHref || href;
  const mainIsExternal = !caseStudyHref && Boolean(mainHref?.startsWith("http"));
  const mainLinkProps = mainIsExternal
    ? { target: "_blank", rel: "noopener noreferrer" }
    : {};
  const mediaImage = getMediaUrl(image);
  const media = mediaImage ? (
    <ProjectImage src={mediaImage} alt={title} />
  ) : (
    <MediaPlaceholder title={title} />
  );

  return (
    <div
      className={cn(
        "flex flex-col h-full border border-border rounded-xl overflow-hidden transition-all duration-200",
        mainHref && "hover:ring-2 cursor-pointer hover:ring-muted",
        className,
      )}
    >
      <div className="relative shrink-0">
        {mainHref ? (
          <Link href={mainHref} {...mainLinkProps} className="block">
            {media}
          </Link>
        ) : (
          media
        )}
        {links && links.length > 0 && (
          <div className="absolute top-2 right-2 flex flex-wrap gap-2">
            {links.map((link, idx) => (
              <Link
                href={link.href}
                key={idx}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex"
              >
                <Badge
                  className="flex h-6 items-center gap-1.5 text-xs bg-black text-white hover:bg-black/90"
                  variant="default"
                >
                  {link.icon}
                  {link.type}
                </Badge>
              </Link>
            ))}
          </div>
        )}
      </div>
      <div className="p-6 flex flex-col gap-3 flex-1">
        <div className="flex items-start justify-between gap-2">
          <div className="flex flex-col gap-1">
            <h3 className="font-semibold">{title}</h3>
            <time className="text-xs text-muted-foreground">{dates}</time>
          </div>
          {mainHref && (
            <Link
              href={mainHref}
              {...mainLinkProps}
              className="text-muted-foreground hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm"
              aria-label={caseStudyHref ? `Read the ${title} case study` : `Open ${title}`}
            >
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </Link>
          )}
        </div>
        {outcome && (
          <p className="text-sm font-medium leading-snug text-pretty">{outcome}</p>
        )}
        <div className="text-xs flex-1 prose max-w-full text-pretty font-sans leading-relaxed text-muted-foreground dark:prose-invert">
          <Markdown>{description}</Markdown>
        </div>
        {caseStudyHref && (
          <Link
            href={caseStudyHref}
            className="text-xs font-medium underline underline-offset-4 hover:text-foreground w-fit"
          >
            Read the case study →
          </Link>
        )}
        {tags && tags.length > 0 && (
          <div className="flex flex-wrap gap-1 mt-auto">
            {tags.map((tag) => (
              <Badge
                key={tag}
                className="text-[11px] font-medium border border-border h-6 w-fit px-2"
                variant="outline"
              >
                {tag}
              </Badge>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
